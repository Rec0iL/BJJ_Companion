import { buildDefaultDataset } from '../src/data/bjj/index.ts';

const { nodes, edges } = buildDefaultDataset();

const nodeIds = new Set<string>();
const duplicateNodes: string[] = [];
for (const n of nodes) {
  if (nodeIds.has(n.id)) duplicateNodes.push(n.id);
  nodeIds.add(n.id);
}

const missingRefs: string[] = [];
const inDegree = new Map<string, number>();
const outDegree = new Map<string, number>();

for (const n of nodes) {
  inDegree.set(n.id, 0);
  outDegree.set(n.id, 0);
}

for (const e of edges) {
  if (!nodeIds.has(e.source)) missingRefs.push(`source:${e.source}`);
  if (!nodeIds.has(e.target)) missingRefs.push(`target:${e.target}`);
  if (e.source === e.target) missingRefs.push(`self-loop:${e.source}`);
  outDegree.set(e.source, (outDegree.get(e.source) ?? 0) + 1);
  inDegree.set(e.target, (inDegree.get(e.target) ?? 0) + 1);
}

const orphans = nodes.filter((n) => (inDegree.get(n.id) ?? 0) === 0 && (outDegree.get(n.id) ?? 0) === 0);

const byType: Record<string, number> = {};
for (const n of nodes) {
  byType[n.type] = (byType[n.type] ?? 0) + 1;
}

const byModality: Record<string, number> = {};
for (const n of nodes) {
  byModality[n.modality] = (byModality[n.modality] ?? 0) + 1;
}

console.log(`Nodes: ${nodes.length}, Edges: ${edges.length}`);
console.log('By type:', byType);
console.log('By modality:', byModality);

if (duplicateNodes.length > 0) {
  console.error('Duplicate node IDs:', duplicateNodes);
  process.exit(1);
}
if (missingRefs.length > 0) {
  console.error('Invalid edge refs:', missingRefs);
  process.exit(1);
}
if (orphans.length > 0) {
  console.error('Orphan nodes:', orphans.map((o) => o.id));
  process.exit(1);
}

// Sanity test pathfinding: Side Control (Bottom) -> Back Control (Offense)
function bfs(start: string, goal: string): string[] | null {
  const queue: string[][] = [[start]];
  const visited = new Set<string>([start]);
  while (queue.length > 0) {
    const path = queue.shift()!;
    const curr = path[path.length - 1];
    if (curr === goal) return path;
    for (const e of edges) {
      if (e.source === curr && !visited.has(e.target)) {
        visited.add(e.target);
        queue.push([...path, e.target]);
      }
    }
  }
  return null;
}

const samplePaths = [
  ['pos-side-control-bottom', 'pos-back-offense'],
  ['pos-mount-bottom', 'sub-inside-heel-hook'],
  ['pos-standing', 'sub-rnc'],
  ['grd-closed', 'pos-mount-top'],
  ['grd-dlr', 'sub-bow-arrow'],
];

for (const [s, g] of samplePaths) {
  const path = bfs(s, g);
  console.log(`Path ${s} -> ${g}:`, path ? path.join(' → ') : 'NO PATH!');
  if (!path) process.exit(1);
}

console.log('Dataset verification PASSED!');
