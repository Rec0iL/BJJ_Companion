export type BuiltinNodeType =
  | 'position'
  | 'guard'
  | 'control'
  | 'takedown'
  | 'pass'
  | 'sweep'
  | 'escape'
  | 'submission';

export type NodeShape =
  | 'icosahedron'
  | 'dodecahedron'
  | 'octahedron'
  | 'box'
  | 'cone'
  | 'tetrahedron'
  | 'torus'
  | 'sphere';

export interface NodeTypeConfig {
  id: string;
  label: string;
  shortLabel: string;
  color: string;
  shape: NodeShape;
  scale: number;
  category: 'state' | 'action' | 'terminal';
  description: string;
  isCustom?: boolean;
}

export type Perspective = 'top' | 'bottom' | 'neutral' | 'offense' | 'defense';

export type Modality = 'both' | 'gi' | 'nogi';

export type Proficiency = 'unseen' | 'learning' | 'drilling' | 'sparring' | 'a-game';

export type BeltLevel = 'white' | 'blue' | 'purple' | 'brown' | 'black';

export type IbjjfRuleset = 'all' | 'white' | 'blue' | 'purple' | 'brown' | 'black';

export type GraphColorMode = 'type' | 'mastery';

export type ViewMode = '3d' | '2d';

export type LinkType = 'transition' | 'counter' | 'chain' | 'setup' | 'escape';

export interface VideoLink {
  id: string;
  title: string;
  url: string;
  startSeconds?: number;
}

export interface NodeMedia {
  id: string;
  nodeId: string;
  mimeType: string;
  dataUrl: string;
  caption?: string;
  createdAt: number;
}

export interface BjjNode {
  id: string;
  name: string;
  aliases: string[];
  type: string;
  perspective: Perspective;
  modality: Modality;
  belt?: BeltLevel;
  description: string;
  notes: string;
  cues: string[];
  mistakes: string[];
  videos: VideoLink[];
  tags: string[];
  proficiency: Proficiency;
  isDefault: boolean;
  hidden?: boolean;
  datasetVersion?: number;
  createdAt: number;
  updatedAt: number;
}

export interface BjjEdge {
  id: string;
  source: string;
  target: string;
  type: LinkType;
  label?: string;
  condition?: string;
  modality: Modality;
  isAGame?: boolean;
  isDefault: boolean;
  hidden?: boolean;
  datasetVersion?: number;
  createdAt: number;
  updatedAt: number;
}

export interface SavedSequence {
  id: string;
  name: string;
  description?: string;
  modality: Modality;
  nodeIds: string[];
  edgeIds: string[];
  createdAt: number;
  updatedAt: number;
}

export interface MatSession {
  id: string;
  date: string; // YYYY-MM-DD
  modality: 'gi' | 'nogi';
  title?: string;
  notes: string;
  drilledNodeIds: string[];
  hitNodeIds: string[];
  caughtNodeIds: string[];
  createdAt: number;
  updatedAt: number;
}

export interface GraphFilterState {
  modality: 'all' | 'gi' | 'nogi';
  aGameOnly: boolean;
  hideLegLocks: boolean;
  ruleset: IbjjfRuleset;
  disabledTypes: string[];
  perspective: 'all' | Perspective;
  showHidden: boolean;
  focusDepth: 1 | 2;
}

export interface ExportBundle {
  schemaVersion: number;
  exportType: 'full' | 'subgraph';
  name: string;
  exportedAt: string;
  datasetVersion: number;
  nodes: BjjNode[];
  edges: BjjEdge[];
  customTypes: NodeTypeConfig[];
  media?: NodeMedia[];
  sequences?: SavedSequence[];
  sessions?: MatSession[];
}

export interface PathResult {
  nodeIds: string[];
  edgeIds: string[];
}
