import Dexie, { Table } from 'dexie';
import { CURRENT_DATASET_VERSION } from '../constants/taxonomy';
import { buildDefaultDataset } from '../data/bjj';
import {
  BjjEdge,
  BjjNode,
  ExportBundle,
  MatSession,
  NodeMedia,
  NodeTypeConfig,
  SavedSequence,
} from '../types/graph';

interface MetaEntry {
  key: string;
  value: unknown;
}

class MatGraphDatabase extends Dexie {
  nodes!: Table<BjjNode, string>;
  edges!: Table<BjjEdge, string>;
  customTypes!: Table<NodeTypeConfig, string>;
  media!: Table<NodeMedia, string>;
  meta!: Table<MetaEntry, string>;
  sequences!: Table<SavedSequence, string>;
  sessions!: Table<MatSession, string>;

  constructor() {
    super('MatGraphBjjDB');
    this.version(1).stores({
      nodes: 'id, type, modality, proficiency, hidden, isDefault, updatedAt',
      edges: 'id, source, target, type, modality, isAGame, hidden, isDefault',
      customTypes: 'id',
      media: 'id, nodeId, createdAt',
      meta: 'key',
    });
    this.version(2).stores({
      nodes: 'id, type, modality, proficiency, hidden, isDefault, updatedAt',
      edges: 'id, source, target, type, modality, isAGame, hidden, isDefault',
      customTypes: 'id',
      media: 'id, nodeId, createdAt',
      meta: 'key',
      sequences: 'id, modality, updatedAt',
      sessions: 'id, date, modality, createdAt',
    });
  }
}

export const db = new MatGraphDatabase();

async function getMeta<T>(key: string, fallback: T): Promise<T> {
  const row = await db.meta.get(key);
  return row ? (row.value as T) : fallback;
}

async function setMeta(key: string, value: unknown): Promise<void> {
  await db.meta.put({ key, value });
}

export async function initializeDatabase(): Promise<{
  nodes: BjjNode[];
  edges: BjjEdge[];
  customTypes: NodeTypeConfig[];
  sequences: SavedSequence[];
  sessions: MatSession[];
  hasDatasetUpdate: boolean;
}> {
  const count = await db.nodes.count();
  const seededAt = await getMeta<number | null>('seededAt', null);

  if (count === 0 && !seededAt) {
    const { nodes, edges } = buildDefaultDataset();
    await db.transaction('rw', db.nodes, db.edges, db.meta, async () => {
      await db.nodes.bulkPut(nodes);
      await db.edges.bulkPut(edges);
      await setMeta('seededAt', Date.now());
      await setMeta('datasetVersion', CURRENT_DATASET_VERSION);
      await setMeta('deletedDefaultNodeIds', []);
      await setMeta('deletedDefaultEdgeIds', []);
    });
  } else {
    // Non-destructive backfill of default tutorial videos when upgrading from v1 -> v2
    const storedVersionBefore = await getMeta<number>('datasetVersion', 1);
    if (storedVersionBefore < CURRENT_DATASET_VERSION) {
      const defaults = buildDefaultDataset();
      const defaultVideosById = new Map(defaults.nodes.map((n) => [n.id, n.videos]));
      await db.transaction('rw', db.nodes, db.meta, async () => {
        const existingNodes = await db.nodes.toArray();
        const updates: BjjNode[] = [];
        for (const node of existingNodes) {
          const defVids = defaultVideosById.get(node.id);
          if (!defVids || defVids.length === 0) continue;
          const existingUrls = new Set(node.videos.map((v) => v.url));
          const missing = defVids.filter((v) => !existingUrls.has(v.url));
          if (missing.length > 0) {
            updates.push({
              ...node,
              videos: [...node.videos, ...missing],
              datasetVersion: CURRENT_DATASET_VERSION,
            });
          }
        }
        if (updates.length > 0) {
          await db.nodes.bulkPut(updates);
        }
        await setMeta('datasetVersion', CURRENT_DATASET_VERSION);
      });
    }
  }

  const [nodes, edges, customTypes, sequences, sessions, storedVersion] = await Promise.all([
    db.nodes.toArray(),
    db.edges.toArray(),
    db.customTypes.toArray(),
    db.sequences.orderBy('updatedAt').reverse().toArray(),
    db.sessions.orderBy('date').reverse().toArray(),
    getMeta<number>('datasetVersion', CURRENT_DATASET_VERSION),
  ]);

  return {
    nodes,
    edges,
    customTypes,
    sequences,
    sessions,
    hasDatasetUpdate: storedVersion < CURRENT_DATASET_VERSION,
  };
}

