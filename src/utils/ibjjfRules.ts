import { BjjNode, IbjjfRuleset } from '../types/graph';

/**
 * IBJJF competition legality tiers per technique/entanglement ID.
 * - 'blue': legal from Blue Belt+ (e.g., Wrist Lock, Gogoplata)
 * - 'brown': legal from Brown Belt+ (e.g., Kneebar, Toe Hold, Slicers, Estima, Imanari)
 * - 'black-nogi': legal only in IBJJF Adult Black Belt No-Gi (Heel Hooks & Inside/Reaping Ashi)
 * - 'sub-only': never IBJJF legal (Spinal locks without choke like Twister)
 */
type LegalityTier = 'white' | 'blue' | 'brown' | 'black-nogi' | 'sub-only';

const NODE_LEGALITY_OVERRIDES: Record<string, LegalityTier> = {
  // Blue+ in IBJJF
  'sub-wrist-lock': 'blue',
  'sub-gogoplata': 'blue',

  // Brown+ in IBJJF (Gi & No-Gi)
  'sub-kneebar': 'brown',
  'sub-toe-hold': 'brown',
  'sub-calf-slicer': 'brown',
  'sub-bicep-slicer': 'brown',
  'sub-estima-lock': 'brown',
  'sub-banana-split': 'brown',
  'sub-electric-chair-sub': 'brown',
  'td-imanari-roll': 'brown',

  // Black Belt Adult No-Gi only in IBJJF (Reaping / Heel Hooks)
  'sub-inside-heel-hook': 'black-nogi',
  'sub-outside-heel-hook': 'black-nogi',
  'sub-aoki-lock': 'black-nogi',
  'ctl-saddle': 'black-nogi',
  'ctl-outside-ashi': 'black-nogi',
  'ctl-backside-5050': 'black-nogi',

  // Sub-only / ADCC (Spinal lock without choke)
  'sub-twister': 'sub-only',
};

export function getNodeLegalityTier(node: BjjNode): LegalityTier {
  const explicit = NODE_LEGALITY_OVERRIDES[node.id];
  if (explicit) return explicit;
  if (node.tags.includes('spine-lock')) return 'sub-only';
  if (node.tags.includes('compression')) return 'brown';
  return 'white';
}

export function isNodeLegalUnderRuleset(
  node: BjjNode,
  ruleset: IbjjfRuleset,
  activeModality: 'all' | 'gi' | 'nogi',
): boolean {
  if (ruleset === 'all') return true;
  const tier = getNodeLegalityTier(node);

  switch (tier) {
    case 'white':
      return true;
    case 'blue':
      return ruleset === 'blue' || ruleset === 'purple' || ruleset === 'brown' || ruleset === 'black';
    case 'brown':
      return ruleset === 'brown' || ruleset === 'black';
    case 'black-nogi':
      // Legal at IBJJF Black Belt Adult No-Gi (not in Gi)
      return ruleset === 'black' && activeModality !== 'gi';
    case 'sub-only':
      return false;
    default:
      return true;
  }
}

/**
 * Given a position/submission a user "got caught in" during sparring,
 * returns the best defensive/escape hub node ID to study.
 */
const CAUGHT_TO_DEFENSE_MAP: Record<string, string> = {
  'pos-mount-top': 'pos-mount-bottom',
  'pos-side-control-top': 'pos-side-control-bottom',
  'pos-back-offense': 'pos-back-defense',
  'pos-kob-top': 'pos-kob-bottom',
  'pos-north-south-top': 'pos-north-south-bottom',
  'pos-kesa-top': 'pos-kesa-bottom',
  'pos-turtle-top': 'pos-turtle-bottom',
  'sub-triangle': 'esc-triangle-stack',
  'sub-armbar-guard': 'esc-hitchhiker',
  'sub-armbar-mount': 'esc-hitchhiker',
  'sub-kimura': 'esc-kimura-defense',
  'sub-guillotine': 'esc-guillotine-counter',
  'sub-straight-ankle': 'esc-heel-slip',
  'sub-inside-heel-hook': 'esc-running-heel',
  'sub-outside-heel-hook': 'esc-running-heel',
  'ctl-saddle': 'esc-heel-slip',
};

export function resolveDefenseTargetNodeId(caughtNodeId: string): string {
  return CAUGHT_TO_DEFENSE_MAP[caughtNodeId] ?? caughtNodeId;
}
