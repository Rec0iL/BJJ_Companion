import { CURRENT_DATASET_VERSION } from '../../constants/taxonomy';
import { BjjEdge, BjjNode } from '../../types/graph';
import { SEED_EDGE_TUPLES } from './edges';
import { POSITION_AND_GUARD_NODES } from './nodesPositionsAndGuards';
import { TECHNIQUE_NODES } from './nodesTechniques';
import { DEFAULT_NODE_VIDEOS } from './videos';

const BASE_TIMESTAMP = 1765710000000;

export function buildDefaultDataset(): { nodes: BjjNode[]; edges: BjjEdge[] } {
  const allSeedNodes = [...POSITION_AND_GUARD_NODES, ...TECHNIQUE_NODES];

  const nodes: BjjNode[] = allSeedNodes.map((n, index) => ({
    id: n.id,
    name: n.name,
    aliases: n.aliases ?? [],
    type: n.type,
    perspective: n.perspective,
    modality: n.modality,
    belt: n.belt,
    description: n.description,
    notes: '',
    cues: n.cues,
    mistakes: n.mistakes,
    videos: (DEFAULT_NODE_VIDEOS[n.id] ?? []).map((v) => ({ ...v })),
    tags: n.tags,
    proficiency: 'unseen',
    isDefault: true,
    hidden: false,
    datasetVersion: CURRENT_DATASET_VERSION,
    createdAt: BASE_TIMESTAMP + index,
    updatedAt: BASE_TIMESTAMP + index,
  }));

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const edges: BjjEdge[] = SEED_EDGE_TUPLES.map(
    ([source, target, type, label, condition, explicitModality], index) => {
      const src = nodeMap.get(source);
      const tgt = nodeMap.get(target);
      let modality = explicitModality;
      if (!modality) {
        if (src?.modality === 'gi' || tgt?.modality === 'gi') {
          modality = 'gi';
        } else if (src?.modality === 'nogi' || tgt?.modality === 'nogi') {
          modality = 'nogi';
        } else {
          modality = 'both';
        }
      }

      return {
        id: `edge-${source}--${target}--${index}`,
        source,
        target,
        type,
        label,
        condition,
        modality,
        isAGame: false,
        isDefault: true,
        hidden: false,
        datasetVersion: CURRENT_DATASET_VERSION,
        createdAt: BASE_TIMESTAMP + index,
        updatedAt: BASE_TIMESTAMP + index,
      };
    },
  );

  return { nodes, edges };
}