export async function saveNode(node: BjjNode): Promise<void> {
  await db.nodes.put({ ...node, updatedAt: Date.now() });
}

export async function deleteNodePermanently(nodeId: string): Promise<void> {
  await db.transaction('rw', db.nodes, db.edges, db.media, db.meta, async () => {
    const existing = await db.nodes.get(nodeId);
    if (existing?.isDefault) {
      const deleted = await getMeta<string[]>('deletedDefaultNodeIds', []);
      if (!deleted.includes(nodeId)) {
        await setMeta('deletedDefaultNodeIds', [...deleted, nodeId]);
      }
    }
    const connectedEdges = await db.edges
      .filter((e) => e.source === nodeId || e.target === nodeId)
      .toArray();
    const deletedEdges = await getMeta<string[]>('deletedDefaultEdgeIds', []);
    const newDeletedEdges = [...deletedEdges];
    for (const e of connectedEdges) {
      if (e.isDefault && !newDeletedEdges.includes(e.id)) {
        newDeletedEdges.push(e.id);
      }
    }
    await setMeta('deletedDefaultEdgeIds', newDeletedEdges);

    await db.nodes.delete(nodeId);
    await db.edges.bulkDelete(connectedEdges.map((e) => e.id));
    await db.media.where('nodeId').equals(nodeId).delete();
  });
}

export async function saveEdge(edge: BjjEdge): Promise<void> {
  await db.edges.put({ ...edge, updatedAt: Date.now() });
}

export async function deleteEdgePermanently(edgeId: string): Promise<void> {
  await db.transaction('rw', db.edges, db.meta, async () => {
    const existing = await db.edges.get(edgeId);
    if (existing?.isDefault) {
      const deleted = await getMeta<string[]>('deletedDefaultEdgeIds', []);
      if (!deleted.includes(edgeId)) {
        await setMeta('deletedDefaultEdgeIds', [...deleted, edgeId]);
      }
    }
    await db.edges.delete(edgeId);
  });
}

export async function saveCustomType(typeConfig: NodeTypeConfig): Promise<void> {
  await db.customTypes.put({ ...typeConfig, isCustom: true });
}

export async function deleteCustomType(typeId: string): Promise<void> {
  await db.customTypes.delete(typeId);
}

export async function getNodeMedia(nodeId: string): Promise<NodeMedia[]> {
  return db.media.where('nodeId').equals(nodeId).sortBy('createdAt');
}

export async function saveNodeMedia(item: NodeMedia): Promise<void> {
  await db.media.put(item);
}

export async function deleteNodeMedia(mediaId: string): Promise<void> {
  await db.media.delete(mediaId);
}

export async function saveSequence(seq: SavedSequence): Promise<void> {
  await db.sequences.put({ ...seq, updatedAt: Date.now() });
}

export async function deleteSequence(id: string): Promise<void> {
  await db.sequences.delete(id);
}

export async function saveMatSession(session: MatSession): Promise<void> {
  await db.sessions.put({ ...session, updatedAt: Date.now() });
}

export async function deleteMatSession(id: string): Promise<void> {
  await db.sessions.delete(id);
}

export async function restoreHiddenDefaults(): Promise<number> {
  let count = 0;
  await db.transaction('rw', db.nodes, db.edges, async () => {
    const hiddenNodes = await db.nodes.filter((n) => Boolean(n.hidden)).toArray();
    for (const n of hiddenNodes) {
      await db.nodes.update(n.id, { hidden: false, updatedAt: Date.now() });
      count++;
    }
    const hiddenEdges = await db.edges.filter((e) => Boolean(e.hidden)).toArray();
    for (const e of hiddenEdges) {
      await db.edges.update(e.id, { hidden: false, updatedAt: Date.now() });
    }
  });
  return count;
}

