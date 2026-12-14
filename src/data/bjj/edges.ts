import { LinkType, Modality } from '../../types/graph';

/** Compact tuple: [source, target, type, label, condition?, modality?] */
export type SeedEdgeTuple = [
  source: string,
  target: string,
  type: LinkType,
  label: string,
  condition?: string,
  modality?: Modality,
];

export const SEED_EDGE_TUPLES: SeedEdgeTuple[] = [
  // =========================================================================
  // 1. STANDING & TAKEDOWNS
  // =========================================================================
  ['pos-standing', 'ctl-clinch', 'transition', 'Engage ties', 'Establish inside collar/wrist or lapel grips'],
  ['pos-standing', 'td-double-leg', 'transition', 'Level change shot', 'Opponent stands tall with open hips'],
  ['pos-standing', 'td-single-leg', 'transition', 'Lead leg shot', 'Opponent steps heavy on lead foot'],
  ['pos-standing', 'td-ankle-pick', 'transition', 'Low pick', 'Opponent plants weight forward'],
  ['pos-standing', 'td-arm-drag', 'setup', '2-on-1 drag', 'Opponent reaches with lead hand'],
  ['pos-standing', 'td-foot-sweep', 'transition', 'Timing sweep', 'Opponent steps or crosses feet'],
  ['pos-standing', 'td-collar-drag', 'transition', 'Cross-collar yank', 'Deep lapel grip established', 'gi'],
  ['pos-standing', 'td-guard-pull', 'transition', 'Pull guard', 'Choose bottom game with grips'],
  ['pos-standing', 'td-imanari-roll', 'transition', 'Diving roll', 'Opponent has heavy lead leg', 'nogi'],
  ['pos-standing', 'td-sprawl', 'counter', 'Defend shot', 'Opponent shoots Double or Single Leg'],

  ['ctl-clinch', 'td-snapdown', 'transition', 'Snap head down', 'Opponent leans forward into collar tie'],
  ['ctl-clinch', 'td-duck-under', 'transition', 'Slip under elbow', 'Opponent posts heavy collar tie'],
  ['ctl-clinch', 'td-russian-tie', 'setup', 'Strip collar tie', 'Opponent grips your neck'],
  ['ctl-clinch', 'td-body-lock-td', 'transition', 'Close distance', 'Win double underhooks or clinch'],
  ['ctl-clinch', 'td-osoto-gari', 'transition', 'Outer reap', 'Opponent shifts weight to back heel'],
  ['ctl-clinch', 'td-uchi-mata', 'transition', 'Inner thigh lift', 'Strong overhook or high collar grip'],
  ['ctl-clinch', 'td-seoi-nage', 'transition', 'Turn-in throw', 'Opponent pushes back upright'],
  ['ctl-clinch', 'td-sumi-gaeshi', 'counter', 'Sacrifice throw', 'Opponent drives forward aggressively'],
  ['ctl-clinch', 'td-ankle-pick', 'chain', 'Snap to pick', 'Opponent steps forward after collar snap'],
  ['ctl-clinch', 'td-arm-drag', 'chain', 'Clear & drag', 'Opponent stiff-arms your shoulder'],
  ['ctl-clinch', 'sub-guillotine', 'counter', 'Standing guillotine', 'Opponent shoots with head down'],

  // Takedown finishes & chains
  ['td-double-leg', 'pos-side-control-top', 'transition', 'Cut corner pass', 'Dump past legs cleanly'],
  ['td-double-leg', 'pos-half-guard-top', 'transition', 'Land in half', 'Opponent hooks one leg on landing'],
  ['td-double-leg', 'pos-open-guard-top', 'transition', 'Land in open guard', 'Opponent frames knees on mat'],
  ['td-double-leg', 'td-single-leg', 'chain', 'Switch to single', 'Opponent sprawls one leg back'],
  ['td-double-leg', 'ctl-front-headlock', 'counter', 'Sprawled on', 'Shot stuffed; scramble for chin'],

  ['td-single-leg', 'pos-open-guard-top', 'transition', 'Run the pipe', 'Opponent falls seated'],
  ['td-single-leg', 'ctl-headquarters', 'transition', 'Shelf to HQ', 'Step between legs on takedown'],
  ['td-single-leg', 'pass-leg-drag', 'chain', 'Direct Leg Drag', 'Clear foot across hip on finish'],
  ['td-single-leg', 'td-double-leg', 'chain', 'Switch to double', 'Opponent squares hips with whizzer'],
  ['td-single-leg', 'td-foot-sweep', 'chain', 'Inside trip finish', 'Opponent hops on far foot'],
  ['td-single-leg', 'td-uchi-mata', 'counter', 'Counter whizzer', 'Opponent locks heavy whizzer'],

  ['td-ankle-pick', 'pos-open-guard-top', 'transition', 'Drop to passing', 'Opponent falls backward'],
  ['td-ankle-pick', 'pass-toreando', 'chain', 'Immediate Toreando', 'Keep ankle grip into pass'],
  ['td-ankle-pick', 'pos-kob-top', 'transition', 'Follow straight to KOB', 'Opponent lands flat'],

  ['td-arm-drag', 'ctl-rear-body-lock', 'transition', 'Step behind waist', 'Clear elbow cleanly'],
  ['td-arm-drag', 'td-single-leg', 'chain', 'Drop to single', 'Opponent turns back in to face you'],
  ['td-arm-drag', 'td-foot-sweep', 'chain', 'Inside trip', 'Opponent squares hips defensively'],

  ['td-snapdown', 'ctl-front-headlock', 'transition', 'Cover shoulders', 'Opponent drops to hands and knees'],
  ['td-snapdown', 'pos-turtle-top', 'transition', 'Snap to turtle', 'Opponent balls up'],
  ['td-snapdown', 'td-ankle-pick', 'chain', 'Snap-to-pick', 'Opponent steps wide to catch balance'],

  ['td-foot-sweep', 'pos-side-control-top', 'transition', 'Clean landing', 'Opponent hits flat'],
  ['td-foot-sweep', 'ctl-headquarters', 'transition', 'Step over shin', 'Opponent lands in open guard'],
  ['td-foot-sweep', 'pos-kob-top', 'transition', 'Pin immediately', 'Follow falling hips'],

  ['td-osoto-gari', 'pos-side-control-top', 'transition', 'Drive straight through', 'Clean hip landing'],
  ['td-osoto-gari', 'pos-kesa-top', 'transition', 'Settle in scarf', 'Keep head-and-arm control'],
  ['td-osoto-gari', 'pos-mount-top', 'transition', 'Step straight to mount', 'High-amplitude throw'],

  ['td-uchi-mata', 'pos-side-control-top', 'transition', 'Follow to side', 'Clean throw landing'],
  ['td-uchi-mata', 'pos-kesa-top', 'transition', 'Hold headlock pin', 'Keep upper-body wrap'],
  ['td-uchi-mata', 'td-ankle-pick', 'chain', 'Drop to ankle', 'Opponent hops back on base leg'],

  ['td-seoi-nage', 'pos-side-control-top', 'transition', 'Settle side control', 'Maintain sleeve control'],
  ['td-seoi-nage', 'pos-kesa-top', 'transition', 'Pin in Kesa', 'Tight shoulder wrap on mat'],
  ['td-seoi-nage', 'pos-turtle-top', 'transition', 'Opponent rolls belly-down', 'Follow behind hips'],

  ['td-body-lock-td', 'pos-half-guard-top', 'transition', 'Land chest-to-chest', 'Keep tight waist lock'],
  ['td-body-lock-td', 'ctl-body-lock', 'transition', 'Grounded body lock', 'Opponent sits to butterfly'],
  ['td-body-lock-td', 'pos-side-control-top', 'transition', 'Trip past legs', 'Clean inside/outside trip'],

  ['td-duck-under', 'ctl-rear-body-lock', 'transition', 'Lock waist behind', 'Head pops clear past armpit'],
  ['td-duck-under', 'td-single-leg', 'chain', 'Drop to leg', 'Opponent circles hips away'],

  ['td-russian-tie', 'td-single-leg', 'chain', 'Far single leg', 'Opponent pulls elbow back'],
  ['td-russian-tie', 'ctl-rear-body-lock', 'transition', 'Circle to back', 'Opponent squares hips'],
  ['td-russian-tie', 'td-sumi-gaeshi', 'chain', 'Drop to Sumi', 'Opponent pressures forward heavily'],
  ['td-russian-tie', 'td-foot-sweep', 'chain', 'Inside trip', 'Opponent steps near foot forward'],

  ['td-collar-drag', 'pos-turtle-top', 'transition', 'Opponent hits knees', 'Come up behind hips', 'gi'],
  ['td-collar-drag', 'td-single-leg', 'chain', 'Chase near leg', 'Opponent posts hands wide', 'gi'],
  ['td-collar-drag', 'pos-back-offense', 'transition', 'Direct back climb', 'Opponent falls face-down', 'gi'],

  ['td-sumi-gaeshi', 'pos-mount-top', 'transition', 'Roll straight to mount', 'Clean overhead launch'],
  ['td-sumi-gaeshi', 'grd-butterfly', 'counter', 'Opponent bases wide', 'Keep inside hooks underneath'],
  ['td-sumi-gaeshi', 'grd-slx', 'chain', 'Enter SLX underneath', 'Opponent posts far foot'],
  ['td-sumi-gaeshi', 'ctl-saddle', 'chain', 'Direct Saddle entry', 'Opponent steps over hook', 'nogi'],

  ['td-guard-pull', 'grd-closed', 'transition', 'Close ankles', 'Pull directly around waist'],
  ['td-guard-pull', 'grd-open-seated', 'transition', 'Sit upright', 'Maintain distance & hand-fight'],
  ['td-guard-pull', 'grd-collar-sleeve', 'transition', 'Foot on bicep/hip', 'Grip collar & sleeve first', 'gi'],
  ['td-guard-pull', 'grd-dlr', 'transition', 'Hook outside leg', 'Pull onto standing lead leg'],
  ['td-guard-pull', 'grd-shin-to-shin', 'transition', 'Connect shin', 'Sit right onto lead shin'],
  ['td-guard-pull', 'grd-butterfly', 'transition', 'Insert double hooks', 'Opponent drops to knees'],

  ['td-imanari-roll', 'ctl-saddle', 'transition', 'Lock Inside Sankaku', 'Thread deep behind knee', 'nogi'],
  ['td-imanari-roll', 'ctl-outside-ashi', 'transition', 'Catch Outside Ashi', 'Opponent backsteps slightly', 'nogi'],
  ['td-imanari-roll', 'grd-5050', 'counter', 'Scramble into 50/50', 'Opponent triangles legs defensively', 'nogi'],

  ['ctl-rear-body-lock', 'td-mat-return', 'transition', 'Drag to mat', 'Drop hips and trip sideways'],
  ['ctl-rear-body-lock', 'pos-back-offense', 'transition', 'Climb to back', 'Drag down and insert hooks'],
  ['td-mat-return', 'pos-turtle-top', 'transition', 'Opponent lands on knees', 'Keep seatbelt tight'],
  ['td-mat-return', 'pos-back-offense', 'transition', 'Insert bottom hook', 'Drag straight onto hip'],

  ['td-sprawl', 'ctl-front-headlock', 'transition', 'Snap into Front Headlock', 'Hips heavy over shoulders'],
  ['td-sprawl', 'pos-turtle-top', 'transition', 'Spin behind', 'Circle past arms to hip'],

  // =========================================================================
  // 2. CLOSED GUARD & HIGH / RUBBER / WILLIAMS GUARD ECOSYSTEM
  // =========================================================================
  ['grd-closed', 'grd-high-closed', 'transition', 'Climb shoulders', 'Posture broken; walk legs high'],
  ['grd-closed', 'grd-williams', 'transition', 'Lock overhook clamp', 'Opponent hides arm inside chest'],
  ['grd-closed', 'grd-rubber', 'transition', 'Pull shin over back', 'Posture broken in No-Gi', 'nogi'],
  ['grd-closed', 'swp-scissor', 'transition', 'Scissor Sweep', 'Opponent stays kneeling low'],
  ['grd-closed', 'swp-hip-bump', 'transition', 'Hip Bump Sweep', 'Opponent sits back & postures tall'],
  ['grd-closed', 'swp-flower', 'transition', 'Flower Sweep', 'Opponent bases knees wide'],
  ['grd-closed', 'swp-lumberjack', 'transition', 'Lumberjack Sweep', 'Opponent stands straight up'],
  ['grd-closed', 'sub-armbar-guard', 'transition', 'Armbar entry', 'Arm dragged across centerline'],
  ['grd-closed', 'sub-triangle', 'transition', 'Triangle entry', 'One arm in, one arm out'],
  ['grd-closed', 'sub-omoplata', 'transition', 'Omoplata entry', 'Arm trapped outside hip'],
  ['grd-closed', 'sub-cross-collar', 'transition', 'Cross Collar Choke', 'Deep palm-up lapel grip', 'gi'],
  ['grd-closed', 'sub-kimura', 'transition', 'Kimura grip', 'Opponent posts hand on mat'],
  ['grd-closed', 'sub-guillotine', 'transition', 'Snap Guillotine', 'Opponent drives head forward'],
  ['grd-closed', 'sub-loop-choke', 'setup', 'Set Loop Choke', 'Opponent drives head forward in Gi', 'gi'],
  ['grd-closed', 'sub-straight-armbar', 'setup', 'Cutting Armbar', 'Opponent stiff-arms chest'],
  ['grd-closed', 'sub-wrist-lock', 'setup', 'Pin elbow on chest', 'Opponent frames lapel/sternum'],
  ['grd-closed', 'grd-dlr', 'counter', 'Open to DLR', 'Opponent stands with good posture'],
  ['grd-closed', 'grd-kguard', 'counter', 'Scoop to K-Guard', 'Opponent stands and angles knee'],
  ['grd-closed', 'grd-collar-sleeve', 'counter', 'Open to Collar-Sleeve', 'Opponent opens ankles in Gi', 'gi'],
  ['grd-closed', 'pos-back-offense', 'transition', 'Arm-drag back climb', 'Cross-arm dragged deep across chest'],

  // High / Rubber / Williams chains
  ['grd-high-closed', 'sub-armbar-guard', 'transition', 'Pivot to Armbar', 'Elbow isolated above hips'],
  ['grd-high-closed', 'sub-triangle', 'chain', 'Switch to Triangle', 'Opponent pulls arm back slightly'],
  ['grd-high-closed', 'sub-omoplata', 'chain', 'Cut to Omoplata', 'Opponent stacks inward'],
  ['grd-high-closed', 'sub-mir-lock', 'setup', 'Lock overhook shoulder', 'Opponent hides elbow tight'],
  ['grd-high-closed', 'sub-dead-orchard', 'chain', 'Trap both arms', 'Opponent tucks both elbows inside', 'nogi'],

  ['grd-rubber', 'sub-omoplata', 'transition', 'Clear hand to Omoplata', 'Opponent frames neck', 'nogi'],
  ['grd-rubber', 'sub-gogoplata', 'transition', 'Shin under chin', 'Opponent postures into shin', 'nogi'],
  ['grd-rubber', 'sub-dead-orchard', 'transition', 'Lock Dead Orchard', 'Both arms pinned inside', 'nogi'],
  ['grd-rubber', 'sub-triangle', 'chain', 'Shoot Triangle', 'Opponent pulls far arm free', 'nogi'],

  ['grd-williams', 'sub-omoplata', 'transition', 'Swing to Omoplata', 'Opponent drives shoulder forward'],
  ['grd-williams', 'sub-triangle', 'chain', 'Switch to Triangle', 'Opponent hides elbow to defend Omoplata'],
  ['grd-williams', 'sub-mir-lock', 'transition', 'Overhook Mir Lock', 'Opponent tries to rip arm straight out'],
  ['grd-williams', 'sub-armbar-guard', 'chain', 'Top-leg Armbar', 'Opponent postures high'],

  // Closed Guard Sweep finishes & counters
  ['swp-scissor', 'pos-mount-top', 'transition', 'Follow to Mount', 'Clean scissor finish'],
  ['swp-scissor', 'sub-triangle', 'counter', 'Shoot Triangle', 'Opponent posts far hand wide to stop sweep'],
  ['swp-scissor', 'sub-cross-collar', 'chain', 'Finish Cross Collar', 'Keep lapel grip on top', 'gi'],

  ['swp-hip-bump', 'pos-mount-top', 'transition', 'Land in Mount', 'Opponent unable to post'],
  ['swp-hip-bump', 'sub-kimura', 'counter', 'Snatch Kimura', 'Opponent posts wide hand on mat to block bump'],
  ['swp-hip-bump', 'sub-guillotine', 'counter', 'Drop to Guillotine', 'Opponent drives head forward into chest'],
  ['swp-hip-bump', 'sub-triangle', 'counter', 'Throw Triangle', 'Opponent frames with one hand forward'],
  ['swp-hip-bump', 'ctl-kimura-trap', 'chain', 'Secure Kimura Trap', 'Lock figure-four off post'],

  ['swp-flower', 'pos-mount-top', 'transition', 'Roll into Mount', 'Clean pendulum flip'],
  ['swp-flower', 'sub-armbar-guard', 'counter', 'Swing to Armbar', 'Opponent posts far arm to stop sweep'],

  ['swp-lumberjack', 'pos-mount-top', 'transition', 'Come straight to Mount', 'Opponent topples backward'],
  ['swp-lumberjack', 'pos-open-guard-top', 'transition', 'Stand to pass', 'Opponent recovers open hooks'],

  // =========================================================================
  // 3. HALF GUARD ECOSYSTEM
  // =========================================================================
  ['grd-half', 'grd-knee-shield', 'transition', 'Insert top shin', 'Create chest frame against pressure'],
  ['grd-half', 'grd-coyote', 'transition', 'Win deep underhook', 'Turn onto side and hook outside knee'],
  ['grd-half', 'grd-deep-half', 'transition', 'Dive under hips', 'Opponent drops weight back or stands'],
  ['grd-half', 'grd-lockdown', 'transition', 'Coil Lockdown', 'Flattened slightly in No-Gi', 'nogi'],
  ['grd-half', 'grd-half-butterfly', 'transition', 'Insert butterfly hook', 'Create inside leg elevation'],
  ['grd-half', 'grd-octopus', 'transition', 'Reach behind back', 'Opponent blocks underhook with heavy hip'],
  ['grd-half', 'swp-old-school', 'transition', 'Grab trapped toes', 'Underhook won; drive into hip'],
  ['grd-half', 'swp-john-wayne', 'setup', 'Knee Lever tilt', 'Opponent bases weight forward'],
  ['grd-half', 'ctl-kimura-trap', 'setup', 'Snatch top Kimura', 'Opponent reaches arm toward far hip'],
  ['grd-half', 'grd-closed', 'escape', 'Recover Closed Guard', 'Create hip space with frames'],
  ['grd-half', 'swp-kimura-sweep', 'transition', 'Kimura roll sweep', 'Figure-four locked on near arm'],

  ['grd-knee-shield', 'grd-coyote', 'transition', 'Shoot underhook', 'Opponent pressures forward past shield'],
  ['grd-knee-shield', 'grd-half-butterfly', 'transition', 'Drop foot inside', 'Convert knee shield into elevation hook'],
  ['grd-knee-shield', 'grd-rdlr', 'transition', 'Transition to RDLR', 'Opponent stands up to knee cut'],
  ['grd-knee-shield', 'swp-john-wayne', 'transition', 'Knee Lever Sweep', 'Opponent grabs collar or drives forward'],
  ['grd-knee-shield', 'ctl-kimura-trap', 'setup', 'Catch far-side Kimura', 'Opponent reaches over knee shield'],
  ['grd-knee-shield', 'sub-loop-choke', 'counter', 'Snap Loop Choke', 'Opponent drives head over shield in Gi', 'gi'],
  ['grd-knee-shield', 'grd-kguard', 'transition', 'Thread to K-Guard', 'Opponent stands upright'],
  ['grd-knee-shield', 'grd-closed', 'escape', 'Shrimp to Closed Guard', 'Clear knee shield past hip'],

  ['grd-coyote', 'swp-coyote-knee-tap', 'transition', 'Knee Tap Sweep', 'Opponent bases high without heavy whizzer'],
  ['grd-coyote', 'swp-plan-b', 'counter', 'Roll-Under Plan B', 'Opponent drops heavy whizzer and widens base'],
  ['grd-coyote', 'pos-back-offense', 'transition', 'Limb-clear Back Take', 'Opponent fails to whizzer; circle behind'],
  ['grd-coyote', 'swp-wrestle-up', 'chain', 'Come up to Single Leg', 'Opponent backs hips away'],

  ['swp-coyote-knee-tap', 'pos-half-guard-top', 'transition', 'Settle Top Half', 'Collapse far knee cleanly'],
  ['swp-coyote-knee-tap', 'pos-side-control-top', 'transition', 'Clear straight to Side', 'Free foot while driving across'],
  ['swp-coyote-knee-tap', 'swp-plan-b', 'counter', 'Chain to Plan B', 'Opponent posts hard with whizzer'],

  ['swp-plan-b', 'pos-half-guard-top', 'transition', 'Roll into Top Half', 'Complete shoulder roll'],
  ['swp-plan-b', 'pos-side-control-top', 'transition', 'Pass on landing', 'Keep far leg pinned'],

  ['swp-old-school', 'pos-side-control-top', 'transition', 'Clear into Side Control', 'Topple backward and clear knee'],
  ['swp-old-school', 'pos-half-guard-top', 'transition', 'Land Top Half', 'Opponent hooks ankle on fall'],
  ['swp-old-school', 'swp-plan-b', 'counter', 'Roll under', 'Opponent bases wide on far leg'],

  ['swp-john-wayne', 'pos-mount-top', 'transition', 'Roll straight to Mount', 'Opponent unable to post'],
  ['swp-john-wayne', 'pos-half-guard-top', 'transition', 'Come up to Top Half', 'Opponent recovers leg hook'],
  ['swp-john-wayne', 'grd-coyote', 'chain', 'Off-balance to Underhook', 'Opponent posts far hand to stop tilt'],

  ['grd-deep-half', 'swp-waiter', 'transition', 'Waiter Sweep', 'Opponent sits weight backward'],
  ['grd-deep-half', 'swp-homer-simpson', 'transition', 'Back-Door Sweep', 'Opponent leans weight forward'],
  ['grd-deep-half', 'grd-xguard', 'chain', 'Elevate to X-Guard', 'Opponent stands tall to escape'],
  ['grd-deep-half', 'sub-kneebar', 'setup', 'Roll to Kneebar', 'Opponent backsteps carelessly'],

  ['swp-waiter', 'pass-leg-drag', 'chain', 'Come up in Leg Drag', 'Dump opponent seated'],
  ['swp-waiter', 'pos-back-offense', 'transition', 'Climb to Back', 'Opponent turns hips away'],
  ['swp-waiter', 'pos-side-control-top', 'transition', 'Pass straight to Side', 'Clear far hip on top'],

  ['swp-homer-simpson', 'pass-over-under', 'chain', 'Enter Over-Under Pass', 'Exit back door cleanly'],
  ['swp-homer-simpson', 'pos-half-guard-top', 'transition', 'Settle Top Half', 'Drive hip flat'],

  ['grd-lockdown', 'swp-electric-chair', 'transition', 'Electric Chair Sweep', 'Whip up & dive under far thigh', 'nogi'],
  ['grd-lockdown', 'sub-electric-chair-sub', 'transition', 'Groin Stretch Finish', 'Opponent resists rolling over', 'nogi'],
  ['grd-lockdown', 'grd-coyote', 'chain', 'Whip-Up to Dogfight', 'Double underhooks won', 'nogi'],
  ['grd-lockdown', 'ctl-truck', 'chain', 'Roll into The Truck', 'Opponent steps over defensively', 'nogi'],

  ['swp-electric-chair', 'pos-half-guard-top', 'transition', 'Come up Top Half', 'Roll opponent onto back', 'nogi'],
  ['swp-electric-chair', 'pos-side-control-top', 'transition', 'Pass straight to Side', 'Clear leg on top', 'nogi'],

  ['grd-half-butterfly', 'swp-butterfly-hook', 'transition', 'Hook Sweep', 'Load weight over inside hook'],
  ['grd-half-butterfly', 'swp-shoulder-crunch', 'transition', 'Shoulder Crunch Sweep', 'Clamp tight above shoulder'],
  ['grd-half-butterfly', 'grd-slx', 'transition', 'Elevate to SLX', 'Opponent posts far leg to stop sweep'],
  ['grd-half-butterfly', 'ctl-saddle', 'transition', 'Kip straight to Saddle', 'Elevate far leg across centerline'],
  ['grd-half-butterfly', 'grd-xguard', 'chain', 'Enter X-Guard', 'Opponent stands up on posted leg'],

  ['grd-octopus', 'swp-octopus-bump', 'transition', 'Octopus Hip-Bump', 'Opponent drives chest forward'],
  ['grd-octopus', 'pos-back-offense', 'transition', 'Climb behind shoulder', 'Opponent fails to reclaim head position'],
  ['grd-octopus', 'swp-wrestle-up', 'chain', 'Build up to Single', 'Opponent backs hips away'],

  ['swp-octopus-bump', 'pos-half-guard-top', 'transition', 'Settle Top Half', 'Roll over trapped leg'],
  ['swp-octopus-bump', 'pos-side-control-top', 'transition', 'Land Side Control', 'Clear knee during roll'],

  // =========================================================================
  // 4. BUTTERFLY, SEATED, SHIN-TO-SHIN & OPEN GUARD ECOSYSTEM
  // =========================================================================
  ['grd-open-seated', 'grd-butterfly', 'transition', 'Insert double hooks', 'Opponent drops to knees'],
  ['grd-open-seated', 'grd-shin-to-shin', 'transition', 'Connect Shin-to-Shin', 'Opponent steps lead leg close'],
  ['grd-open-seated', 'swp-arm-drag-seated', 'transition', 'Seated Arm Drag', 'Opponent reaches for head or grips'],
  ['grd-open-seated', 'swp-wrestle-up', 'transition', 'Heist to Single Leg', 'Opponent backs out of range'],
  ['grd-open-seated', 'swp-dummy', 'transition', 'Dummy Sweep', 'Opponent steps square-footed'],
  ['grd-open-seated', 'grd-supine-retention', 'counter', 'Drop to supine frames', 'Opponent pushes shoulders backward'],
  ['grd-open-seated', 'grd-collar-sleeve', 'transition', 'Drop to Collar-Sleeve', 'Establish collar & sleeve grips', 'gi'],
  ['grd-open-seated', 'sub-guillotine', 'counter', 'Snap Guillotine', 'Opponent dives head-low to Body Lock'],

  ['grd-butterfly', 'swp-butterfly-hook', 'transition', 'Hook Sweep', 'Underhook/overhook secured'],
  ['grd-butterfly', 'swp-shoulder-crunch', 'transition', 'Shoulder Crunch Sumi', 'Lock gable above shoulder'],
  ['grd-butterfly', 'swp-arm-drag-seated', 'transition', 'Arm Drag to Back', 'Opponent posts hand on knee/chest'],
  ['grd-butterfly', 'grd-slx', 'transition', 'Elevate to SLX', 'Opponent posts far foot to block sweep'],
  ['grd-butterfly', 'grd-xguard', 'transition', 'Scoot into X-Guard', 'Opponent stands tall over hooks'],
  ['grd-butterfly', 'ctl-saddle', 'transition', 'Cross-Ashi elevation', 'Elevate and scoop far leg across'],
  ['grd-butterfly', 'sub-guillotine', 'counter', 'High-Elbow Guillotine', 'Opponent drives head low into chest'],
  ['grd-butterfly', 'sub-mir-lock', 'setup', 'Overhook Shoulder Lock', 'Opponent digs heavy underhook'],
  ['grd-butterfly', 'grd-half-butterfly', 'counter', 'Drop one hook outside', 'Opponent flattens one knee'],

  ['swp-butterfly-hook', 'pos-mount-top', 'transition', 'Follow straight to Mount', 'Clean roll over shoulder'],
  ['swp-butterfly-hook', 'pos-side-control-top', 'transition', 'Settle Side Control', 'Keep trapped arm tight'],
  ['swp-butterfly-hook', 'grd-slx', 'counter', 'Drop into SLX', 'Opponent posts far leg wide to stop sweep'],

  ['swp-shoulder-crunch', 'pos-side-control-top', 'transition', 'Land Side Control', 'Keep shoulder pinned'],
  ['swp-shoulder-crunch', 'pos-mount-top', 'transition', 'Follow to Mount', 'Clean roll'],
  ['swp-shoulder-crunch', 'ctl-saddle', 'counter', 'Enter Saddle', 'Opponent bases wide on far foot'],

  ['swp-arm-drag-seated', 'pos-back-offense', 'transition', 'Take Back directly', 'Clear elbow and insert hooks'],
  ['swp-arm-drag-seated', 'pos-turtle-top', 'transition', 'Chase Turtle Top', 'Opponent turns belly-down'],
  ['swp-arm-drag-seated', 'swp-wrestle-up', 'chain', 'Switch to Single Leg', 'Opponent squares hips away'],

  ['grd-shin-to-shin', 'grd-slx', 'transition', 'Rock underneath to SLX', 'Lift shin and scoop hips under'],
  ['grd-shin-to-shin', 'grd-xguard', 'transition', 'Shoot deep to X-Guard', 'Opponent steps wide over hook'],
  ['grd-shin-to-shin', 'ctl-saddle', 'transition', 'Invert/Kip to Saddle', 'Opponent backsteps or defends SLX'],
  ['grd-shin-to-shin', 'swp-wrestle-up', 'transition', 'Heist Single Leg', 'Opponent pulls lead leg back'],

  ['grd-supine-retention', 'grd-dlr', 'transition', 'Hook DLR', 'Opponent steps lead foot forward'],
  ['grd-supine-retention', 'grd-rdlr', 'transition', 'Hook RDLR', 'Opponent steps inside to Knee Cut'],
  ['grd-supine-retention', 'grd-kguard', 'transition', 'Enter K-Guard', 'Opponent postures over near knee'],
  ['grd-supine-retention', 'grd-slx', 'transition', 'Scoot under to SLX', 'Opponent steps over shin'],
  ['grd-supine-retention', 'grd-collar-sleeve', 'transition', 'Collar-Sleeve grips', 'Grab cross-collar & sleeve', 'gi'],
  ['grd-supine-retention', 'grd-spider', 'transition', 'Double bicep Spider', 'Secure both sleeves', 'gi'],
  ['grd-supine-retention', 'grd-lasso', 'transition', 'Thread Lasso', 'Secure sleeve and circle leg', 'gi'],
  ['grd-supine-retention', 'grd-inverted', 'counter', 'Invert on shoulders', 'Opponent sprints outside to pass'],
  ['grd-supine-retention', 'swp-dummy', 'transition', 'Dummy Sweep', 'Opponent squares feet'],
  ['grd-supine-retention', 'swp-tripod', 'transition', 'Tripod Sweep', 'Foot on hip + ankle grip'],
  ['grd-supine-retention', 'esc-guard-retention', 'escape', 'High-Leg Retention', 'Opponent clears feet to hip line'],

  // =========================================================================
  // 5. DLR, RDLR, SLX, X-GUARD, K-GUARD, GI GUARDS & INVERTED
  // =========================================================================
  ['grd-dlr', 'swp-berimbolo', 'transition', 'Berimbolo inversion', 'Opponent sits hip to mat or angles'],
  ['grd-dlr', 'swp-tripod', 'transition', 'Tripod Sweep', 'Opponent stands tall on heels'],
  ['grd-dlr', 'swp-sickle', 'chain', 'Sickle Sweep', 'Opponent steps back from Tripod'],
  ['grd-dlr', 'swp-overhead-dlr', 'transition', 'Overhead / Balloon', 'Opponent pressures chest forward'],
  ['grd-dlr', 'swp-wrestle-up', 'transition', 'Sit-Up Single Leg', 'Opponent backs out & strips hook'],
  ['grd-dlr', 'grd-xguard', 'transition', 'Drop under to X-Guard', 'Elevate weight with free foot'],
  ['grd-dlr', 'grd-slx', 'transition', 'Switch to SLX', 'Shoot hip under near leg'],
  ['grd-dlr', 'grd-kguard', 'transition', 'Scoop to K-Guard', 'Opponent clears DLR hook inward'],
  ['grd-dlr', 'grd-rdlr', 'counter', 'Switch to RDLR', 'Opponent turns knee inward for Knee Cut'],
  ['grd-dlr', 'grd-worm', 'transition', 'Feed far lapel', 'Skirt freed in Gi', 'gi'],
  ['grd-dlr', 'grd-5050', 'transition', 'Spin into 50/50', 'Opponent sits to defend Berimbolo'],

  ['grd-rdlr', 'swp-kiss-dragon', 'transition', 'Kiss of the Dragon', 'Opponent drives forward to Knee Cut'],
  ['grd-rdlr', 'grd-kguard', 'transition', 'Switch to K-Guard', 'Opponent posts wide to block inversion'],
  ['grd-rdlr', 'grd-shin-to-shin', 'transition', 'Sit up to Shin-to-Shin', 'Opponent steps backward'],
  ['grd-rdlr', 'grd-slx', 'chain', 'Under-scoop to SLX', 'Elevate knee-cut leg'],
  ['grd-rdlr', 'swp-tripod', 'transition', 'Tripod Sweep', 'Opponent stands tall'],

  ['grd-slx', 'swp-slx-standup', 'transition', 'SLX Twist Sweep', 'Knock opponent seated & come up'],
  ['grd-slx', 'grd-xguard', 'transition', 'Switch to X-Guard', 'Opponent peels outside hip foot'],
  ['grd-slx', 'sub-straight-ankle', 'transition', 'Straight Ankle Lock', 'Opponent falls back or leaves foot exposed'],
  ['grd-slx', 'sub-aoki-lock', 'chain', 'Pop heel to Aoki Lock', 'Opponent boots against Straight Ankle', 'nogi'],
  ['grd-slx', 'ctl-outside-ashi', 'transition', 'Swing to Outside Ashi', 'Opponent sits back protecting ankle'],
  ['grd-slx', 'ctl-saddle', 'transition', 'Cross-step to Saddle', 'Opponent turns knee inward'],

  ['grd-xguard', 'swp-xguard-standup', 'transition', 'X-Guard Technical Standup', 'Opponent leans forward onto hands'],
  ['grd-xguard', 'swp-xguard-overhead', 'transition', 'Backward / Overhead Sweep', 'Opponent leans weight back'],
  ['grd-xguard', 'ctl-saddle', 'transition', 'Elevate into Saddle', 'Scoop secondary leg cleanly'],
  ['grd-xguard', 'ctl-crab-ride', 'chain', 'Pivot to Crab Ride', 'Opponent sits hips down'],

  ['grd-kguard', 'ctl-backside-5050', 'transition', 'Spin to Backside 50/50', 'Opponent stays standing in No-Gi', 'nogi'],
  ['grd-kguard', 'swp-matrix', 'transition', 'Matrix Back Take', 'Kick far hip through'],
  ['grd-kguard', 'grd-5050', 'chain', 'Settle in 50/50', 'Opponent drops hip defending heel'],
  ['grd-kguard', 'sub-kneebar', 'chain', 'Extend to Kneebar', 'Opponent backsteps straight out'],
  ['grd-kguard', 'grd-xguard', 'chain', 'Drop under to X-Guard', 'Opponent elevates hips high'],

  ['grd-collar-sleeve', 'sub-triangle', 'transition', 'Shoot Triangle', 'Collar pulls posture down', 'gi'],
  ['grd-collar-sleeve', 'sub-omoplata', 'chain', 'Cut to Omoplata', 'Opponent hides head defending Triangle', 'gi'],
  ['grd-collar-sleeve', 'swp-overhead-dlr', 'transition', 'Balloon / Overhead Sweep', 'Opponent drives forward', 'gi'],
  ['grd-collar-sleeve', 'swp-tripod', 'transition', 'Tripod Sweep', 'Opponent stands tall & back', 'gi'],
  ['grd-collar-sleeve', 'grd-dlr', 'transition', 'Drop foot to DLR', 'Opponent steps lead leg close', 'gi'],
  ['grd-collar-sleeve', 'grd-lasso', 'transition', 'Thread Lasso', 'Opponent strips collar grip', 'gi'],
  ['grd-collar-sleeve', 'sub-loop-choke', 'setup', 'Snap Loop Choke', 'Opponent drives head into chest', 'gi'],

  ['grd-spider', 'swp-spider-overhead', 'transition', 'Spider Overhead Sweep', 'Opponent leans forward', 'gi'],
  ['grd-spider', 'grd-lasso', 'transition', 'Thread to Lasso', 'Opponent clears one bicep foot', 'gi'],
  ['grd-spider', 'sub-triangle', 'transition', 'Shoot Triangle', 'Opponent drops one knee down', 'gi'],
  ['grd-spider', 'sub-omoplata', 'chain', 'Swing to Omoplata', 'Opponent pulls one sleeve free', 'gi'],
  ['grd-spider', 'grd-dlr', 'transition', 'Drop to DLR', 'Opponent stands wide', 'gi'],

  ['grd-lasso', 'swp-lasso', 'transition', 'Lasso Overhead Sweep', 'Spin underneath far leg', 'gi'],
  ['grd-lasso', 'sub-omoplata', 'transition', 'Cut to Omoplata', 'Opponent pulls elbow upward', 'gi'],
  ['grd-lasso', 'sub-bicep-slicer', 'setup', 'Lock Bicep Slicer', 'Opponent stacks into lasso shin', 'gi'],
  ['grd-lasso', 'sub-triangle', 'chain', 'Shoot Triangle', 'Opponent strips free sleeve', 'gi'],
  ['grd-lasso', 'grd-spider', 'chain', 'Unwind to Spider', 'Opponent steps back to create space', 'gi'],

  ['grd-worm', 'swp-worm-ringworm', 'transition', 'Worm / Ringworm Sweep', 'Drive hips over trapped lapel leg', 'gi'],
  ['grd-worm', 'pos-back-offense', 'transition', 'Climb to Back', 'Opponent turns hips away to free lapel', 'gi'],
  ['grd-worm', 'grd-xguard', 'chain', 'Slide into X-Guard', 'Opponent jumps over outside foot', 'gi'],

  ['grd-inverted', 'ctl-saddle', 'transition', 'Drop into Saddle', 'Scoop inside knee line'],
  ['grd-inverted', 'sub-kneebar', 'transition', 'Catch Kneebar', 'Opponent steps leg straight past'],
  ['grd-inverted', 'ctl-crab-ride', 'transition', 'Insert Crab Ride hooks', 'Opponent sits hip to mat'],
  ['grd-inverted', 'sub-triangle', 'counter', 'Invert into Triangle', 'Opponent dives chest forward'],

  // Open Guard Sweep finishes & chains
  ['swp-dummy', 'pos-open-guard-top', 'transition', 'Pop up to Passing', 'Keep ankle control'],
  ['swp-dummy', 'pass-leg-drag', 'chain', 'Direct Leg Drag', 'Drag one ankle across hip'],

  ['swp-tripod', 'pos-open-guard-top', 'transition', 'Stand into Passing', 'Opponent sits flat'],
  ['swp-tripod', 'pass-leg-drag', 'chain', 'Follow to Leg Drag', 'Shelf gripped ankle'],
  ['swp-tripod', 'swp-sickle', 'counter', 'Switch to Sickle', 'Opponent steps near foot back'],

  ['swp-sickle', 'pos-open-guard-top', 'transition', 'Stand into Passing', 'Keep ankle elevated'],
  ['swp-sickle', 'ctl-headquarters', 'transition', 'Step to HQ', 'Pin shin immediately'],

  ['swp-overhead-dlr', 'pos-mount-top', 'transition', 'Land in Mount', 'Follow overhead launch'],
  ['swp-overhead-dlr', 'pos-kob-top', 'transition', 'Settle Knee on Belly', 'Maintain sleeve/collar'],

  ['swp-berimbolo', 'ctl-crab-ride', 'transition', 'Secure Crab Ride', 'Thread wedge hooks behind knees'],
  ['swp-berimbolo', 'pos-back-offense', 'transition', 'Direct Back Take', 'Clean inversion to seatbelt'],
  ['swp-berimbolo', 'pass-leg-drag', 'counter', 'Come up to Leg Drag', 'Opponent sits heavy blocking hooks'],
  ['swp-berimbolo', 'ctl-truck', 'chain', 'Lock The Truck', 'Trap one leg in lockdown'],

  ['swp-kiss-dragon', 'ctl-crab-ride', 'transition', 'Elevate to Crab Ride', 'Extend hooks behind hamstring'],
  ['swp-kiss-dragon', 'pos-back-offense', 'transition', 'Climb to Back', 'Seatbelt secured on spin'],
  ['swp-kiss-dragon', 'pass-leg-drag', 'counter', 'Pop up Leg Drag', 'Opponent drops butt straight down'],

  ['swp-matrix', 'pos-back-offense', 'transition', 'Climb straight to Back', 'Collapse far hip cleanly'],
  ['swp-matrix', 'ctl-crab-ride', 'transition', 'Settle Crab Ride', 'Opponent sits to defend hooks'],

  ['swp-slx-standup', 'pass-leg-drag', 'chain', 'Stand into Leg Drag', 'Keep ankle pinned across hip'],
  ['swp-slx-standup', 'pos-open-guard-top', 'transition', 'Top Passing', 'Opponent recovers open hooks'],
  ['swp-slx-standup', 'sub-straight-ankle', 'counter', 'Drop to Ankle Lock', 'Opponent resists standing'],

  ['swp-xguard-standup', 'pass-leg-drag', 'chain', 'Finish in Leg Drag', 'Keep ankle shelved'],
  ['swp-xguard-standup', 'pos-side-control-top', 'transition', 'Run straight to Side', 'Pass legs cleanly'],

  ['swp-xguard-overhead', 'pos-half-guard-top', 'transition', 'Settle Top Half', 'Come up controlling leg'],
  ['swp-xguard-overhead', 'pos-side-control-top', 'transition', 'Clear to Side Control', 'Pin far hip immediately'],

  ['swp-wrestle-up', 'td-single-leg', 'chain', 'Finish Single Leg', 'Drive forward on feet'],
  ['swp-wrestle-up', 'pos-open-guard-top', 'transition', 'Force opponent seated', 'Step into passing'],
  ['swp-wrestle-up', 'pos-side-control-top', 'transition', 'Run past legs', 'Clean hip-heist finish'],

  ['swp-lasso', 'pos-side-control-top', 'transition', 'Roll into Side Control', 'Keep lasso sleeve tight', 'gi'],
  ['swp-lasso', 'pos-mount-top', 'transition', 'Follow to Mount', 'Clean roll', 'gi'],

  ['swp-spider-overhead', 'pos-mount-top', 'transition', 'Land in Mount', 'Ride double sleeves up', 'gi'],
  ['swp-spider-overhead', 'sub-triangle', 'counter', 'Lock Triangle', 'Opponent posts one arm to stop sweep', 'gi'],

  ['swp-worm-ringworm', 'pass-leg-drag', 'chain', 'Finish in Leg Drag', 'Keep lapel tight', 'gi'],
  ['swp-worm-ringworm', 'pos-side-control-top', 'transition', 'Settle Side Control', 'Pin far shoulder', 'gi'],

  ['ctl-crab-ride', 'swp-crab-back-take', 'transition', 'Climb to Back', 'Elevate hips with both shins'],
  ['ctl-crab-ride', 'pass-leg-drag', 'counter', 'Come up to Leg Drag', 'Opponent drops weight flat'],
  ['ctl-crab-ride', 'ctl-truck', 'chain', 'Lock The Truck', 'Isolate one leg tightly'],
  ['swp-crab-back-take', 'pos-back-offense', 'transition', 'Secure Back Control', 'Seatbelt & hooks locked'],

  ['swp-kimura-sweep', 'pos-side-control-top', 'transition', 'Land Side Control', 'Keep figure-four locked'],
  ['swp-kimura-sweep', 'ctl-kimura-trap', 'chain', 'Stay in Kimura Trap', 'Follow opponent roll'],

  // =========================================================================
  // 6. GUARD PASSING ECOSYSTEM (TOP PERSPECTIVE)
  // =========================================================================
  ['pos-closed-guard-top', 'pass-standing-cg-break', 'transition', 'Stand & Break', 'Control one sleeve/wrist and stand'],
  ['pos-closed-guard-top', 'pass-kneeling-cg-break', 'transition', 'Knee-in-Tailbone', 'Pin hips flat and wedge knee'],
  ['pos-closed-guard-top', 'pass-sao-paulo', 'transition', 'Sao Paulo Pressure', 'Pin shoulder flat with underhook'],
  ['pos-closed-guard-top', 'sub-ezekiel', 'setup', 'Sneaky Ezekiel', 'Opponent opens elbows carelessly'],
  ['pos-closed-guard-top', 'esc-triangle-stack', 'counter', 'Defend Triangle', 'Opponent throws legs up for Triangle'],

  ['pass-standing-cg-break', 'ctl-headquarters', 'transition', 'Drop straight to HQ', 'Ankles pop open cleanly'],
  ['pass-standing-cg-break', 'pos-open-guard-top', 'transition', 'Transition to Open Passing', 'Step back cleanly'],
  ['pass-standing-cg-break', 'pass-knee-cut', 'chain', 'Immediate Knee Cut', 'Step over bottom leg'],

  ['pass-kneeling-cg-break', 'ctl-headquarters', 'transition', 'Step to HQ', 'Ankles open'],
  ['pass-kneeling-cg-break', 'pass-knee-cut', 'chain', 'Slice Knee Cut', 'Pin bottom thigh flat'],
  ['pass-kneeling-cg-break', 'pass-over-under', 'chain', 'Drop to Over-Under', 'Control one knee underneath'],

  ['pass-sao-paulo', 'pos-half-guard-top', 'transition', 'Drop into Top Half', 'Pry top knee open'],
  ['pass-sao-paulo', 'pos-side-control-top', 'transition', 'Clear straight to Side', 'Free foot past thigh'],

  // Open Guard Top & Headquarters Hub
  ['pos-open-guard-top', 'ctl-headquarters', 'transition', 'Step into Headquarters', 'Trap one thigh between knees'],
  ['pos-open-guard-top', 'ctl-body-lock', 'transition', 'Lock Body Lock', 'Close distance on Seated/Butterfly'],
  ['pos-open-guard-top', 'pass-toreando', 'transition', 'Toreando Pass', 'Control ankles/shins outside'],
  ['pos-open-guard-top', 'pass-leg-drag', 'transition', 'Leg Drag Pass', 'Clear one foot across hip'],
  ['pos-open-guard-top', 'pass-xpass', 'transition', 'X-Pass', 'Pin near shin and kick free'],
  ['pos-open-guard-top', 'pass-over-under', 'transition', 'Over-Under Pass', 'Dive under one leg, sprawl over other'],
  ['pos-open-guard-top', 'pass-double-under', 'transition', 'Double Under Stack', 'Scoop under both hamstrings'],
  ['pos-open-guard-top', 'pass-floating', 'transition', 'Floating / High Step', 'Post hands near shoulders'],
  ['pos-open-guard-top', 'pass-camping', 'transition', 'J-Point Camping', 'Beat feet and park chest behind knees', 'nogi'],
  ['pos-open-guard-top', 'pass-crazy-dog', 'transition', 'Crazy Dog Cross-Step', 'Beat DLR/RDLR hooks'],
  ['pos-open-guard-top', 'pass-collar-drag-pass', 'transition', 'Collar Drag Pass', 'Yank cross-collar on seated guard', 'gi'],
  ['pos-open-guard-top', 'sub-estima-lock', 'counter', 'Snatch Estima Lock', 'Opponent posts lazy foot on hip'],
  ['pos-open-guard-top', 'esc-heel-slip', 'counter', 'Defend Leg Entry', 'Opponent drops underneath into Ashi'],

  ['ctl-headquarters', 'pass-knee-cut', 'transition', 'Knee Cut Pass', 'Opponent turns hips toward you'],
  ['ctl-headquarters', 'pass-smash', 'transition', 'Smash / Folding Pass', 'Opponent drops knee shield flat'],
  ['ctl-headquarters', 'pass-long-step', 'chain', 'Long Step Pass', 'Opponent blocks Knee Cut heavily'],
  ['ctl-headquarters', 'pass-split-squat', 'transition', 'Split Squat Shin-Pin', 'Pin inside shin to mat'],
  ['ctl-headquarters', 'pass-xpass', 'chain', 'Stand into X-Pass', 'Opponent frames far hip hard'],
  ['ctl-headquarters', 'pass-backstep', 'chain', 'Backstep over hook', 'Opponent inserts RDLR or Knee Shield'],

  ['ctl-body-lock', 'pass-body-lock', 'transition', 'Step over shin', 'Flatten shoulders & clear hooks'],
  ['ctl-body-lock', 'pos-half-guard-top', 'transition', 'Settle Chest-to-Chest Half', 'Clear one butterfly hook'],

  // Top Half Guard Passing Hub
  ['pos-half-guard-top', 'pass-tripod-half', 'transition', 'Tripod / Mount Pass', 'Crossface + far underhook won'],
  ['pos-half-guard-top', 'pass-hip-switch-half', 'transition', 'Hip Switch Pass', 'Drop hip toward legs'],
  ['pos-half-guard-top', 'pass-leg-weave', 'transition', 'Leg Weave Pass', 'Opponent inserts high Knee Shield'],
  ['pos-half-guard-top', 'pass-backstep', 'transition', 'Backstep Pass', 'Opponent frames strong Knee Shield'],
  ['pos-half-guard-top', 'pass-smash', 'transition', 'Smash / Folding Pass', 'Collapse knee shield sideways'],
  ['pos-half-guard-top', 'ctl-reverse-scarf', 'transition', 'Switch to Reverse Scarf', 'Win far underhook and drop hip'],
  ['pos-half-guard-top', 'sub-darce', 'setup', 'Catch D’Arce Choke', 'Opponent shoots sloppy low underhook'],
  ['pos-half-guard-top', 'ctl-kimura-trap', 'setup', 'Lock Top Kimura', 'Opponent frames far arm carelessly'],
  ['pos-half-guard-top', 'sub-arm-triangle', 'setup', 'Head-and-Arm wrap', 'Opponent extends far arm framing neck'],

  // Pass finishes & chains
  ['pass-toreando', 'pos-side-control-top', 'transition', 'Drop to Side Control', 'Clear knees & pin far hip'],
  ['pass-toreando', 'pos-kob-top', 'transition', 'Land Knee on Belly', 'Pin sternum dynamically'],
  ['pass-toreando', 'pos-north-south-top', 'chain', 'Circle North-South', 'Opponent frames near hip hard'],
  ['pass-toreando', 'pass-leg-drag', 'chain', 'Chain to Leg Drag', 'Opponent high-pummels top leg'],
  ['pass-toreando', 'pass-camping', 'chain', 'Park in Camping', 'Opponent retains frames at hip', 'nogi'],

  ['pass-knee-cut', 'pos-side-control-top', 'transition', 'Settle Side Control', 'Clear trailing ankle cleanly'],
  ['pass-knee-cut', 'pos-mount-top', 'transition', 'Slide straight to Mount', 'Far underhook elevated high'],
  ['pass-knee-cut', 'pass-long-step', 'counter', 'Switch to Long Step', 'Opponent frames heavily against knee slide'],
  ['pass-knee-cut', 'pass-smash', 'counter', 'Collapse to Smash Pass', 'Opponent inserts strong Knee Shield'],
  ['pass-knee-cut', 'pos-back-offense', 'chain', 'Take Back', 'Opponent turns belly-down defending pass'],

  ['pass-leg-drag', 'pos-side-control-top', 'transition', 'Pin Side Control', 'Keep hip shelved'],
  ['pass-leg-drag', 'pos-back-offense', 'transition', 'Take Back', 'Opponent turns away to escape hip pin'],
  ['pass-leg-drag', 'pos-mount-top', 'chain', 'Step across to Mount', 'Far leg completely pinned'],
  ['pass-leg-drag', 'ctl-crab-ride', 'chain', 'Follow into Crab Ride', 'Opponent inverts defensively'],

  ['pass-smash', 'pos-side-control-top', 'transition', 'Walk around to Side', 'Both knees pinned flat'],
  ['pass-smash', 'pos-mount-top', 'transition', 'Step over to Mount', 'Hips flattened completely'],
  ['pass-smash', 'pos-half-guard-top', 'transition', 'Drop into Top Half', 'Opponent hooks bottom ankle'],

  ['pass-long-step', 'pos-side-control-top', 'transition', 'Drop to Side Control', 'Clear leg arc cleanly'],
  ['pass-long-step', 'pos-north-south-top', 'transition', 'Circle to North-South', 'Opponent turns in'],

  ['pass-xpass', 'pos-kob-top', 'transition', 'Land Knee on Belly', 'Stiff-arm shin to mat'],
  ['pass-xpass', 'pos-side-control-top', 'transition', 'Settle Side Control', 'Drop hip heavy'],
  ['pass-xpass', 'pass-leg-drag', 'chain', 'Switch to Leg Drag', 'Opponent recovers top leg'],

  ['pass-over-under', 'pos-side-control-top', 'transition', 'Clear shin to Side', 'Hips pinned flat'],
  ['pass-over-under', 'pos-mount-top', 'transition', 'Step straight to Mount', 'Far leg pinned low'],

  ['pass-double-under', 'pos-side-control-top', 'transition', 'Dump legs to Side', 'Stack hips over shoulders'],
  ['pass-double-under', 'pos-north-south-top', 'transition', 'Settle North-South', 'Opponent rolls shoulders flat'],
  ['pass-double-under', 'pos-turtle-top', 'transition', 'Opponent rolls belly-down', 'Follow hips cleanly'],

  ['pass-body-lock', 'pos-mount-top', 'transition', 'Slide straight to Mount', 'Clear final shin cleanly'],
  ['pass-body-lock', 'pos-side-control-top', 'transition', 'Settle Side Control', 'Pin far hip'],
  ['pass-body-lock', 'pos-half-guard-top', 'transition', 'Pin Chest-to-Chest Half', 'Opponent traps ankle'],

  ['pass-floating', 'pos-mount-top', 'transition', 'Drop straight to Mount', 'Pummel past both shins'],
  ['pass-floating', 'pos-side-control-top', 'transition', 'Land Side Control', 'High-step outside hip'],
  ['pass-floating', 'ctl-saddle', 'chain', 'Backstep into Saddle', 'Opponent elevates far leg'],

  ['pass-leg-weave', 'pos-side-control-top', 'transition', 'Walk past to Side', 'Weave arm pins thighs'],
  ['pass-leg-weave', 'pos-mount-top', 'transition', 'Step over to Mount', 'Knees flattened'],

  ['pass-backstep', 'ctl-reverse-scarf', 'transition', 'Settle Reverse Scarf', 'Clear knee shield'],
  ['pass-backstep', 'pos-side-control-top', 'transition', 'Free leg to Side', 'Pin upper body'],
  ['pass-backstep', 'ctl-saddle', 'chain', 'Drop straight to Saddle', 'Triangle trapped leg on backstep'],
  ['pass-backstep', 'ctl-kimura-trap', 'chain', 'Snatch Kimura', 'Opponent reaches for underhook'],

  ['pass-tripod-half', 'pos-mount-top', 'transition', 'Slide straight to Mount', 'Windshield-wiper shin free'],
  ['pass-tripod-half', 'pos-side-control-top', 'transition', 'Clear to Side Control', 'Pry top leg off knee'],

  ['pass-hip-switch-half', 'pos-side-control-top', 'transition', 'Pry leg free to Side', 'Push top knee down'],
  ['pass-hip-switch-half', 'ctl-reverse-scarf', 'transition', 'Hold Reverse Scarf', 'Control far underhook'],

  ['pass-camping', 'pos-north-south-top', 'transition', 'Slip to North-South', 'Guard frames fatigue', 'nogi'],
  ['pass-camping', 'pos-side-control-top', 'transition', 'Settle Side Control', 'Knees drop clear', 'nogi'],
  ['pass-camping', 'ctl-wrist-ride', 'chain', 'Trap far wrist', 'Opponent turns to side', 'nogi'],

  ['pass-crazy-dog', 'pos-side-control-top', 'transition', 'Cross-step to Side', 'Twist hips away'],
  ['pass-crazy-dog', 'pos-mount-top', 'transition', 'Land in Mount', 'Clear inside hook cleanly'],

  ['pass-split-squat', 'pass-knee-cut', 'chain', 'Drop to Knee Cut', 'Shin pinned flat'],
  ['pass-split-squat', 'pos-mount-top', 'transition', 'Step over to Mount', 'Pin near thigh completely'],
  ['pass-split-squat', 'pos-side-control-top', 'transition', 'Cut to Side Control', 'Clear hips cleanly'],

  ['pass-collar-drag-pass', 'pos-side-control-top', 'transition', 'Sprint past to Side', 'Opponent pulled sideways', 'gi'],
  ['pass-collar-drag-pass', 'pos-turtle-top', 'transition', 'Chase Turtle', 'Opponent turns belly-down', 'gi'],

  ['pass-stack-escape-pass', 'pos-mount-top', 'transition', 'Settle Full Mount', 'Slide shin across belly cleanly'],

  // =========================================================================
  // 7. TOP PINS, CONTROLS & SUBMISSIONS
  // =========================================================================
  // Side Control Top
  ['pos-side-control-top', 'pos-kob-top', 'transition', 'Pop up to KOB', 'Opponent frames tightly'],
  ['pos-side-control-top', 'pass-stack-escape-pass', 'transition', 'Advance to Mount', 'Underhook & crossface secure'],
  ['pos-side-control-top', 'pos-north-south-top', 'transition', 'Circle North-South', 'Opponent inserts near knee frame'],
  ['pos-side-control-top', 'pos-kesa-top', 'transition', 'Switch to Scarf Hold', 'Isolate head & near elbow'],
  ['pos-side-control-top', 'ctl-reverse-scarf', 'transition', 'Hip Switch', 'Opponent bridges into you'],
  ['pos-side-control-top', 'ctl-kimura-trap', 'setup', 'Isolate far Kimura', 'Opponent frames with extended far arm'],
  ['pos-side-control-top', 'ctl-gift-wrap', 'setup', 'Pin wrist across neck', 'Opponent turns onto side'],
  ['pos-side-control-top', 'ctl-wrist-ride', 'setup', 'Trap far wrist', 'Opponent attempts underhook escape'],
  ['pos-side-control-top', 'sub-americana', 'transition', 'Lock Americana', 'Opponent leaves far arm bent on mat'],
  ['pos-side-control-top', 'sub-kimura', 'transition', 'Finish Kimura', 'Far arm isolated'],
  ['pos-side-control-top', 'sub-arm-triangle', 'transition', 'Arm Triangle setup', 'Far arm pushed across neck'],
  ['pos-side-control-top', 'sub-paper-cutter', 'transition', 'Paper Cutter Choke', 'Deep under-collar grip', 'gi'],
  ['pos-side-control-top', 'sub-canto-choke', 'transition', 'Canto Choke', 'Thumb-in far collar + swing leg', 'gi'],
  ['pos-side-control-top', 'sub-armbar-farside', 'transition', 'Spinning Far Armbar', 'Opponent frames aggressively'],
  ['pos-side-control-top', 'sub-darce', 'counter', 'Catch D’Arce', 'Opponent shoots underhook escape'],
  ['pos-side-control-top', 'sub-von-flue', 'counter', 'Von Flue Choke', 'Opponent holds bottom Guillotine stubbornly'],
  ['pos-side-control-top', 'sub-baseball', 'setup', 'Set Baseball Grips', 'Opponent turns in', 'gi'],
  ['pos-side-control-top', 'sub-straight-armbar', 'setup', 'Straight Armlock', 'Opponent stiff-arms hip'],

  // Reverse Scarf
  ['ctl-reverse-scarf', 'pos-mount-top', 'transition', 'Step over to Mount', 'Far underhook pins shoulder'],
  ['ctl-reverse-scarf', 'ctl-kimura-trap', 'setup', 'Catch near Kimura', 'Opponent frames ribs'],
  ['ctl-reverse-scarf', 'pos-north-south-top', 'transition', 'Circle around head', 'Maintain chest pressure'],
  ['ctl-reverse-scarf', 'ctl-saddle', 'chain', 'Backstep Saddle', 'Opponent hooks knee inside'],

  // Knee on Belly Top
  ['pos-kob-top', 'pass-stack-escape-pass', 'transition', 'Slide to Mount', 'Opponent ignores knee'],
  ['pos-kob-top', 'sub-armbar-farside', 'counter', 'Spinning Armbar', 'Opponent pushes knee with near/far arm'],
  ['pos-kob-top', 'sub-baseball', 'transition', 'Baseball Bat Choke', 'Deep lapel grip + spin North-South', 'gi'],
  ['pos-kob-top', 'sub-canto-choke', 'transition', 'Canto Choke', 'Cross-collar grip + swing leg', 'gi'],
  ['pos-kob-top', 'sub-kimura', 'counter', 'Kimura Trap', 'Opponent frames knee aggressively'],
  ['pos-kob-top', 'pos-side-control-top', 'transition', 'Drop to opposite Side', 'Windshield-wiper transition'],
  ['pos-kob-top', 'pos-back-offense', 'transition', 'Chair-sit Back Take', 'Opponent turns away from pressure'],

  // North-South Top
  ['pos-north-south-top', 'sub-north-south-choke', 'transition', 'North-South Choke', 'Wrap chin & drop ribs'],
  ['pos-north-south-top', 'ctl-kimura-trap', 'transition', 'Step over to T-Kimura', 'Opponent frames hip with bent arm'],
  ['pos-north-south-top', 'sub-kimura', 'transition', 'North-South Kimura', 'Isolate shoulder cleanly'],
  ['pos-north-south-top', 'sub-armbar-farside', 'chain', 'North-South Armbar', 'Opponent defends Kimura grip'],
  ['pos-north-south-top', 'sub-paper-cutter', 'transition', 'Paper Cutter Choke', 'Collar grip established', 'gi'],
  ['pos-north-south-top', 'pos-side-control-top', 'transition', 'Circle back to Side', 'Opponent shrimps hips'],

  // Scarf Hold Top
  ['pos-kesa-top', 'sub-americana', 'transition', 'Leg-assisted Americana', 'Pin near arm with shin'],
  ['pos-kesa-top', 'sub-straight-armbar', 'chain', 'Leg Straight Armbar', 'Opponent straightens trapped arm'],
  ['pos-kesa-top', 'sub-arm-triangle', 'transition', 'Head-and-Arm Choke', 'Switch hips forward'],
  ['pos-kesa-top', 'pos-side-control-top', 'transition', 'Switch to Side Control', 'Opponent walks hips close to bridge'],

  // Mount Top Hub
  ['pos-mount-top', 'ctl-smount', 'transition', 'Climb to S-Mount', 'Walk knees high into armpits'],
  ['pos-mount-top', 'ctl-tech-mount', 'transition', 'Follow to Technical Mount', 'Opponent turns onto side'],
  ['pos-mount-top', 'ctl-gift-wrap', 'setup', 'Lock Gift Wrap', 'Opponent frames across chest'],
  ['pos-mount-top', 'sub-arm-triangle', 'transition', 'Isolate Arm Triangle', 'Walk one elbow above head'],
  ['pos-mount-top', 'sub-cross-collar', 'transition', 'Cross Collar Choke', 'Deep lapel grip', 'gi'],
  ['pos-mount-top', 'sub-ezekiel', 'transition', 'Ezekiel Choke', 'Opponent keeps elbows glued tight'],
  ['pos-mount-top', 'sub-americana', 'transition', 'Mounted Americana', 'Opponent frames chest/hips'],
  ['pos-mount-top', 'sub-mounted-triangle', 'transition', 'Mounted Triangle', 'One arm trapped across torso'],
  ['pos-mount-top', 'sub-mothers-milk', 'transition', 'Smother Choke', 'High mount + double head wrap', 'nogi'],
  ['pos-mount-top', 'sub-guillotine', 'setup', 'Mounted Guillotine', 'Opponent bridges chin exposed'],
  ['pos-mount-top', 'sub-wrist-lock', 'setup', 'Mounted Wrist Lock', 'Opponent palms chest/collar'],

  // S-Mount, Technical Mount, Gift Wrap, Wrist Ride
  ['ctl-smount', 'sub-armbar-mount', 'transition', 'S-Mount Armbar', 'Swing leg over face'],
  ['ctl-smount', 'sub-mounted-triangle', 'chain', 'Switch to Triangle', 'Opponent tucks top elbow inside'],
  ['ctl-smount', 'sub-ezekiel', 'chain', 'High Ezekiel', 'Opponent locks hands defending Armbar'],
  ['ctl-smount', 'ctl-tech-mount', 'transition', 'Follow turn', 'Opponent turns onto shoulder'],

  ['ctl-tech-mount', 'pos-back-offense', 'transition', 'Chair-Sit Back Take', 'Seatbelt locked + pull to hip'],
  ['ctl-tech-mount', 'sub-bow-arrow', 'transition', 'Bow and Arrow Choke', 'Deep cross-collar + pant grip', 'gi'],
  ['ctl-tech-mount', 'sub-armbar-mount', 'transition', 'Top Armbar', 'Opponent posts top arm defensively'],
  ['ctl-tech-mount', 'sub-rnc', 'transition', 'Rear Naked Choke', 'Neck exposed mid-transition'],

  ['ctl-gift-wrap', 'ctl-tech-mount', 'transition', 'Roll opponent to side', 'Maintain wrist across throat'],
  ['ctl-gift-wrap', 'pos-back-offense', 'transition', 'Direct Back Take', 'Slide bottom knee behind ribs'],
  ['ctl-gift-wrap', 'sub-arm-triangle', 'chain', 'Drop to Arm Triangle', 'Opponent bridges flat back'],

  ['ctl-wrist-ride', 'pos-mount-top', 'transition', 'Float to Mount', 'Far arm pinned behind hip'],
  ['ctl-wrist-ride', 'ctl-gift-wrap', 'chain', 'Feed into Gift Wrap', 'Opponent turns onto side'],
  ['ctl-wrist-ride', 'pos-back-offense', 'transition', 'Climb to Back', 'Opponent turtles to escape pin'],

  // Back Control Offense Hub
  ['pos-back-offense', 'sub-rnc', 'transition', 'Rear Naked Choke', 'Hand-fight & clear chin'],
  ['pos-back-offense', 'sub-bow-arrow', 'transition', 'Bow and Arrow Choke', 'Deep Gi cross-collar grip', 'gi'],
  ['pos-back-offense', 'sub-armbar-back', 'chain', 'Back Armbar', 'Opponent defends choking hand on weak side'],
  ['pos-back-offense', 'sub-reverse-triangle', 'chain', 'Back Triangle', 'Trap choking-side arm with leg'],
  ['pos-back-offense', 'ctl-crucifix', 'transition', 'Trap arm in Crucifix', 'Opponent turns shoulders to mat'],
  ['pos-back-offense', 'ctl-truck', 'transition', 'Drop to The Truck', 'Opponent peels top hook & turns'],
  ['pos-back-offense', 'sub-ezekiel', 'setup', 'Rear Ezekiel', 'Opponent tucks chin tightly'],
  ['pos-back-offense', 'pos-mount-top', 'counter', 'Follow to Mount', 'Opponent pins shoulders flat & escapes hook'],

  // Turtle Top & Front Headlock Hubs
  ['pos-turtle-top', 'pos-back-offense', 'transition', 'Seatbelt & Hooks', 'Break hip down via spiral ride'],
  ['pos-turtle-top', 'ctl-front-headlock', 'transition', 'Circle to Head', 'Opponent keeps elbows glued to knees'],
  ['pos-turtle-top', 'ctl-crucifix', 'transition', 'Hook arm to Crucifix', 'Opponent reaches out to post'],
  ['pos-turtle-top', 'ctl-truck', 'transition', 'Rolling Truck entry', 'Thread far hook behind knee'],
  ['pos-turtle-top', 'sub-clock-choke', 'transition', 'Clock Choke', 'Feed deep far collar in Gi', 'gi'],
  ['pos-turtle-top', 'ctl-wrist-ride', 'setup', 'Power Half / Wrist Ride', 'Collapse opponent flat'],
  ['pos-turtle-top', 'sub-reverse-triangle', 'setup', 'Inverted Back Triangle', 'Opponent stays tight on elbows'],

  ['ctl-front-headlock', 'sub-guillotine', 'transition', 'Guillotine Choke', 'Chinstrap locked cleanly'],
  ['ctl-front-headlock', 'sub-darce', 'transition', 'D’Arce Choke', 'Opponent drives head into armpit'],
  ['ctl-front-headlock', 'sub-anaconda', 'transition', 'Anaconda Gator Roll', 'Opponent drops elbow inside'],
  ['ctl-front-headlock', 'sub-peruvian', 'transition', 'Peruvian Necktie', 'Opponent turtles tight blocking go-behind'],
  ['ctl-front-headlock', 'sub-japanese-necktie', 'chain', 'Japanese Necktie', 'Shallow D’Arce grip + leg trap'],
  ['ctl-front-headlock', 'pos-back-offense', 'transition', 'Go-Behind to Back', 'Snap head & circle past elbow'],
  ['ctl-front-headlock', 'pos-turtle-top', 'transition', 'Spin behind hips', 'Opponent keeps chin deeply tucked'],

  // Kimura Trap, Crucifix, Truck Hubs
  ['ctl-kimura-trap', 'sub-kimura', 'transition', 'Finish Kimura', 'Break hand-clasp & rotate'],
  ['ctl-kimura-trap', 'pos-back-offense', 'transition', 'Chair-Sit Back Take', 'Opponent rolls away defensively'],
  ['ctl-kimura-trap', 'sub-armbar-mount', 'chain', 'T-Kimura Armbar', 'Opponent locks hands tight at belt'],
  ['ctl-kimura-trap', 'sub-tarikoplata', 'chain', 'Switch to Tarikoplata', 'Opponent hides hand tightly inside thigh'],
  ['ctl-kimura-trap', 'sub-wrist-lock', 'chain', 'Opportunistic Wrist Lock', 'Opponent anchors hand to shorts'],
  ['ctl-kimura-trap', 'sub-reverse-triangle', 'chain', 'Trap head in Reverse Triangle', 'Opponent turtles from Kimura'],

  ['ctl-crucifix', 'sub-rnc', 'transition', 'One-Arm RNC', 'Free neck with bottom arm trapped'],
  ['ctl-crucifix', 'sub-bow-arrow', 'transition', 'Crucifix Collar Choke', 'Feed lapel across neck', 'gi'],
  ['ctl-crucifix', 'sub-kimura', 'chain', 'Leg-Trapped Kimura', 'Attack trapped arm directly'],
  ['ctl-crucifix', 'sub-bicep-slicer', 'chain', 'Crucifix Bicep Slicer', 'Opponent bends trapped arm tightly'],
  ['ctl-crucifix', 'pos-back-offense', 'transition', 'Release into Back Control', 'Opponent slips trapped elbow'],

  ['ctl-truck', 'pos-back-offense', 'transition', 'Roll to Back Control', 'Opponent protects legs & turns'],
  ['ctl-truck', 'sub-calf-slicer', 'transition', 'Truck Calf Slicer', 'Pull far ankle toward hip'],
  ['ctl-truck', 'sub-banana-split', 'transition', 'Banana Split', 'Hug far knee & extend Lockdown'],
  ['ctl-truck', 'sub-twister', 'transition', 'Twister Spine Lock', 'Trap far arm behind head', 'nogi'],

  // =========================================================================
  // 8. LEG LOCK ENTANGLEMENT ECOSYSTEM
  // =========================================================================
  ['ctl-saddle', 'sub-inside-heel-hook', 'transition', 'Inside Heel Hook', 'Expose heel & control secondary leg', 'nogi'],
  ['ctl-saddle', 'sub-kneebar', 'chain', 'Switch to Kneebar', 'Opponent hides heel & extends leg'],
  ['ctl-saddle', 'sub-toe-hold', 'chain', 'Cross-Leg Toe Hold', 'Secondary foot crosses in front'],
  ['ctl-saddle', 'sub-straight-ankle', 'transition', 'Cross-Ankle Lock', 'Gi-legal finish from Saddle'],
  ['ctl-saddle', 'ctl-crab-ride', 'chain', 'Pivot to Crab Ride', 'Opponent rolls away freeing heel'],
  ['ctl-saddle', 'grd-5050', 'counter', 'Transition to 50/50', 'Opponent clears inside triangle'],
  ['ctl-saddle', 'esc-heel-slip', 'counter', 'Opponent defends knee line', 'Boot & slip knee free'],

  ['ctl-outside-ashi', 'sub-straight-ankle', 'transition', 'Belly-Down Ankle Lock', 'High-leverage Achilles finish'],
  ['ctl-outside-ashi', 'sub-outside-heel-hook', 'transition', 'Outside Heel Hook', 'Hip turned outward', 'nogi'],
  ['ctl-outside-ashi', 'sub-toe-hold', 'chain', 'Toe Hold', 'Opponent bends knee to hide heel'],
  ['ctl-outside-ashi', 'sub-aoki-lock', 'chain', 'Aoki Lock', 'Heel pops outside forearm', 'nogi'],
  ['ctl-outside-ashi', 'ctl-saddle', 'transition', 'Switch inside to Saddle', 'Opponent boots and turns knee inward'],
  ['ctl-outside-ashi', 'grd-5050', 'chain', 'Triangle into 50/50', 'Opponent drives weight forward'],

  ['ctl-backside-5050', 'sub-inside-heel-hook', 'transition', 'Direct Inside Heel Hook', 'Immediate heel exposure', 'nogi'],
  ['ctl-backside-5050', 'ctl-saddle', 'chain', 'Follow roll to Saddle', 'Opponent spins to hide heel', 'nogi'],
  ['ctl-backside-5050', 'ctl-crab-ride', 'chain', 'Climb to Crab Ride', 'Opponent clears knee line & sits', 'nogi'],
  ['ctl-backside-5050', 'grd-5050', 'counter', 'Settle in 50/50', 'Opponent squares hips into you', 'nogi'],

  ['grd-5050', 'sub-inside-heel-hook', 'transition', 'Inside Heel Hook', 'Expose heel cleanly', 'nogi'],
  ['grd-5050', 'sub-outside-heel-hook', 'chain', 'Outside Heel Hook', 'Switch grip on hidden heel', 'nogi'],
  ['grd-5050', 'sub-straight-ankle', 'transition', '50/50 Ankle Lock', 'Gi-legal finish'],
  ['grd-5050', 'sub-toe-hold', 'chain', '50/50 Toe Hold', 'Opponent leaves far foot loose'],
  ['grd-5050', 'pos-open-guard-top', 'transition', 'Stand & Come Up on Top', 'Win sweep points battle'],
  ['grd-5050', 'ctl-saddle', 'transition', 'Clear leg to Saddle', 'Escape symmetry into dominant control'],

  // =========================================================================
  // 9. SUBMISSION CHAINS & DEFENSIVE COUNTERS
  // =========================================================================
  ['sub-triangle', 'sub-armbar-guard', 'chain', 'Switch to Armbar', 'Opponent hides head & postures'],
  ['sub-triangle', 'sub-omoplata', 'chain', 'Cut to Omoplata', 'Opponent drives shoulder through'],
  ['sub-triangle', 'sub-baratoplata', 'chain', 'Thread Baratoplata', 'Opponent tucks trapped elbow'],
  ['sub-triangle', 'sub-wrist-lock', 'chain', 'Wrist Lock trapped arm', 'Opponent palms chest tightly'],
  ['sub-triangle', 'esc-triangle-stack', 'counter', 'Opponent Stacks', 'Early posture & stack defense'],

  ['sub-armbar-guard', 'sub-triangle', 'chain', 'Switch to Triangle', 'Opponent rips elbow out cleanly'],
  ['sub-armbar-guard', 'sub-omoplata', 'chain', 'Transition to Omoplata', 'Opponent stacks heavily forward'],
  ['sub-armbar-guard', 'sub-baratoplata', 'chain', 'Baratoplata', 'Opponent locks hands tightly'],
  ['sub-armbar-guard', 'sub-bicep-slicer', 'chain', 'Armbar Bicep Slicer', 'Opponent refuses to release RNC grip'],
  ['sub-armbar-guard', 'esc-hitchhiker', 'counter', 'Opponent Hitchhikers', 'Thumb-down rotational escape'],

  ['sub-armbar-mount', 'sub-mounted-triangle', 'chain', 'Mounted Triangle', 'Opponent turns in freeing elbow'],
  ['sub-armbar-mount', 'sub-kimura', 'chain', 'Kimura Grip Break', 'Opponent locks hands tight'],
  ['sub-armbar-mount', 'sub-wrist-lock', 'chain', 'Wrist Lock Finish', 'Opponent holds lapel defending'],
  ['sub-armbar-mount', 'esc-hitchhiker', 'counter', 'Opponent Hitchhikers', 'Late rotational defense'],

  ['sub-omoplata', 'pos-side-control-top', 'transition', 'Omoplata Sweep', 'Opponent forward-rolls to escape'],
  ['sub-omoplata', 'sub-triangle', 'chain', 'Switch to Triangle', 'Opponent postures up violently'],
  ['sub-omoplata', 'sub-wrist-lock', 'chain', 'Omoplata Wrist Lock', 'Opponent hides hand inside thigh'],
  ['sub-omoplata', 'sub-baratoplata', 'chain', 'Invert to Baratoplata', 'Opponent steps over legs'],

  ['sub-kimura', 'sub-armbar-guard', 'chain', 'Switch to Armbar', 'Opponent straightens arm forcefully'],
  ['sub-kimura', 'sub-tarikoplata', 'chain', 'Lock Tarikoplata', 'Opponent locks hands to belt'],
  ['sub-kimura', 'esc-kimura-defense', 'counter', 'Opponent anchors hand', 'Grip-break & counter roll'],

  ['sub-guillotine', 'sub-darce', 'chain', 'Switch to D’Arce', 'Opponent hops toward safe side'],
  ['sub-guillotine', 'sub-anaconda', 'chain', 'Roll to Anaconda', 'Opponent drops head under chest'],
  ['sub-guillotine', 'pos-mount-top', 'transition', 'Sweep to Mounted Guillotine', 'Use butterfly hook elevation'],
  ['sub-guillotine', 'esc-guillotine-counter', 'counter', 'Opponent hops safe side', 'Cross-side defense'],

  ['sub-darce', 'sub-anaconda', 'chain', 'Switch to Anaconda', 'Opponent clears near elbow'],
  ['sub-darce', 'sub-japanese-necktie', 'chain', 'Drop to Japanese Necktie', 'Cannot lock deep bicep grip'],
  ['sub-darce', 'pos-mount-top', 'transition', 'Climb to Mount', 'Opponent rolls onto back'],

  ['sub-anaconda', 'sub-darce', 'chain', 'Switch to D’Arce', 'Opponent opens elbow mid-roll'],
  ['sub-anaconda', 'pos-back-offense', 'transition', 'Follow to Back', 'Opponent turtles out of choke'],

  ['sub-americana', 'sub-straight-armbar', 'chain', 'Straight Armbar', 'Opponent straightens elbow to escape'],
  ['sub-americana', 'sub-kimura', 'chain', 'Switch to Kimura', 'Opponent rotates thumb downward'],

  ['sub-straight-ankle', 'esc-heel-slip', 'counter', 'Opponent puts on boot', 'Flex ankle & clear knee line'],
  ['sub-inside-heel-hook', 'esc-running-heel', 'counter', 'Opponent rolls with torque', 'Rotational knee-line escape', 'nogi'],
  ['sub-outside-heel-hook', 'esc-running-heel', 'counter', 'Opponent rolls free', 'Clear knee line', 'nogi'],

  // =========================================================================
  // 10. BOTTOM PIN ESCAPES & RECOVERIES (CLOSING THE FULL DIRECTED GRAPH!)
  // =========================================================================
  // Mounted (Bottom)
  ['pos-mount-bottom', 'esc-upa', 'escape', 'Trap & Roll (Upa)', 'Opponent leans forward or grabs collar'],
  ['pos-mount-bottom', 'esc-elbow-knee-mount', 'escape', 'Elbow-Knee Escape', 'Turn to hip & wedge bottom knee'],
  ['pos-mount-bottom', 'esc-kipping-mount', 'escape', 'Kipping Escape', 'Frame hips & kip into SLX'],

  ['esc-upa', 'pos-closed-guard-top', 'transition', 'Roll into Top Closed Guard', 'Immediately build posture'],
  ['esc-upa', 'pos-open-guard-top', 'transition', 'Roll into Open Passing', 'Opponent opens legs on landing'],

  ['esc-elbow-knee-mount', 'grd-half', 'escape', 'Recover Half Guard', 'Clamp top ankle over shin'],
  ['esc-elbow-knee-mount', 'grd-knee-shield', 'escape', 'Insert Knee Shield', 'Create chest frame immediately'],
  ['esc-elbow-knee-mount', 'grd-closed', 'escape', 'Full Guard Recovery', 'Shrimp both hips clear'],

  ['esc-kipping-mount', 'grd-slx', 'escape', 'Enter Single Leg X', 'Elevate hips directly underneath'],
  ['esc-kipping-mount', 'grd-half-butterfly', 'escape', 'Insert Half-Butterfly', 'Catch inside hook on elevation'],

  // Side Control (Bottom)
  ['pos-side-control-bottom', 'esc-side-shrimp', 'escape', 'Frame & Shrimp', 'Insert neck & hip frames'],
  ['pos-side-control-bottom', 'esc-underhook-side', 'escape', 'Dig Far Underhook', 'Opponent leaves far elbow high'],
  ['pos-side-control-bottom', 'esc-ghost', 'escape', 'Ghost Escape', 'Heavy crossface with loose hip'],
  ['pos-side-control-bottom', 'esc-running-man', 'escape', 'Running Man to Turtle', 'Crushing chest-to-chest pressure'],
  ['pos-side-control-bottom', 'sub-buggy', 'counter', 'Buggy Choke', 'Opponent drops low without crossface'],

  ['esc-side-shrimp', 'grd-knee-shield', 'escape', 'Insert Knee Shield', 'Bottom shin clears hip'],
  ['esc-side-shrimp', 'grd-closed', 'escape', 'Recover Closed Guard', 'Full hip escape'],
  ['esc-side-shrimp', 'grd-supine-retention', 'escape', 'Square up Open Guard', 'Create space with frames'],

  ['esc-underhook-side', 'grd-coyote', 'transition', 'Build up to Dogfight', 'Deep underhook secured'],
  ['esc-underhook-side', 'swp-wrestle-up', 'transition', 'Come up Single Leg', 'Opponent backs hips away'],

  ['esc-ghost', 'ctl-front-headlock', 'transition', 'Pop out Front Headlock', 'Head clears far armpit'],
  ['esc-ghost', 'sub-darce', 'chain', 'Snap D’Arce Choke', 'Opponent chases shoulder'],
  ['esc-ghost', 'grd-open-seated', 'escape', 'Reset Seated Guard', 'Create distance cleanly'],

  ['esc-running-man', 'pos-turtle-bottom', 'escape', 'Enter Defensive Turtle', 'Elbows glued tightly to knees'],

  // Knee on Belly (Bottom)
  ['pos-kob-bottom', 'esc-kob-shrimp', 'escape', 'Shrimp & Clear Knee', 'Protect top elbow & frame knee'],
  ['esc-kob-shrimp', 'grd-half', 'escape', 'Catch Half Guard', 'Clamp shin on shrimp'],
  ['esc-kob-shrimp', 'grd-slx', 'escape', 'Scoop into SLX', 'Elevate posted leg'],
  ['esc-kob-shrimp', 'grd-supine-retention', 'escape', 'Recover Open Guard', 'Square hips cleanly'],

  // North-South (Bottom)
  ['pos-north-south-bottom', 'esc-ns-pendulum', 'escape', 'Pendulum Recovery', 'Keep elbows tight & swing legs'],
  ['esc-ns-pendulum', 'grd-supine-retention', 'escape', 'Insert Open Guard', 'Thread shin across chest'],
  ['esc-ns-pendulum', 'pos-turtle-bottom', 'escape', 'Roll to Turtle', 'Protect neck on turn'],

  // Scarf Hold (Bottom)
  ['pos-kesa-bottom', 'esc-kesa-bridge', 'escape', 'Bridge-Roll Reversal', 'Walk hips tight & bridge over'],
  ['pos-kesa-bottom', 'esc-kesa-backdoor', 'escape', 'Back-Door Slip', 'Drop trapped elbow to mat'],

  ['esc-kesa-bridge', 'pos-side-control-top', 'transition', 'Land Side Control Top', 'Complete bridge reversal'],
  ['esc-kesa-bridge', 'pos-mount-top', 'transition', 'Roll straight to Mount', 'Momentum carries over'],

  ['esc-kesa-backdoor', 'pos-back-offense', 'transition', 'Take Back Control', 'Slip behind headlock'],
  ['esc-kesa-backdoor', 'pos-turtle-top', 'transition', 'Chase Turtle Top', 'Opponent turns belly-down'],

  // Turtle (Bottom)
  ['pos-turtle-bottom', 'esc-granby', 'escape', 'Granby Roll', 'Opponent floats without seatbelt'],
  ['pos-turtle-bottom', 'esc-sit-out', 'escape', 'Sit-Out / Switch', 'Control wrist & shoot hips'],
  ['pos-turtle-bottom', 'grd-half', 'escape', 'Pull Half Guard', 'Thread near leg inside'],

  ['esc-granby', 'grd-supine-retention', 'escape', 'Recover Open Guard', 'Square hips across shoulders'],
  ['esc-granby', 'grd-half', 'escape', 'Catch Half Guard', 'Clamp trailing leg'],
  ['esc-granby', 'grd-inverted', 'chain', 'Pause in Inverted Guard', 'Opponent steps around legs'],

  ['esc-sit-out', 'ctl-front-headlock', 'transition', 'Turn into Front Headlock', 'Square shoulders into chest'],
  ['esc-sit-out', 'pos-side-control-top', 'transition', 'Switch straight to Top', 'Clear opponent hip cleanly'],
  ['esc-sit-out', 'pos-standing', 'escape', 'Stand back up', 'Disengage cleanly'],

  // Back Taken (Defense)
  ['pos-back-defense', 'esc-back-shoulders', 'escape', 'Shoulders to Mat', '2-on-1 choking wrist + clear hook'],
  ['esc-back-shoulders', 'pos-half-guard-top', 'escape', 'Turn into Top Half', 'Peel bottom hook & turn chest down'],
  ['esc-back-shoulders', 'pos-open-guard-top', 'escape', 'Escape to Top Passing', 'Clear both hooks cleanly'],
  ['esc-back-shoulders', 'grd-closed', 'escape', 'Settle Closed Guard', 'Opponent follows into guard'],

  // Guard Retention & Submission Defense Recoveries
  ['esc-guard-retention', 'grd-supine-retention', 'escape', 'Reset 4-Point Guard', 'High-leg pummel squares hips'],
  ['esc-guard-retention', 'grd-kguard', 'chain', 'Counter into K-Guard', 'Thread leg behind passer knee'],
  ['esc-guard-retention', 'grd-dlr', 'chain', 'Catch DLR hook', 'Re-establish outside hook'],

  ['esc-heel-slip', 'pass-leg-drag', 'counter', 'Counter Leg Drag', 'Drive knee free & shelf leg'],
  ['esc-heel-slip', 'ctl-headquarters', 'escape', 'Stand into HQ', 'Clear knee line cleanly'],
  ['esc-heel-slip', 'pos-open-guard-top', 'escape', 'Disengage to Passing', 'Strip hip foot & stand'],

  ['esc-running-heel', 'pos-open-guard-top', 'escape', 'Spin free to Passing', 'Clear knee line safely', 'nogi'],
  ['esc-running-heel', 'pos-standing', 'escape', 'Disengage Standing', 'Kick free of hips', 'nogi'],

  ['esc-hitchhiker', 'pos-side-control-top', 'transition', 'Walk into Side Control', 'Clear elbow past hips'],
  ['esc-hitchhiker', 'pos-open-guard-top', 'escape', 'Settle Top Passing', 'Opponent recovers guard'],

  ['esc-triangle-stack', 'pass-double-under', 'counter', 'Stack Pass directly', 'Pop ankles open with posture'],
  ['esc-triangle-stack', 'pos-open-guard-top', 'escape', 'Step back to Passing', 'Clear head cleanly'],

  ['esc-kimura-defense', 'pos-side-control-top', 'counter', 'Counter to Side Control', 'Opponent over-commits roll'],
  ['esc-kimura-defense', 'sub-armbar-guard', 'counter', 'Counter Armbar', 'Step over head on Kimura'],

  ['esc-guillotine-counter', 'pos-side-control-top', 'escape', 'Settle Safe-Side Control', 'Hop past legs & drive shoulder'],
  ['esc-guillotine-counter', 'sub-von-flue', 'counter', 'Lock Von Flue Choke', 'Opponent refuses to release head'],
];
