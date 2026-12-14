import { BjjEdge, BjjNode, GraphFilterState, PathResult } from '../types/graph';
import { isNodeLegalUnderRuleset } from './ibjjfRules';

export function filterGraph(
  nodes: BjjNode[],
  edges: BjjEdge[],
  filters: GraphFilterState,
): { nodes: BjjNode[]; edges: BjjEdge[] } {
  const disabledSet = new Set(filters.disabledTypes);

  const visibleNodes = nodes.filter((node) => {
    if (!filters.showHidden && node.hidden) return false;
    if (filters.modality !== 'all' && node.modality !== 'both' && node.modality !== filters.modality) {
      return false;
    }
    if (filters.aGameOnly && node.proficiency !== 'a-game') return false;
    if (filters.hideLegLocks && node.tags.includes('leg-locks')) return false;
    if (!isNodeLegalUnderRuleset(node, filters.ruleset, filters.modality)) return false;
    if (disabledSet.has(node.type)) return false;
    if (filters.perspective !== 'all' && node.perspective !== filters.perspective) return false;
    return true;
  });

  const visibleNodeIds = new Set(visibleNodes.map((n) => n.id));

  const visibleEdges = edges.filter((edge) => {
    if (!filters.showHidden && edge.hidden) return false;
    if (!visibleNodeIds.has(edge.source) || !visibleNodeIds.has(edge.target)) return false;
    if (filters.modality !== 'all' && edge.modality !== 'both' && edge.modality !== filters.modality) {
      return false;
    }
    return true;
  });

  return { nodes: visibleNodes, edges: visibleEdges };
}

export function searchNodes(
  nodes: BjjNode[],
  query: string,
  limit = 25,
  localize?: {
    getName?: (node: BjjNode) => string;
    getAliases?: (node: BjjNode) => string[];
    getDescription?: (node: BjjNode) => string;
  },
): BjjNode[] {
  const q = query.trim().toLowerCase();
  if (!q) return nodes.slice(0, limit);

  const tokens = q.split(/\s+/).filter(Boolean);

  const scored: { node: BjjNode; score: number }[] = [];

  for (const node of nodes) {
    const displayName = (localize?.getName ? localize.getName(node) : node.name).toLowerCase();
    const rawName = node.name.toLowerCase();
    const aliases = (localize?.getAliases ? localize.getAliases(node) : node.aliases).map((a) =>
      a.toLowerCase(),
    );
    if (rawName !== displayName && !aliases.includes(rawName)) {
      aliases.push(rawName);
    }
    const tags = node.tags.map((t) => t.toLowerCase());
    const desc = (localize?.getDescription ? localize.getDescription(node) : node.description).toLowerCase();
    const haystack = `${displayName} ${rawName} ${aliases.join(' ')} ${tags.join(' ')} ${desc} ${node.notes.toLowerCase()}`;

    if (!tokens.every((tok) => haystack.includes(tok))) continue;

    let score = 0;
    if (displayName === q || rawName === q) score += 260;
    else if (displayName.startsWith(q) || rawName.startsWith(q)) score += 130;
    else if (displayName.includes(q) || rawName.includes(q)) score += 85;

    let bestAliasScore = 0;
    for (const alias of aliases) {
      if (alias === q) bestAliasScore = Math.max(bestAliasScore, 240);
      else if (alias.startsWith(q)) bestAliasScore = Math.max(bestAliasScore, 115);
      else if (alias.includes(q)) bestAliasScore = Math.max(bestAliasScore, 70);
    }
    score += bestAliasScore;

    for (const tag of tags) {
      if (tag === q) score += 45;
      else if (tag.includes(q)) score += 20;
    }

    if (node.proficiency === 'a-game') score += 12;
    if (node.type === 'position' || node.type === 'guard' || node.type === 'control') score += 14;

    scored.push({ node, score });
  }

  scored.sort((a, b) => b.score - a.score || a.node.name.localeCompare(b.node.name));
  return scored.slice(0, limit).map((s) => s.node);
}

export function getNeighborhood(
  edges: BjjEdge[],
  rootId: string,
  depth: 1 | 2,
): {
  nodeIds: Set<string>;
  edgeIds: Set<string>;
  incoming: BjjEdge[];
  outgoing: BjjEdge[];
} {
  const nodeIds = new Set<string>([rootId]);
  const edgeIds = new Set<string>();
  const incoming: BjjEdge[] = [];
  const outgoing: BjjEdge[] = [];

  for (const e of edges) {
    if (e.source === rootId) {
      outgoing.push(e);
      nodeIds.add(e.target);
      edgeIds.add(e.id);
    } else if (e.target === rootId) {
      incoming.push(e);
      nodeIds.add(e.source);
      edgeIds.add(e.id);
    }
  }

  if (depth === 2) {
    const hop1 = new Set(nodeIds);
    for (const e of edges) {
      if (hop1.has(e.source) || hop1.has(e.target)) {
        nodeIds.add(e.source);
        nodeIds.add(e.target);
        edgeIds.add(e.id);
      }
    }
  }

  return { nodeIds, edgeIds, incoming, outgoing };
}