export async function mergeDefaultDataset(includeDeleted = false): Promise<{
  addedNodes: number;
  addedEdges: number;
}> {
  const defaults = buildDefaultDataset();
  const [existingNodes, existingEdges, deletedNodes, deletedEdges] = await Promise.all([
    db.nodes.toArray(),
    db.edges.toArray(),
    getMeta<string[]>('deletedDefaultNodeIds', []),
    getMeta<string[]>('deletedDefaultEdgeIds', []),
  ]);

  const existingNodeIds = new Set(existingNodes.map((n) => n.id));
  const existingEdgeIds = new Set(existingEdges.map((e) => e.id));
  const deletedNodeSet = new Set(includeDeleted ? [] : deletedNodes);
  const deletedEdgeSet = new Set(includeDeleted ? [] : deletedEdges);

  const nodesToAdd = defaults.nodes.filter(
    (n) => !existingNodeIds.has(n.id) && !deletedNodeSet.has(n.id),
  );
  const finalNodeIds = new Set([...existingNodeIds, ...nodesToAdd.map((n) => n.id)]);

  const edgesToAdd = defaults.edges.filter(
    (e) =>
      !existingEdgeIds.has(e.id) &&
      !deletedEdgeSet.has(e.id) &&
      finalNodeIds.has(e.source) &&
      finalNodeIds.has(e.target),
  );

  const defaultVideosById = new Map(defaults.nodes.map((n) => [n.id, n.videos]));
  const videoBackfills: BjjNode[] = [];
  for (const node of existingNodes) {
    const defVids = defaultVideosById.get(node.id);
    if (!defVids || defVids.length === 0) continue;
    const existingUrls = new Set(node.videos.map((v) => v.url));
    const missing = defVids.filter((v) => !existingUrls.has(v.url));
    if (missing.length > 0) {
      videoBackfills.push({ ...node, videos: [...node.videos, ...missing] });
    }
  }

  await db.transaction('rw', db.nodes, db.edges, db.meta, async () => {
    if (nodesToAdd.length > 0) await db.nodes.bulkPut(nodesToAdd);
    if (videoBackfills.length > 0) await db.nodes.bulkPut(videoBackfills);
    if (edgesToAdd.length > 0) await db.edges.bulkPut(edgesToAdd);
    if (includeDeleted) {
      await setMeta('deletedDefaultNodeIds', []);
      await setMeta('deletedDefaultEdgeIds', []);
    }
    await setMeta('datasetVersion', CURRENT_DATASET_VERSION);
  });

  return { addedNodes: nodesToAdd.length, addedEdges: edgesToAdd.length };
}

export async function resetEntireDatabase(): Promise<void> {
  const { nodes, edges } = buildDefaultDataset();
  await db.transaction('rw', db.nodes, db.edges, db.customTypes, db.media, db.meta, async () => {
    await db.nodes.clear();
    await db.edges.clear();
    await db.customTypes.clear();
    await db.media.clear();
    await db.nodes.bulkPut(nodes);
    await db.edges.bulkPut(edges);
    await setMeta('seededAt', Date.now());
    await setMeta('datasetVersion', CURRENT_DATASET_VERSION);
    await setMeta('deletedDefaultNodeIds', []);
    await setMeta('deletedDefaultEdgeIds', []);
  });
}

export async function createFullBackupBundle(): Promise<ExportBundle> {
  const [nodes, edges, customTypes, media, sequences, sessions] = await Promise.all([
    db.nodes.toArray(),
    db.edges.toArray(),
    db.customTypes.toArray(),
    db.media.toArray(),
    db.sequences.toArray(),
    db.sessions.toArray(),
  ]);

  return {
    schemaVersion: 2,
    exportType: 'full',
    name: 'MATGRAPH Full Backup',
    exportedAt: new Date().toISOString(),
    datasetVersion: CURRENT_DATASET_VERSION,
    nodes,
    edges,
    customTypes,
    media,
    sequences,
    sessions,
  };
}

