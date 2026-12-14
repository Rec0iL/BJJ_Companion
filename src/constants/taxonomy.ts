import { BeltLevel, LinkType, NodeTypeConfig, Perspective, Proficiency } from '../types/graph';

export const CURRENT_DATASET_VERSION = 1;

export const BUILTIN_NODE_TYPES: NodeTypeConfig[] = [
  {
    id: 'position',
    label: 'Position / Pin',
    shortLabel: 'Position',
    color: '#E5E2D9', // Warm Pearl / White Belt
    shape: 'dodecahedron',
    scale: 1.35,
    category: 'state',
    description: 'Primary positional hubs & pins (Mount, Back, Side Control, Standing).',
  },
  {
    id: 'guard',
    label: 'Guard',
    shortLabel: 'Guard',
    color: '#3B82F6', // Royal Gi Blue
    shape: 'icosahedron',
    scale: 1.25,
    category: 'state',
    description: 'Bottom defensive and offensive leg-frame systems.',
  },
  {
    id: 'control',
    label: 'Control / Entanglement',
    shortLabel: 'Control',
    color: '#9353D3', // Deep Purple Belt
    shape: 'octahedron',
    scale: 1.18,
    category: 'state',
    description: 'Specialized control hubs (Saddle/411, Front Headlock, Kimura Trap, Truck).',
  },
  {
    id: 'takedown',
    label: 'Takedown / Entry',
    shortLabel: 'Takedown',
    color: '#D98A2B', // Ochre Brass
    shape: 'cone',
    scale: 0.96,
    category: 'action',
    description: 'Standing entries, wrestling shots, judo throws, and guard pulls.',
  },
  {
    id: 'pass',
    label: 'Guard Pass',
    shortLabel: 'Pass',
    color: '#2AA198', // Tactical Teal
    shape: 'box',
    scale: 0.96,
    category: 'action',
    description: 'Techniques to clear the opponent’s legs and establish top pins.',
  },
  {
    id: 'sweep',
    label: 'Sweep / Reversal',
    shortLabel: 'Sweep',
    color: '#4EA874', // Tactical Sage
    shape: 'tetrahedron',
    scale: 0.98,
    category: 'action',
    description: 'Off-balances and reversals moving from bottom to top.',
  },
  {
    id: 'escape',
    label: 'Escape / Recovery',
    shortLabel: 'Escape',
    color: '#B57149', // Brown Belt Umber
    shape: 'torus',
    scale: 0.94,
    category: 'action',
    description: 'Pin escapes, submission defenses, and guard retention recoveries.',
  },
  {
    id: 'submission',
    label: 'Submission',
    shortLabel: 'Sub',
    color: '#D64545', // Coral / Crimson
    shape: 'octahedron',
    scale: 1.1,
    category: 'terminal',
    description: 'Chokes, strangles, joint locks, and compression finishes.',
  },
];

export const LINK_TYPE_META: Record<
  LinkType,
  { label: string; shortLabel: string; color: string; description: string }
> = {
  transition: {
    label: 'Transition / Attack',
    shortLabel: 'Transition',
    color: '#7A8BA3',
    description: 'Direct positional advancement or primary technique entry.',
  },
  counter: {
    label: 'If Defended / Counter',
    shortLabel: 'Counter',
    color: '#E05A5A',
    description: 'Branch when opponent defends, frames, or counters your move.',
  },
  chain: {
    label: 'Chain / Follow-up',
    shortLabel: 'Chain',
    color: '#38B2AC',
    description: 'High-percentage combination or secondary attack.',
  },
  setup: {
    label: 'Threat / Setup',
    shortLabel: 'Setup',
    color: '#E09F3E',
    description: 'Dilemma, grip trap, or reaction-forcing entry.',
  },
  escape: {
    label: 'Escape / Recovery',
    shortLabel: 'Escape',
    color: '#C47B52',
    description: 'Defensive recovery back to guard, neutral, or reversal.',
  },
};

export const PROFICIENCY_META: Record<
  Proficiency,
  { label: string; color: string; bg: string; rank: number }
> = {
  unseen: { label: 'Unseen', color: '#64748B', bg: 'rgba(100,116,139,0.16)', rank: 0 },
  learning: { label: 'Studying', color: '#60A5FA', bg: 'rgba(96,165,250,0.16)', rank: 1 },
  drilling: { label: 'Drilling', color: '#A78BFA', bg: 'rgba(167,139,250,0.16)', rank: 2 },
  sparring: { label: 'Sparring', color: '#34D399', bg: 'rgba(52,211,153,0.16)', rank: 3 },
  'a-game': { label: 'A-Game', color: '#D4AF37', bg: 'rgba(212,175,55,0.22)', rank: 4 },
};

export const PERSPECTIVE_META: Record<Perspective, { label: string; badge: string }> = {
  top: { label: 'Top', badge: 'TOP' },
  bottom: { label: 'Bottom', badge: 'BTM' },
  neutral: { label: 'Neutral', badge: 'NTR' },
  offense: { label: 'Offense', badge: 'OFF' },
  defense: { label: 'Defense', badge: 'DEF' },
};

export const BELT_META: Record<BeltLevel, { label: string; color: string }> = {
  white: { label: 'White', color: '#E5E7EB' },
  blue: { label: 'Blue', color: '#3B82F6' },
  purple: { label: 'Purple', color: '#8B5CF6' },
  brown: { label: 'Brown', color: '#92400E' },
  black: { label: 'Black', color: '#DC2626' },
};

export const CUSTOM_SHAPE_OPTIONS: { id: NodeTypeConfig['shape']; label: string }[] = [
  { id: 'sphere', label: 'Sphere' },
  { id: 'icosahedron', label: 'Polyhedron' },
  { id: 'dodecahedron', label: 'Dodecahedron' },
  { id: 'octahedron', label: 'Diamond' },
  { id: 'box', label: 'Cube' },
  { id: 'cone', label: 'Pyramid' },
  { id: 'tetrahedron', label: 'Tetrahedron' },
  { id: 'torus', label: 'Ring' },
];