/**
 * Finds up to `maxPaths` shortest/diverse directed paths between startId and goalId.
 */
export function findDirectedPaths(
  edges: BjjEdge[],
  startId: string,
  goalId: string,
  maxPaths = 3,
): PathResult[] {
  if (startId === goalId) {
    return [{ nodeIds: [startId], edgeIds: [] }];
  }

  const adj = new Map<string, BjjEdge[]>();
  for (const e of edges) {
    const list = adj.get(e.source);
    if (list) list.push(e);
    else adj.set(e.source, [e]);
  }

  const results: PathResult[] = [];
  const penalizedEdges = new Set<string>();

  for (let attempt = 0; attempt < maxPaths; attempt++) {
    // Dijkstra with mild penalty on previously used edges to surface diverse alternative routes
    const dist = new Map<string, number>([[startId, 0]]);
    const prevNode = new Map<string, string>();
    const prevEdge = new Map<string, BjjEdge>();
    const visited = new Set<string>();

    const queue: { id: string; cost: number }[] = [{ id: startId, cost: 0 }];

    while (queue.length > 0) {
      queue.sort((a, b) => a.cost - b.cost);
      const curr = queue.shift()!;
      if (visited.has(curr.id)) continue;
      visited.add(curr.id);
      if (curr.id === goalId) break;

      const outgoing = adj.get(curr.id) ?? [];
      for (const edge of outgoing) {
        if (visited.has(edge.target)) continue;
        const baseCost = edge.isAGame ? 0.85 : 1;
        const penalty = penalizedEdges.has(edge.id) ? 3.5 : 0;
        const nextCost = curr.cost + baseCost + penalty;
        if (nextCost < (dist.get(edge.target) ?? Infinity)) {
          dist.set(edge.target, nextCost);
          prevNode.set(edge.target, curr.id);
          prevEdge.set(edge.target, edge);
          queue.push({ id: edge.target, cost: nextCost });
        }
      }
    }

    if (!prevNode.has(goalId)) break;

    const nodeIds: string[] = [];
    const edgeIds: string[] = [];
    let cursor: string | undefined = goalId;
    while (cursor) {
      nodeIds.unshift(cursor);
      const pe = prevEdge.get(cursor);
      if (pe) edgeIds.unshift(pe.id);
      cursor = prevNode.get(cursor);
    }

    const signature = nodeIds.join('>');
    if (!results.some((r) => r.nodeIds.join('>') === signature)) {
      results.push({ nodeIds, edgeIds });
      for (const eid of edgeIds) penalizedEdges.add(eid);
    } else {
      break;
    }
  }

  return results;
}

export interface DrillPrompt {
  promptNode: BjjNode;
  scenarioText: string;
  challengeType: 'all-options' | 'reaction';
  targetEdges: { edge: BjjEdge; targetNode: BjjNode }[];
  reactionCondition?: string;
}

export function generateDrillPrompt(
  nodes: BjjNode[],
  edges: BjjEdge[],
  options: { aGameOnly?: boolean; statesOnly?: boolean; excludeNodeId?: string } = {},
): DrillPrompt | null {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const outBySource = new Map<string, BjjEdge[]>();
  for (const e of edges) {
    if (!nodeMap.has(e.source) || !nodeMap.has(e.target)) continue;
    const list = outBySource.get(e.source);
    if (list) list.push(e);
    else outBySource.set(e.source, [e]);
  }

  let candidates = nodes.filter((n) => {
    if (options.excludeNodeId && n.id === options.excludeNodeId) return false;
    if (options.aGameOnly && n.proficiency !== 'a-game') return false;
    if (options.statesOnly && !['position', 'guard', 'control'].includes(n.type)) return false;
    return (outBySource.get(n.id)?.length ?? 0) >= 2;
  });

  if (candidates.length === 0) {
    candidates = nodes.filter((n) => (outBySource.get(n.id)?.length ?? 0) >= 1);
  }
  if (candidates.length === 0) return null;

  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  const outgoing = outBySource.get(chosen.id) ?? [];

  const conditionedEdges = outgoing.filter((e) => Boolean(e.condition && e.condition.trim().length > 4));
  const useReactionMode = conditionedEdges.length > 0 && Math.random() < 0.45;

  if (useReactionMode) {
    const pickedEdge = conditionedEdges[Math.floor(Math.random() * conditionedEdges.length)];
    const targetNode = nodeMap.get(pickedEdge.target)!;
    return {
      promptNode: chosen,
      challengeType: 'reaction',
      reactionCondition: pickedEdge.condition,
      scenarioText: `You are in ${chosen.name}. Trigger: "${pickedEdge.condition}". What is your next transition or counter?`,
      targetEdges: [{ edge: pickedEdge, targetNode }],
    };
  }

  const targetEdges = outgoing
    .map((edge) => ({ edge, targetNode: nodeMap.get(edge.target)! }))
    .filter((item) => Boolean(item.targetNode));

  return {
    promptNode: chosen,
    challengeType: 'all-options',
    scenarioText: `You are in ${chosen.name}. Name at least ${Math.min(3, targetEdges.length)} high-percentage transitions, attacks, or escapes from here.`,
    targetEdges,
  };
}