export async function createSubgraphBundle(
  name: string,
  nodeIds: Set<string>,
): Promise<ExportBundle> {
  const [allNodes, allEdges, customTypes, allMedia] = await Promise.all([
    db.nodes.toArray(),
    db.edges.toArray(),
    db.customTypes.toArray(),
    db.media.toArray(),
  ]);

  const nodes = allNodes.filter((n) => nodeIds.has(n.id));
  const edges = allEdges.filter((e) => nodeIds.has(e.source) && nodeIds.has(e.target));
  const usedCustomTypeIds = new Set(nodes.map((n) => n.type));
  const filteredTypes = customTypes.filter((t) => usedCustomTypeIds.has(t.id));
  const media = allMedia.filter((m) => nodeIds.has(m.nodeId));

  return {
    schemaVersion: 1,
    exportType: 'subgraph',
    name,
    exportedAt: new Date().toISOString(),
    datasetVersion: CURRENT_DATASET_VERSION,
    nodes,
    edges,
    customTypes: filteredTypes,
    media,
  };
}

export async function importBundle(
  bundle: ExportBundle,
  mode: 'merge' | 'replace',
): Promise<{ importedNodes: number; importedEdges: number }> {
  if (!bundle || !Array.isArray(bundle.nodes) || !Array.isArray(bundle.edges)) {
    throw new Error('Invalid MATGRAPH JSON file: missing nodes or edges.');
  }

  const validNodes = bundle.nodes.filter((n) => n && typeof n.id === 'string' && typeof n.name === 'string');
  const validNodeIds = new Set(validNodes.map((n) => n.id));

  if (mode === 'replace') {
    const validEdges = bundle.edges.filter(
      (e) => e && typeof e.id === 'string' && validNodeIds.has(e.source) && validNodeIds.has(e.target),
    );
    await db.transaction(
      'rw',
      [db.nodes, db.edges, db.customTypes, db.media, db.sequences, db.sessions, db.meta],
      async () => {
        await db.nodes.clear();
        await db.edges.clear();
        await db.customTypes.clear();
        await db.media.clear();
        await db.sequences.clear();
        await db.sessions.clear();
        await db.nodes.bulkPut(validNodes);
        await db.edges.bulkPut(validEdges);
        if (Array.isArray(bundle.customTypes) && bundle.customTypes.length > 0) {
          await db.customTypes.bulkPut(bundle.customTypes);
        }
        if (Array.isArray(bundle.media) && bundle.media.length > 0) {
          await db.media.bulkPut(bundle.media);
        }
        if (Array.isArray(bundle.sequences) && bundle.sequences.length > 0) {
          await db.sequences.bulkPut(bundle.sequences);
        }
        if (Array.isArray(bundle.sessions) && bundle.sessions.length > 0) {
          await db.sessions.bulkPut(bundle.sessions);
        }
        await setMeta('datasetVersion', bundle.datasetVersion ?? CURRENT_DATASET_VERSION);
      },
    );
    return { importedNodes: validNodes.length, importedEdges: validEdges.length };
  }

  // Merge mode: preserves existing local graph and imports/updates incoming subgraph
  const existingNodes = await db.nodes.toArray();
  const combinedIds = new Set([...existingNodes.map((n) => n.id), ...validNodeIds]);
  const validEdges = bundle.edges.filter(
    (e) => e && typeof e.id === 'string' && combinedIds.has(e.source) && combinedIds.has(e.target),
  );

  await db.transaction(
    'rw',
    [db.nodes, db.edges, db.customTypes, db.media, db.sequences, db.sessions],
    async () => {
      await db.nodes.bulkPut(validNodes);
      await db.edges.bulkPut(validEdges);
      if (Array.isArray(bundle.customTypes) && bundle.customTypes.length > 0) {
        await db.customTypes.bulkPut(bundle.customTypes);
      }
      if (Array.isArray(bundle.media) && bundle.media.length > 0) {
        await db.media.bulkPut(bundle.media);
      }
      if (Array.isArray(bundle.sequences) && bundle.sequences.length > 0) {
        await db.sequences.bulkPut(bundle.sequences);
      }
      if (Array.isArray(bundle.sessions) && bundle.sessions.length > 0) {
        await db.sessions.bulkPut(bundle.sessions);
      }
    },
  );

  return { importedNodes: validNodes.length, importedEdges: validEdges.length };
}
