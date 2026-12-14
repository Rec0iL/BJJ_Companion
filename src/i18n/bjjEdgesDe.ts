export type EdgeDeTuple = [source: string, target: string, label: string, condition?: string];

export const SEED_EDGE_DE: EdgeDeTuple[] = [
  // =========================================================================
  // 1. STANDING & TAKEDOWNS
  // =========================================================================
  ['pos-standing', 'ctl-clinch', 'Griffkampf aufnehmen', 'Innengriffe an Nacken/Handgelenk oder Revers sichern'],
  ['pos-standing', 'td-double-leg', 'Level-Change-Shot', 'Gegner steht aufrecht mit offener Hüfte'],
  ['pos-standing', 'td-single-leg', 'Shot aufs vordere Bein', 'Gegner belastet den vorderen Fuß stark'],
  ['pos-standing', 'td-ankle-pick', 'Tiefer Ankle Pick', 'Gegner verlagert Gewicht nach vorn'],
  ['pos-standing', 'td-arm-drag', '2-gegen-1 Arm Drag', 'Gegner greift mit der vorderen Hand heraus'],
  ['pos-standing', 'td-foot-sweep', 'Timing-Fußfeger', 'Gegner macht einen Schritt oder kreuzt die Füße'],
  ['pos-standing', 'td-collar-drag', 'Cross-Collar-Zug', 'Tiefer Reversgriff sitzt'],
  ['pos-standing', 'td-guard-pull', 'Guard pullen', 'Unterlage gezielt mit Griffen wählen'],
  ['pos-standing', 'td-imanari-roll', 'Imanari-Rolle', 'Gegner steht schwer auf dem vorderen Bein'],
  ['pos-standing', 'td-sprawl', 'Shot abwehren', 'Gegner schießt Double oder Single Leg'],

  ['ctl-clinch', 'td-snapdown', 'Kopf herunterreißen', 'Gegner lehnt sich nach vorn in den Collar Tie'],
  ['ctl-clinch', 'td-duck-under', 'Unter dem Ellbogen abtauchen', 'Gegner drückt schwer mit dem Collar Tie'],
  ['ctl-clinch', 'td-russian-tie', 'Collar Tie lösen', 'Gegner greift deinen Nacken'],
  ['ctl-clinch', 'td-body-lock-td', 'Distanz schließen', 'Doppelte Underhooks oder Clinch gewonnen'],
  ['ctl-clinch', 'td-osoto-gari', 'Außensichel', 'Gegner verlagert Gewicht auf die hintere Ferse'],
  ['ctl-clinch', 'td-uchi-mata', 'Innenschenkelwurf', 'Starker Overhook oder hoher Kragengriff'],
  ['ctl-clinch', 'td-seoi-nage', 'Eindrehwurf', 'Gegner drückt aufrecht zurück'],
  ['ctl-clinch', 'td-sumi-gaeshi', 'Opferwurf', 'Gegner drückt aggressiv nach vorn'],
  ['ctl-clinch', 'td-ankle-pick', 'Snap zum Ankle Pick', 'Gegner tritt nach dem Snapdown vor'],
  ['ctl-clinch', 'td-arm-drag', 'Lösen & Arm Drag', 'Gegner hält dich mit steifem Arm an der Schulter'],
  ['ctl-clinch', 'sub-guillotine', 'Stehende Guillotine', 'Gegner schießt mit tiefem Kopf'],

  // Takedown finishes & chains
  ['td-double-leg', 'pos-side-control-top', 'Winkel zum Pass nehmen', 'Sauber an den Beinen vorbei zu Boden bringen'],
  ['td-double-leg', 'pos-half-guard-top', 'In Half Guard landen', 'Gegner hakt beim Landen ein Bein ein'],
  ['td-double-leg', 'pos-open-guard-top', 'In Offener Guard landen', 'Gegner bringt Knie als Frames zur Matte'],
  ['td-double-leg', 'td-single-leg', 'Wechsel zum Single Leg', 'Gegner sprawlt ein Bein zurück'],
  ['td-double-leg', 'ctl-front-headlock', 'Abgesprawlt', 'Shot gestoppt; Kampf um das Kinn'],

  ['td-single-leg', 'pos-open-guard-top', 'Run the Pipe', 'Gegner fällt in den Sitz'],
  ['td-single-leg', 'ctl-headquarters', 'Bein ins HQ ablegen', 'Beim Takedown zwischen die Beine steigen'],
  ['td-single-leg', 'pass-leg-drag', 'Direkter Leg Drag', 'Fuß beim Finish über die Hüfte führen'],
  ['td-single-leg', 'td-double-leg', 'Wechsel zum Double Leg', 'Gegner dreht Hüfte mit Whizzer parallel'],
  ['td-single-leg', 'td-foot-sweep', 'Inside-Trip-Finish', 'Gegner hüpft auf dem fernen Fuß'],
  ['td-single-leg', 'td-uchi-mata', 'Whizzer kontern', 'Gegner setzt schweren Whizzer'],

  ['td-ankle-pick', 'pos-open-guard-top', 'Ins Passing nachsetzen', 'Gegner fällt rückwärts'],
  ['td-ankle-pick', 'pass-toreando', 'Direkter Toreando', 'Knöchelgriff in den Pass mitnehmen'],
  ['td-ankle-pick', 'pos-kob-top', 'Direkt zu KOB folgen', 'Gegner landet flach auf dem Rücken'],

  ['td-arm-drag', 'ctl-rear-body-lock', 'Hinter die Hüfte steigen', 'Ellbogen sauber vorbeiziehen'],
  ['td-arm-drag', 'td-single-leg', 'Abtauchen zum Single Leg', 'Gegner dreht sich wieder zu dir'],
  ['td-arm-drag', 'td-foot-sweep', 'Inside Trip', 'Gegner dreht Hüfte defensiv parallel'],

  ['td-snapdown', 'ctl-front-headlock', 'Schultern decken', 'Gegner fällt auf Hände und Knie'],
  ['td-snapdown', 'pos-turtle-top', 'Snap in die Turtle', 'Gegner igelt sich ein'],
  ['td-snapdown', 'td-ankle-pick', 'Snap-to-Pick', 'Gegner macht weiten Ausfallschritt'],

  ['td-foot-sweep', 'pos-side-control-top', 'Saubere Landung', 'Gegner schlägt flach auf'],
  ['td-foot-sweep', 'ctl-headquarters', 'Über das Schienbein steigen', 'Gegner landet in Offener Guard'],
  ['td-foot-sweep', 'pos-kob-top', 'Sofort fixieren', 'Fallender Hüfte nachsetzen'],

  ['td-osoto-gari', 'pos-side-control-top', 'Direkt durchdrücken', 'Saubere Hüftlandung'],
  ['td-osoto-gari', 'pos-kesa-top', 'In Kesa Gatame setzen', 'Kopf-Arm-Kontrolle halten'],
  ['td-osoto-gari', 'pos-mount-top', 'Direkt in die Mount', 'Wurf mit hoher Amplitude'],

  ['td-uchi-mata', 'pos-side-control-top', 'In Side Control folgen', 'Saubere Wurflandung'],
  ['td-uchi-mata', 'pos-kesa-top', 'Kopf-Arm-Pin halten', 'Oberkörper-Umklammerung beibehalten'],
  ['td-uchi-mata', 'td-ankle-pick', 'Zum Knöchel abtauchen', 'Gegner hüpft auf dem Standbein zurück'],

  ['td-seoi-nage', 'pos-side-control-top', 'Side Control sichern', 'Ärmelkontrolle halten'],
  ['td-seoi-nage', 'pos-kesa-top', 'In Kesa pinnen', 'Enge Schulterkontrolle am Boden'],
  ['td-seoi-nage', 'pos-turtle-top', 'Gegner rollt auf den Bauch', 'Hinter die Hüfte nachsetzen'],

  ['td-body-lock-td', 'pos-half-guard-top', 'Brust-an-Brust landen', 'Engen Hüftgriff beibehalten'],
  ['td-body-lock-td', 'ctl-body-lock', 'Body Lock am Boden', 'Gegner setzt sich in Butterfly Guard'],
  ['td-body-lock-td', 'pos-side-control-top', 'An Beinen vorbei fegen', 'Sauberer Innen- oder Außentrip'],

  ['td-duck-under', 'ctl-rear-body-lock', 'Hüfte von hinten schließen', 'Kopf schlüpft sauber unter der Achsel durch'],
  ['td-duck-under', 'td-single-leg', 'Zum Bein abtauchen', 'Gegner kreist Hüfte weg'],

  ['td-russian-tie', 'td-single-leg', 'Ferner Single Leg', 'Gegner zieht Ellbogen zurück'],
  ['td-russian-tie', 'ctl-rear-body-lock', 'In den Rücken kreisen', 'Gegner richtet Hüfte parallel aus'],
  ['td-russian-tie', 'td-sumi-gaeshi', 'Abtauchen zum Sumi Gaeshi', 'Gegner drückt stark nach vorn'],
  ['td-russian-tie', 'td-foot-sweep', 'Inside Trip', 'Gegner tritt mit dem nahen Fuß vor'],

  ['td-collar-drag', 'pos-turtle-top', 'Gegner fällt auf Knie', 'Hinter der Hüfte hochkommen'],
  ['td-collar-drag', 'td-single-leg', 'Nahes Bein verfolgen', 'Gegner stützt Hände breit ab'],
  ['td-collar-drag', 'pos-back-offense', 'Direkt auf den Rücken', 'Gegner fällt bäuchlings'],

  ['td-sumi-gaeshi', 'pos-mount-top', 'Direkt in die Mount rollen', 'Sauberer Überkopf-Wurf'],
  ['td-sumi-gaeshi', 'grd-butterfly', 'Gegner stützt breit ab', 'Innenhooks unten beibehalten'],
  ['td-sumi-gaeshi', 'grd-slx', 'Unten in SLX einsteigen', 'Gegner stellt fernen Fuß ab'],
  ['td-sumi-gaeshi', 'ctl-saddle', 'Direkter Saddle-Einstieg', 'Gegner steigt über den Hook'],

  ['td-guard-pull', 'grd-closed', 'Knöchel schließen', 'Direkt um die Hüfte pullen'],
  ['td-guard-pull', 'grd-open-seated', 'Aufrecht sitzen', 'Distanz halten & Handkampf führen'],
  ['td-guard-pull', 'grd-collar-sleeve', 'Fuß an Bizeps/Hüfte', 'Zuerst Kragen & Ärmel greifen'],
  ['td-guard-pull', 'grd-dlr', 'Äußeres Bein einhaken', 'Auf das vordere Standbein pullen'],
  ['td-guard-pull', 'grd-shin-to-shin', 'Schienbein verbinden', 'Direkt ans vordere Schienbein setzen'],
  ['td-guard-pull', 'grd-butterfly', 'Doppelte Hooks einsetzen', 'Gegner geht auf die Knie'],

  ['td-imanari-roll', 'ctl-saddle', 'Inside Sankaku schließen', 'Tief hinter das Knie einfädeln'],
  ['td-imanari-roll', 'ctl-outside-ashi', 'Outside Ashi fangen', 'Gegner macht leichten Backstep'],
  ['td-imanari-roll', 'grd-5050', 'Scramble in 50/50', 'Gegner verriegelt Beine defensiv'],

  ['ctl-rear-body-lock', 'td-mat-return', 'Zur Matte ziehen', 'Hüfte absenken und seitlich fegen'],
  ['ctl-rear-body-lock', 'pos-back-offense', 'Auf den Rücken klettern', 'Runterziehen und Hooks einsetzen'],
  ['td-mat-return', 'pos-turtle-top', 'Gegner landet auf Knien', 'Seatbelt eng halten'],
  ['td-mat-return', 'pos-back-offense', 'Unteren Hook einsetzen', 'Direkt auf die Hüfte ziehen'],

  ['td-sprawl', 'ctl-front-headlock', 'Snap in Front Headlock', 'Hüfte schwer über den Schultern'],
  ['td-sprawl', 'pos-turtle-top', 'Hinter den Gegner spinnen', 'An Armen vorbei zur Hüfte kreisen'],

  // =========================================================================
  // 2. CLOSED GUARD & HIGH / RUBBER / WILLIAMS GUARD ECOSYSTEM
  // =========================================================================
  ['grd-closed', 'grd-high-closed', 'Schultern hochklettern', 'Haltung gebrochen; Beine hoch wandern'],
  ['grd-closed', 'grd-williams', 'Overhook-Klammer schließen', 'Gegner versteckt Arm vor der Brust'],
  ['grd-closed', 'grd-rubber', 'Schienbein über Rücken ziehen', 'Haltung im No-Gi gebrochen'],
  ['grd-closed', 'swp-scissor', 'Scissor Sweep', 'Gegner bleibt tief auf den Knien'],
  ['grd-closed', 'swp-hip-bump', 'Hip Bump Sweep', 'Gegner setzt sich zurück & richtet sich auf'],
  ['grd-closed', 'swp-flower', 'Flower Sweep', 'Gegner spreizt Knie breit ab'],
  ['grd-closed', 'swp-lumberjack', 'Lumberjack Sweep', 'Gegner steht gerade auf'],
  ['grd-closed', 'sub-armbar-guard', 'Armbar-Einstieg', 'Arm über die Mittellinie gezogen'],
  ['grd-closed', 'sub-triangle', 'Triangle-Einstieg', 'Ein Arm drin, ein Arm draußen'],
  ['grd-closed', 'sub-omoplata', 'Omoplata-Einstieg', 'Arm außerhalb der Hüfte isoliert'],
  ['grd-closed', 'sub-cross-collar', 'Cross Collar Choke', 'Tiefer Reversgriff mit Handfläche nach oben'],
  ['grd-closed', 'sub-kimura', 'Kimura-Griff', 'Gegner stützt Hand auf der Matte ab'],
  ['grd-closed', 'sub-guillotine', 'Guillotine ansetzen', 'Gegner schiebt Kopf nach vorn'],
  ['grd-closed', 'sub-loop-choke', 'Loop Choke vorbereiten', 'Gegner schiebt Kopf im Gi nach vorn'],
  ['grd-closed', 'sub-straight-armbar', 'Cutting Armbar', 'Gegner drückt mit steifem Arm auf Brust'],
  ['grd-closed', 'sub-wrist-lock', 'Ellbogen an Brust fixieren', 'Gegner stützt am Revers/Brustbein ab'],
  ['grd-closed', 'grd-dlr', 'Zu DLR öffnen', 'Gegner steht mit guter Haltung auf'],
  ['grd-closed', 'grd-kguard', 'In K-Guard eintauchen', 'Gegner steht auf und winkelt Knie an'],
  ['grd-closed', 'grd-collar-sleeve', 'Zu Collar-Sleeve öffnen', 'Gegner öffnet Knöchel im Gi'],
  ['grd-closed', 'pos-back-offense', 'Arm-Drag-Back-Take', 'Arm tief über die Brust gezogen'],

  // High / Rubber / Williams chains
  ['grd-high-closed', 'sub-armbar-guard', 'Zum Armbar drehen', 'Ellbogen über Hüfthöhe isoliert'],
  ['grd-high-closed', 'sub-triangle', 'Wechsel zur Triangle', 'Gegner zieht Arm leicht zurück'],
  ['grd-high-closed', 'sub-omoplata', 'Winkel zur Omoplata', 'Gegner stackt nach innen'],
  ['grd-high-closed', 'sub-mir-lock', 'Overhook-Schulterhebel', 'Gegner zieht Ellbogen eng an'],
  ['grd-high-closed', 'sub-dead-orchard', 'Beide Arme einschließen', 'Gegner zieht beide Ellbogen nach innen'],

  ['grd-rubber', 'sub-omoplata', 'Hand klären zur Omoplata', 'Gegner stützt am Hals ab'],
  ['grd-rubber', 'sub-gogoplata', 'Schienbein unters Kinn', 'Gegner richtet sich ins Schienbein auf'],
  ['grd-rubber', 'sub-dead-orchard', 'Dead Orchard schließen', 'Beide Arme innen fixiert'],
  ['grd-rubber', 'sub-triangle', 'Triangle schließen', 'Gegner zieht fernen Arm frei'],

  ['grd-williams', 'sub-omoplata', 'Zur Omoplata schwingen', 'Gegner drückt Schulter nach vorn'],
  ['grd-williams', 'sub-triangle', 'Wechsel zur Triangle', 'Gegner versteckt Ellbogen gegen Omoplata'],
  ['grd-williams', 'sub-mir-lock', 'Overhook Mir Lock', 'Gegner versucht Arm gerade herauszureißen'],
  ['grd-williams', 'sub-armbar-guard', 'Top-Leg Armbar', 'Gegner richtet sich hoch auf'],

  // Closed Guard Sweep finishes & counters
  ['swp-scissor', 'pos-mount-top', 'In die Mount folgen', 'Sauberer Scissor-Finish'],
  ['swp-scissor', 'sub-triangle', 'Triangle ansetzen', 'Gegner stützt ferne Hand breit gegen Sweep ab'],
  ['swp-scissor', 'sub-cross-collar', 'Cross Collar beenden', 'Reversgriff in der Oberlage halten'],

  ['swp-hip-bump', 'pos-mount-top', 'In Mount landen', 'Gegner kann nicht abstützen'],
  ['swp-hip-bump', 'sub-kimura', 'Kimura schnappen', 'Gegner stützt Hand breit ab, um Bump zu stoppen'],
  ['swp-hip-bump', 'sub-guillotine', 'In Guillotine fallen', 'Gegner drückt Kopf in deine Brust'],
  ['swp-hip-bump', 'sub-triangle', 'Triangle werfen', 'Gegner blockt mit einer Hand nach vorn'],
  ['swp-hip-bump', 'ctl-kimura-trap', 'Kimura Trap sichern', 'Figure-Four am abgestützten Arm schließen'],

  ['swp-flower', 'pos-mount-top', 'In die Mount rollen', 'Sauberer Pendel-Sweep'],
  ['swp-flower', 'sub-armbar-guard', 'Zum Armbar schwingen', 'Gegner stützt fernen Arm gegen Sweep ab'],

  ['swp-lumberjack', 'pos-mount-top', 'Direkt in die Mount', 'Gegner kippt rückwärts um'],
  ['swp-lumberjack', 'pos-open-guard-top', 'Zum Passing aufstehen', 'Gegner bringt offene Hooks zurück'],

  // =========================================================================
  // 3. HALF GUARD ECOSYSTEM
  // =========================================================================
  ['grd-half', 'grd-knee-shield', 'Oberes Schienbein einsetzen', 'Brust-Frame gegen Druck aufbauen'],
  ['grd-half', 'grd-coyote', 'Tiefen Underhook gewinnen', 'Auf Seite drehen und Außenknie haken'],
  ['grd-half', 'grd-deep-half', 'Unter die Hüfte tauchen', 'Gegner verlagert Gewicht zurück oder steht auf'],
  ['grd-half', 'grd-lockdown', 'Lockdown eindrehen', 'Im No-Gi leicht abgeflacht'],
  ['grd-half', 'grd-half-butterfly', 'Butterfly-Hook einsetzen', 'Inneren Bein-Lift erzeugen'],
  ['grd-half', 'grd-octopus', 'Hinter den Rücken greifen', 'Gegner blockt Underhook mit schwerer Hüfte'],
  ['grd-half', 'swp-old-school', 'Eingeklemmte Zehen greifen', 'Underhook gewonnen; in die Hüfte drücken'],
  ['grd-half', 'swp-john-wayne', 'Knee-Lever-Kipp', 'Gegner lehnt Gewicht nach vorn'],
  ['grd-half', 'ctl-kimura-trap', 'Top-Kimura greifen', 'Gegner greift Richtung ferner Hüfte'],
  ['grd-half', 'grd-closed', 'Closed Guard zurückholen', 'Mit Frames Hüftraum schaffen'],
  ['grd-half', 'swp-kimura-sweep', 'Kimura-Roll-Sweep', 'Figure-Four am nahen Arm geschlossen'],

  ['grd-knee-shield', 'grd-coyote', 'Underhook einschießen', 'Gegner drückt am Shield vorbei nach vorn'],
  ['grd-knee-shield', 'grd-half-butterfly', 'Fuß nach innen fallen lassen', 'Knee Shield in Lift-Hook umwandeln'],
  ['grd-knee-shield', 'grd-rdlr', 'Wechsel zu RDLR', 'Gegner steht zum Knee Cut auf'],
  ['grd-knee-shield', 'swp-john-wayne', 'Knee Lever Sweep', 'Gegner greift Kragen oder drückt vor'],
  ['grd-knee-shield', 'ctl-kimura-trap', 'Far-Side-Kimura fangen', 'Gegner greift über den Knee Shield'],
  ['grd-knee-shield', 'sub-loop-choke', 'Loop Choke ansetzen', 'Gegner schiebt Kopf im Gi über Shield'],
  ['grd-knee-shield', 'grd-kguard', 'In K-Guard einfädeln', 'Gegner steht aufrecht auf'],
  ['grd-knee-shield', 'grd-closed', 'In Closed Guard shrimpen', 'Knee Shield an der Hüfte vorbeiführen'],

  ['grd-coyote', 'swp-coyote-knee-tap', 'Knee Tap Sweep', 'Gegner steht hoch ohne schweren Whizzer'],
  ['grd-coyote', 'swp-plan-b', 'Roll-Under Plan B', 'Gegner setzt schweren Whizzer und breite Basis'],
  ['grd-coyote', 'pos-back-offense', 'Back Take nach Bein-Clear', 'Gegner setzt keinen Whizzer; in Rücken kreisen'],
  ['grd-coyote', 'swp-wrestle-up', 'Hoch zum Single Leg', 'Gegner zieht Hüfte zurück'],

  ['swp-coyote-knee-tap', 'pos-half-guard-top', 'Top Half sichern', 'Fernes Knie sauber einklappen'],
  ['swp-coyote-knee-tap', 'pos-side-control-top', 'Direkt in Side Control', 'Fuß beim Durchdrücken befreien'],
  ['swp-coyote-knee-tap', 'swp-plan-b', 'Weiter zu Plan B', 'Gegner stützt hart mit Whizzer ab'],

  ['swp-plan-b', 'pos-half-guard-top', 'In Top Half rollen', 'Schulterrolle vollständig durchziehen'],
  ['swp-plan-b', 'pos-side-control-top', 'Beim Landen passen', 'Fernes Bein am Boden fixieren'],

  ['swp-old-school', 'pos-side-control-top', 'Direkt in Side Control', 'Nach hinten kippen und Knie klären'],
  ['swp-old-school', 'pos-half-guard-top', 'In Top Half landen', 'Gegner hakt beim Fallen den Knöchel'],
  ['swp-old-school', 'swp-plan-b', 'Unten durchrollen', 'Gegner stützt breit auf dem fernen Bein'],

  ['swp-john-wayne', 'pos-mount-top', 'Direkt in Mount rollen', 'Gegner kann nicht abstützen'],
  ['swp-john-wayne', 'pos-half-guard-top', 'Hoch in Top Half', 'Gegner holt Bein-Hook zurück'],
  ['swp-john-wayne', 'grd-coyote', 'Off-Balance zum Underhook', 'Gegner stützt ferne Hand gegen Kippen ab'],

  ['grd-deep-half', 'swp-waiter', 'Waiter Sweep', 'Gegner verlagert Gewicht nach hinten'],
  ['grd-deep-half', 'swp-homer-simpson', 'Back-Door Sweep', 'Gegner lehnt Gewicht nach vorn'],
  ['grd-deep-half', 'grd-xguard', 'Zu X-Guard anheben', 'Gegner steht aufrecht zur Flucht'],
  ['grd-deep-half', 'sub-kneebar', 'Zur Kneebar rollen', 'Gegner macht unvorsichtigen Backstep'],

  ['swp-waiter', 'pass-leg-drag', 'Hoch im Leg Drag', 'Gegner in den Sitz kippen'],
  ['swp-waiter', 'pos-back-offense', 'Auf den Rücken klettern', 'Gegner dreht Hüfte weg'],
  ['swp-waiter', 'pos-side-control-top', 'Direkt in Side Control', 'Ferne Hüfte oben passieren'],

  ['swp-homer-simpson', 'pass-over-under', 'In Over-Under Pass', 'Sauber zur Hintertür rauskommen'],
  ['swp-homer-simpson', 'pos-half-guard-top', 'Top Half sichern', 'Hüfte flach auf die Matte drücken'],

  ['grd-lockdown', 'swp-electric-chair', 'Electric Chair Sweep', 'Hochwippen & unter fernen Oberschenkel tauchen'],
  ['grd-lockdown', 'sub-electric-chair-sub', 'Leisten-Stretch-Finish', 'Gegner wehrt sich gegen das Rollen'],
  ['grd-lockdown', 'grd-coyote', 'Whip-Up zum Dogfight', 'Doppelte Underhooks gewonnen'],
  ['grd-lockdown', 'ctl-truck', 'In The Truck rollen', 'Gegner steigt defensiv über'],

  ['swp-electric-chair', 'pos-half-guard-top', 'Hoch in Top Half', 'Gegner auf den Rücken rollen'],
  ['swp-electric-chair', 'pos-side-control-top', 'Direkt in Side Control', 'Bein in der Oberlage befreien'],

  ['grd-half-butterfly', 'swp-butterfly-hook', 'Hook Sweep', 'Gewicht auf den Innenhook laden'],
  ['grd-half-butterfly', 'swp-shoulder-crunch', 'Shoulder Crunch Sweep', 'Eng über der Schulter klammern'],
  ['grd-half-butterfly', 'grd-slx', 'Zu SLX anheben', 'Gegner stellt fernes Bein gegen Sweep ab'],
  ['grd-half-butterfly', 'ctl-saddle', 'Direkt in Saddle kippen', 'Fernes Bein über Mittellinie anheben'],
  ['grd-half-butterfly', 'grd-xguard', 'In X-Guard einsteigen', 'Gegner steht auf abgestütztem Bein auf'],

  ['grd-octopus', 'swp-octopus-bump', 'Octopus Hip-Bump', 'Gegner drückt Brust nach vorn'],
  ['grd-octopus', 'pos-back-offense', 'Hinter Schulter klettern', 'Gegner gewinnt Kopfposition nicht zurück'],
  ['grd-octopus', 'swp-wrestle-up', 'Hoch zum Single Leg', 'Gegner zieht Hüfte zurück'],

  ['swp-octopus-bump', 'pos-half-guard-top', 'Top Half sichern', 'Über das eingeklemmte Bein rollen'],
  ['swp-octopus-bump', 'pos-side-control-top', 'In Side Control landen', 'Knie während der Rolle befreien'],

  // =========================================================================
  // 4. BUTTERFLY, SEATED, SHIN-TO-SHIN & OPEN GUARD ECOSYSTEM
  // =========================================================================
  ['grd-open-seated', 'grd-butterfly', 'Doppelte Hooks einsetzen', 'Gegner geht auf die Knie'],
  ['grd-open-seated', 'grd-shin-to-shin', 'Shin-to-Shin verbinden', 'Gegner tritt mit vorderem Bein nah ran'],
  ['grd-open-seated', 'swp-arm-drag-seated', 'Seated Arm Drag', 'Gegner greift nach Kopf oder Griffen'],
  ['grd-open-seated', 'swp-wrestle-up', 'Heist zum Single Leg', 'Gegner weicht aus der Distanz zurück'],
  ['grd-open-seated', 'swp-dummy', 'Dummy Sweep', 'Gegner steht parallel auf beiden Füßen'],
  ['grd-open-seated', 'grd-supine-retention', 'In Rückenlage-Frames', 'Gegner drückt Schultern zurück'],
  ['grd-open-seated', 'grd-collar-sleeve', 'In Collar-Sleeve fallen', 'Kragen- & Ärmelgriffe etablieren'],
  ['grd-open-seated', 'sub-guillotine', 'Guillotine ansetzen', 'Gegner taucht tief zum Body Lock ein'],

  ['grd-butterfly', 'swp-butterfly-hook', 'Hook Sweep', 'Underhook oder Overhook gesichert'],
  ['grd-butterfly', 'swp-shoulder-crunch', 'Shoulder Crunch Sumi', 'Gable-Griff über der Schulter schließen'],
  ['grd-butterfly', 'swp-arm-drag-seated', 'Arm Drag zum Rücken', 'Gegner stützt Hand auf Knie oder Brust'],
  ['grd-butterfly', 'grd-slx', 'Zu SLX anheben', 'Gegner stellt fernen Fuß gegen Sweep ab'],
  ['grd-butterfly', 'grd-xguard', 'In X-Guard rutschen', 'Gegner steht aufrecht über den Hooks'],
  ['grd-butterfly', 'ctl-saddle', 'Cross-Ashi-Lift', 'Anheben und fernes Bein rüberziehen'],
  ['grd-butterfly', 'sub-guillotine', 'High-Elbow Guillotine', 'Gegner drückt Kopf tief in die Brust'],
  ['grd-butterfly', 'sub-mir-lock', 'Overhook-Schulterhebel', 'Gegner gräbt schweren Underhook'],
  ['grd-butterfly', 'grd-half-butterfly', 'Einen Hook außen absetzen', 'Gegner drückt ein Knie flach'],

  ['swp-butterfly-hook', 'pos-mount-top', 'Direkt in Mount folgen', 'Saubere Rolle über die Schulter'],
  ['swp-butterfly-hook', 'pos-side-control-top', 'Side Control sichern', 'Eingeklemmten Arm eng halten'],
  ['swp-butterfly-hook', 'grd-slx', 'In SLX fallen', 'Gegner stellt fernes Bein breit gegen Sweep'],

  ['swp-shoulder-crunch', 'pos-side-control-top', 'In Side Control landen', 'Schulter am Boden fixiert halten'],
  ['swp-shoulder-crunch', 'pos-mount-top', 'In Mount folgen', 'Saubere Rolle'],
  ['swp-shoulder-crunch', 'ctl-saddle', 'In Saddle einsteigen', 'Gegner stützt breit auf fernem Fuß ab'],

  ['swp-arm-drag-seated', 'pos-back-offense', 'Direkt Rücken nehmen', 'Ellbogen klären und Hooks einsetzen'],
  ['swp-arm-drag-seated', 'pos-turtle-top', 'Turtle Top verfolgen', 'Gegner dreht sich auf den Bauch'],
  ['swp-arm-drag-seated', 'swp-wrestle-up', 'Wechsel zum Single Leg', 'Gegner dreht Hüfte parallel weg'],

  ['grd-shin-to-shin', 'grd-slx', 'Unten in SLX kippen', 'Schienbein heben und Hüfte drunterschieben'],
  ['grd-shin-to-shin', 'grd-xguard', 'Tief in X-Guard schießen', 'Gegner steigt breit über den Hook'],
  ['grd-shin-to-shin', 'ctl-saddle', 'In Saddle invertieren/kippen', 'Gegner macht Backstep oder wehrt SLX ab'],
  ['grd-shin-to-shin', 'swp-wrestle-up', 'Heist zum Single Leg', 'Gegner zieht vorderes Bein zurück'],

  ['grd-supine-retention', 'grd-dlr', 'DLR einhaken', 'Gegner tritt mit vorderem Fuß vor'],
  ['grd-supine-retention', 'grd-rdlr', 'RDLR einhaken', 'Gegner steigt innen zum Knee Cut ein'],
  ['grd-supine-retention', 'grd-kguard', 'In K-Guard einsteigen', 'Gegner richtet sich über nahem Knie auf'],
  ['grd-supine-retention', 'grd-slx', 'Unter den Gegner zu SLX', 'Gegner steigt über das Schienbein'],
  ['grd-supine-retention', 'grd-collar-sleeve', 'Collar-Sleeve-Griffe', 'Cross-Collar & Ärmel greifen'],
  ['grd-supine-retention', 'grd-spider', 'Double-Bizeps Spider', 'Beide Ärmel sichern'],
  ['grd-supine-retention', 'grd-lasso', 'Lasso einfädeln', 'Ärmel sichern und Bein herumführen'],
  ['grd-supine-retention', 'grd-inverted', 'Auf Schultern invertieren', 'Gegner sprintet außen zum Pass'],
  ['grd-supine-retention', 'swp-dummy', 'Dummy Sweep', 'Gegner steht parallel'],
  ['grd-supine-retention', 'swp-tripod', 'Tripod Sweep', 'Fuß an Hüfte + Knöchelgriff'],
  ['grd-supine-retention', 'esc-guard-retention', 'High-Leg Retention', 'Gegner klärt Füße bis zur Hüftlinie'],

  // =========================================================================
  // 5. DLR, RDLR, SLX, X-GUARD, K-GUARD, GI GUARDS & INVERTED
  // =========================================================================
  ['grd-dlr', 'swp-berimbolo', 'Berimbolo-Inversion', 'Gegner setzt Hüfte ab oder winkelt ein'],
  ['grd-dlr', 'swp-tripod', 'Tripod Sweep', 'Gegner steht aufrecht auf den Fersen'],
  ['grd-dlr', 'swp-sickle', 'Sickle Sweep', 'Gegner tritt gegen Tripod zurück'],
  ['grd-dlr', 'swp-overhead-dlr', 'Overhead / Balloon Sweep', 'Gegner drückt Brust nach vorn'],
  ['grd-dlr', 'swp-wrestle-up', 'Sit-Up Single Leg', 'Gegner weicht zurück & löst Hook'],
  ['grd-dlr', 'grd-xguard', 'Runter in X-Guard', 'Gewicht mit freiem Fuß anheben'],
  ['grd-dlr', 'grd-slx', 'Wechsel zu SLX', 'Hüfte unter das nahe Bein schießen'],
  ['grd-dlr', 'grd-kguard', 'In K-Guard eintauchen', 'Gegner klärt DLR-Hook nach innen'],
  ['grd-dlr', 'grd-rdlr', 'Wechsel zu RDLR', 'Gegner dreht Knie für Knee Cut nach innen'],
  ['grd-dlr', 'grd-worm', 'Fernes Revers zuführen', 'Gi-Jacke gelöst'],
  ['grd-dlr', 'grd-5050', 'In 50/50 spinnen', 'Gegner setzt sich gegen Berimbolo ab'],

  ['grd-rdlr', 'swp-kiss-dragon', 'Kiss of the Dragon', 'Gegner drückt zum Knee Cut nach vorn'],
  ['grd-rdlr', 'grd-kguard', 'Wechsel zu K-Guard', 'Gegner stützt breit gegen Inversion ab'],
  ['grd-rdlr', 'grd-shin-to-shin', 'Aufsitzen zu Shin-to-Shin', 'Gegner macht Schritt zurück'],
  ['grd-rdlr', 'grd-slx', 'Unten durch zu SLX', 'Knee-Cut-Bein anheben'],
  ['grd-rdlr', 'swp-tripod', 'Tripod Sweep', 'Gegner steht aufrecht'],

  ['grd-slx', 'swp-slx-standup', 'SLX Twist Sweep', 'Gegner in den Sitz kippen & aufstehen'],
  ['grd-slx', 'grd-xguard', 'Wechsel zu X-Guard', 'Gegner löst den äußeren Hüftfuß'],
  ['grd-slx', 'sub-straight-ankle', 'Straight Ankle Lock', 'Gegner fällt zurück oder lässt Fuß offen'],
  ['grd-slx', 'sub-aoki-lock', 'Ferse zum Aoki Lock öffnen', 'Gegner zieht Fuß gegen Ankle Lock an'],
  ['grd-slx', 'ctl-outside-ashi', 'Zu Outside Ashi schwingen', 'Gegner sitzt zurück und schützt Knöchel'],
  ['grd-slx', 'ctl-saddle', 'Cross-Step in Saddle', 'Gegner dreht Knie nach innen'],

  ['grd-xguard', 'swp-xguard-standup', 'X-Guard Technical Standup', 'Gegner lehnt sich nach vorn auf Hände'],
  ['grd-xguard', 'swp-xguard-overhead', 'Rückwärts- / Overhead-Sweep', 'Gegner verlagert Gewicht zurück'],
  ['grd-xguard', 'ctl-saddle', 'In Saddle anheben', 'Zweites Bein sauber aufnehmen'],
  ['grd-xguard', 'ctl-crab-ride', 'Zu Crab Ride drehen', 'Gegner setzt Hüfte ab'],

  ['grd-kguard', 'ctl-backside-5050', 'Spin in Backside 50/50', 'Gegner bleibt im No-Gi stehen'],
  ['grd-kguard', 'swp-matrix', 'Matrix Back Take', 'Ferne Hüfte durchkicken'],
  ['grd-kguard', 'grd-5050', 'In 50/50 festsetzen', 'Gegner senkt Hüfte zum Fersenschutz'],
  ['grd-kguard', 'sub-kneebar', 'Zur Kneebar strecken', 'Gegner macht geraden Backstep raus'],
  ['grd-kguard', 'grd-xguard', 'Runter in X-Guard', 'Gegner hebt Hüfte hoch an'],

  ['grd-collar-sleeve', 'sub-triangle', 'Triangle ansetzen', 'Kragenzug bricht Haltung nach unten'],
  ['grd-collar-sleeve', 'sub-omoplata', 'Winkel zur Omoplata', 'Gegner versteckt Kopf gegen Triangle'],
  ['grd-collar-sleeve', 'swp-overhead-dlr', 'Balloon / Overhead Sweep', 'Gegner drückt nach vorn'],
  ['grd-collar-sleeve', 'swp-tripod', 'Tripod Sweep', 'Gegner steht aufrecht & zurückgelehnt'],
  ['grd-collar-sleeve', 'grd-dlr', 'Fuß zu DLR absenken', 'Gegner tritt mit vorderem Bein nah ran'],
  ['grd-collar-sleeve', 'grd-lasso', 'Lasso einfädeln', 'Gegner löst Kragengriff'],
  ['grd-collar-sleeve', 'sub-loop-choke', 'Loop Choke ansetzen', 'Gegner drückt Kopf in die Brust'],

  ['grd-spider', 'swp-spider-overhead', 'Spider Overhead Sweep', 'Gegner lehnt sich nach vorn'],
  ['grd-spider', 'grd-lasso', 'Ins Lasso einfädeln', 'Gegner löst einen Bizeps-Fuß'],
  ['grd-spider', 'sub-triangle', 'Triangle ansetzen', 'Gegner setzt ein Knie ab'],
  ['grd-spider', 'sub-omoplata', 'Zur Omoplata schwingen', 'Gegner zieht einen Ärmel frei'],
  ['grd-spider', 'grd-dlr', 'Zu DLR wechseln', 'Gegner steht breit'],

  ['grd-lasso', 'swp-lasso', 'Lasso Overhead Sweep', 'Unter das ferne Bein eindrehen'],
  ['grd-lasso', 'sub-omoplata', 'Winkel zur Omoplata', 'Gegner zieht Ellbogen nach oben'],
  ['grd-lasso', 'sub-bicep-slicer', 'Bicep Slicer schließen', 'Gegner stackt ins Lasso-Schienbein'],
  ['grd-lasso', 'sub-triangle', 'Triangle ansetzen', 'Gegner löst den freien Ärmel'],
  ['grd-lasso', 'grd-spider', 'Zur Spider öffnen', 'Gegner tritt zurück für Abstand'],

  ['grd-worm', 'swp-worm-ringworm', 'Worm / Ringworm Sweep', 'Hüfte über das Revers-Bein drücken'],
  ['grd-worm', 'pos-back-offense', 'Auf den Rücken klettern', 'Gegner dreht Hüfte weg, um Revers zu lösen'],
  ['grd-worm', 'grd-xguard', 'In X-Guard gleiten', 'Gegner springt über äußeren Fuß'],

  ['grd-inverted', 'ctl-saddle', 'In Saddle abtauchen', 'Innere Knielinie aufnehmen'],
  ['grd-inverted', 'sub-kneebar', 'Kneebar fangen', 'Gegner steigt mit gestrecktem Bein vorbei'],
  ['grd-inverted', 'ctl-crab-ride', 'Crab-Ride-Hooks einsetzen', 'Gegner setzt Hüfte zur Matte'],
  ['grd-inverted', 'sub-triangle', 'In Triangle invertieren', 'Gegner taucht mit Brust nach vorn'],

  // Open Guard Sweep finishes & chains
  ['swp-dummy', 'pos-open-guard-top', 'Hoch ins Passing', 'Knöchelkontrolle halten'],
  ['swp-dummy', 'pass-leg-drag', 'Direkter Leg Drag', 'Einen Knöchel über die Hüfte ziehen'],

  ['swp-tripod', 'pos-open-guard-top', 'Aufstehen ins Passing', 'Gegner sitzt flach'],
  ['swp-tripod', 'pass-leg-drag', 'Folgen in Leg Drag', 'Gegriffenen Knöchel ablegen'],
  ['swp-tripod', 'swp-sickle', 'Wechsel zu Sickle', 'Gegner setzt nahen Fuß zurück'],

  ['swp-sickle', 'pos-open-guard-top', 'Aufstehen ins Passing', 'Knöchel angehoben halten'],
  ['swp-sickle', 'ctl-headquarters', 'Ins HQ steigen', 'Schienbein sofort fixieren'],

  ['swp-overhead-dlr', 'pos-mount-top', 'In Mount landen', 'Überkopf-Wurf nachsetzen'],
  ['swp-overhead-dlr', 'pos-kob-top', 'Knee on Belly sichern', 'Ärmel/Kragen halten'],

  ['swp-berimbolo', 'ctl-crab-ride', 'Crab Ride sichern', 'Keil-Hooks hinter Knie einfädeln'],
  ['swp-berimbolo', 'pos-back-offense', 'Direkter Back Take', 'Saubere Inversion zum Seatbelt'],
  ['swp-berimbolo', 'pass-leg-drag', 'Hoch zum Leg Drag', 'Gegner sitzt schwer und blockt Hooks'],
  ['swp-berimbolo', 'ctl-truck', 'The Truck schließen', 'Ein Bein im Lockdown fangen'],

  ['swp-kiss-dragon', 'ctl-crab-ride', 'Zu Crab Ride anheben', 'Hooks hinter Oberschenkel strecken'],
  ['swp-kiss-dragon', 'pos-back-offense', 'Auf den Rücken klettern', 'Seatbelt beim Spin gesichert'],
  ['swp-kiss-dragon', 'pass-leg-drag', 'Hoch in Leg Drag', 'Gegner setzt sich gerade ab'],

  ['swp-matrix', 'pos-back-offense', 'Direkt auf den Rücken', 'Ferne Hüfte sauber einklappen'],
  ['swp-matrix', 'ctl-crab-ride', 'Crab Ride sichern', 'Gegner setzt sich gegen Hooks ab'],

  ['swp-slx-standup', 'pass-leg-drag', 'Aufstehen in Leg Drag', 'Knöchel über der Hüfte fixieren'],
  ['swp-slx-standup', 'pos-open-guard-top', 'Top Passing', 'Gegner holt offene Hooks zurück'],
  ['swp-slx-standup', 'sub-straight-ankle', 'Zum Ankle Lock fallen', 'Gegner wehrt sich gegen Aufstehen'],

  ['swp-xguard-standup', 'pass-leg-drag', 'Finish im Leg Drag', 'Knöchel abgelegt halten'],
  ['swp-xguard-standup', 'pos-side-control-top', 'Direkt in Side Control', 'Beine sauber passieren'],

  ['swp-xguard-overhead', 'pos-half-guard-top', 'Top Half sichern', 'Mit Beinkontrolle hochkommen'],
  ['swp-xguard-overhead', 'pos-side-control-top', 'In Side Control klären', 'Ferne Hüfte sofort fixieren'],

  ['swp-wrestle-up', 'td-single-leg', 'Single Leg abschließen', 'Im Stand nach vorn durchdrücken'],
  ['swp-wrestle-up', 'pos-open-guard-top', 'Gegner in Sitz zwingen', 'Ins Passing nachsteigen'],
  ['swp-wrestle-up', 'pos-side-control-top', 'An Beinen vorbeilaufen', 'Sauberes Hip-Heist-Finish'],

  ['swp-lasso', 'pos-side-control-top', 'In Side Control rollen', 'Lasso-Ärmel eng halten'],
  ['swp-lasso', 'pos-mount-top', 'In Mount folgen', 'Saubere Rolle'],

  ['swp-spider-overhead', 'pos-mount-top', 'In Mount landen', 'Mit beiden Ärmeln hochfolgen'],
  ['swp-spider-overhead', 'sub-triangle', 'Triangle schließen', 'Gegner stützt einen Arm gegen Sweep ab'],

  ['swp-worm-ringworm', 'pass-leg-drag', 'Finish im Leg Drag', 'Revers straff halten'],
  ['swp-worm-ringworm', 'pos-side-control-top', 'Side Control sichern', 'Ferne Schulter fixieren'],

  ['ctl-crab-ride', 'swp-crab-back-take', 'Auf den Rücken klettern', 'Hüfte mit beiden Schienbeinen heben'],
  ['ctl-crab-ride', 'pass-leg-drag', 'Hoch zum Leg Drag', 'Gegner lässt Gewicht flach fallen'],
  ['ctl-crab-ride', 'ctl-truck', 'The Truck schließen', 'Ein Bein eng isolieren'],
  ['swp-crab-back-take', 'pos-back-offense', 'Back Control sichern', 'Seatbelt & Hooks sitzen'],

  ['swp-kimura-sweep', 'pos-side-control-top', 'In Side Control landen', 'Figure-Four geschlossen halten'],
  ['swp-kimura-sweep', 'ctl-kimura-trap', 'Im Kimura Trap bleiben', 'Rolle des Gegners mitgehen'],

  // =========================================================================
  // 6. GUARD PASSING ECOSYSTEM (TOP PERSPECTIVE)
  // =========================================================================
  ['pos-closed-guard-top', 'pass-standing-cg-break', 'Aufstehen & Öffnen', 'Ärmel/Handgelenk kontrollieren und aufstehen'],
  ['pos-closed-guard-top', 'pass-kneeling-cg-break', 'Knie ins Steißbein', 'Hüfte flach pinnen und Knie einkeilen'],
  ['pos-closed-guard-top', 'pass-sao-paulo', 'Sao-Paulo-Druckpass', 'Schulter mit Underhook flach pinnen'],
  ['pos-closed-guard-top', 'sub-ezekiel', 'Überraschungs-Ezekiel', 'Gegner öffnet Ellbogen unachtsam'],
  ['pos-closed-guard-top', 'esc-triangle-stack', 'Triangle abwehren', 'Gegner wirft Beine zur Triangle hoch'],

  ['pass-standing-cg-break', 'ctl-headquarters', 'Direkt ins HQ sinken', 'Knöchel springen sauber auf'],
  ['pass-standing-cg-break', 'pos-open-guard-top', 'Übergang ins Open Passing', 'Sauber zurücktreten'],
  ['pass-standing-cg-break', 'pass-knee-cut', 'Direkter Knee Cut', 'Über das untere Bein steigen'],

  ['pass-kneeling-cg-break', 'ctl-headquarters', 'Ins HQ steigen', 'Knöchel sind geöffnet'],
  ['pass-kneeling-cg-break', 'pass-knee-cut', 'Knee Cut durchziehen', 'Unteren Oberschenkel flach pinnen'],
  ['pass-kneeling-cg-break', 'pass-over-under', 'In Over-Under abtauchen', 'Ein Knie von unten kontrollieren'],

  ['pass-sao-paulo', 'pos-half-guard-top', 'In Top Half fallen', 'Oberes Knie aufhebeln'],
  ['pass-sao-paulo', 'pos-side-control-top', 'Direkt in Side Control', 'Fuß am Oberschenkel vorbeiführen'],

  // Open Guard Top & Headquarters Hub
  ['pos-open-guard-top', 'ctl-headquarters', 'Ins Headquarters steigen', 'Einen Oberschenkel zwischen Knien fixieren'],
  ['pos-open-guard-top', 'ctl-body-lock', 'Body Lock schließen', 'Distanz gegen Seated/Butterfly schließen'],
  ['pos-open-guard-top', 'pass-toreando', 'Toreando Pass', 'Knöchel/Schienbeine außen kontrollieren'],
  ['pos-open-guard-top', 'pass-leg-drag', 'Leg Drag Pass', 'Einen Fuß über die Hüfte führen'],
  ['pos-open-guard-top', 'pass-xpass', 'X-Pass', 'Nahes Schienbein pinnen und Bein freikicken'],
  ['pos-open-guard-top', 'pass-over-under', 'Over-Under Pass', 'Unter ein Bein tauchen, übers andere sprawlen'],
  ['pos-open-guard-top', 'pass-double-under', 'Double Under Stack', 'Unter beide Oberschenkel greifen'],
  ['pos-open-guard-top', 'pass-floating', 'Floating / High Step', 'Hände nahe den Schultern abstützen'],
  ['pos-open-guard-top', 'pass-camping', 'J-Point Camping', 'Füße schlagen und Brust hinter Knien parken'],
  ['pos-open-guard-top', 'pass-crazy-dog', 'Crazy Dog Cross-Step', 'DLR-/RDLR-Hooks überwinden'],
  ['pos-open-guard-top', 'pass-collar-drag-pass', 'Collar Drag Pass', 'Cross-Collar aus sitzender Guard reißen'],
  ['pos-open-guard-top', 'sub-estima-lock', 'Estima Lock schnappen', 'Gegner stellt Fuß nachlässig auf die Hüfte'],
  ['pos-open-guard-top', 'esc-heel-slip', 'Leg-Entry abwehren', 'Gegner taucht unten in Ashi ein'],

  ['ctl-headquarters', 'pass-knee-cut', 'Knee Cut Pass', 'Gegner dreht Hüfte zu dir'],
  ['ctl-headquarters', 'pass-smash', 'Smash / Folding Pass', 'Gegner lässt Knee Shield flach fallen'],
  ['ctl-headquarters', 'pass-long-step', 'Long Step Pass', 'Gegner blockt Knee Cut stark'],
  ['ctl-headquarters', 'pass-split-squat', 'Split Squat Shin-Pin', 'Inneres Schienbein zur Matte pinnen'],
  ['ctl-headquarters', 'pass-xpass', 'Aufstehen in X-Pass', 'Gegner framet ferne Hüfte hart'],
  ['ctl-headquarters', 'pass-backstep', 'Backstep über Hook', 'Gegner setzt RDLR oder Knee Shield ein'],

  ['ctl-body-lock', 'pass-body-lock', 'Über Schienbein steigen', 'Schultern abflachen & Hooks klären'],
  ['ctl-body-lock', 'pos-half-guard-top', 'Chest-to-Chest Half sichern', 'Einen Butterfly-Hook klären'],

  // Top Half Guard Passing Hub
  ['pos-half-guard-top', 'pass-tripod-half', 'Tripod / Mount Pass', 'Crossface + ferner Underhook gewonnen'],
  ['pos-half-guard-top', 'pass-hip-switch-half', 'Hip Switch Pass', 'Hüfte Richtung Beine abdrehen'],
  ['pos-half-guard-top', 'pass-leg-weave', 'Leg Weave Pass', 'Gegner setzt hohen Knee Shield ein'],
  ['pos-half-guard-top', 'pass-backstep', 'Backstep Pass', 'Gegner framet starken Knee Shield'],
  ['pos-half-guard-top', 'pass-smash', 'Smash / Folding Pass', 'Knee Shield seitlich einklappen'],
  ['pos-half-guard-top', 'ctl-reverse-scarf', 'Wechsel zu Reverse Scarf', 'Fernen Underhook holen und Hüfte abdrehen'],
  ['pos-half-guard-top', 'sub-darce', 'D’Arce Choke fangen', 'Gegner schießt unsauberen tiefen Underhook'],
  ['pos-half-guard-top', 'ctl-kimura-trap', 'Top-Kimura schließen', 'Gegner framet fernen Arm unachtsam'],
  ['pos-half-guard-top', 'sub-arm-triangle', 'Kopf-Arm-Griff', 'Gegner streckt fernen Arm zum Hals-Frame'],

  // Pass finishes & chains
  ['pass-toreando', 'pos-side-control-top', 'In Side Control sinken', 'Knie klären & ferne Hüfte pinnen'],
  ['pass-toreando', 'pos-kob-top', 'In Knee on Belly landen', 'Brustbein dynamisch fixieren'],
  ['pass-toreando', 'pos-north-south-top', 'Zu North-South kreisen', 'Gegner framet nahe Hüfte hart'],
  ['pass-toreando', 'pass-leg-drag', 'Weiter zu Leg Drag', 'Gegner pummelt oberes Bein hoch'],
  ['pass-toreando', 'pass-camping', 'Im Camping parken', 'Gegner hält Frames an der Hüfte'],

  ['pass-knee-cut', 'pos-side-control-top', 'Side Control sichern', 'Nachziehenden Knöchel sauber klären'],
  ['pass-knee-cut', 'pos-mount-top', 'Direkt in Mount gleiten', 'Ferner Underhook hoch angehoben'],
  ['pass-knee-cut', 'pass-long-step', 'Wechsel zu Long Step', 'Gegner framet stark gegen Knee Slide'],
  ['pass-knee-cut', 'pass-smash', 'In Smash Pass einklappen', 'Gegner setzt starken Knee Shield ein'],
  ['pass-knee-cut', 'pos-back-offense', 'Rücken nehmen', 'Gegner dreht sich gegen Pass auf den Bauch'],

  ['pass-leg-drag', 'pos-side-control-top', 'Side Control pinnen', 'Hüfte abgelegt halten'],
  ['pass-leg-drag', 'pos-back-offense', 'Rücken nehmen', 'Gegner dreht weg, um Hüft-Pin zu lösen'],
  ['pass-leg-drag', 'pos-mount-top', 'Übersteigen in Mount', 'Fernes Bein vollständig gepinnt'],
  ['pass-leg-drag', 'ctl-crab-ride', 'In Crab Ride folgen', 'Gegner invertiert defensiv'],

  ['pass-smash', 'pos-side-control-top', 'Herumlaufen in Side Control', 'Beide Knie flach gepinnt'],
  ['pass-smash', 'pos-mount-top', 'Übersteigen in Mount', 'Hüfte vollständig abgeflacht'],
  ['pass-smash', 'pos-half-guard-top', 'In Top Half fallen', 'Gegner hakt unteren Knöchel ein'],

  ['pass-long-step', 'pos-side-control-top', 'In Side Control sinken', 'Beinbogen sauber klären'],
  ['pass-long-step', 'pos-north-south-top', 'Zu North-South kreisen', 'Gegner dreht sich ein'],

  ['pass-xpass', 'pos-kob-top', 'In Knee on Belly landen', 'Schienbein mit gestrecktem Arm zur Matte pinnen'],
  ['pass-xpass', 'pos-side-control-top', 'Side Control sichern', 'Hüfte schwer absenken'],
  ['pass-xpass', 'pass-leg-drag', 'Wechsel zu Leg Drag', 'Gegner holt oberes Bein zurück'],

  ['pass-over-under', 'pos-side-control-top', 'Schienbein zu Side klären', 'Hüfte flach gepinnt'],
  ['pass-over-under', 'pos-mount-top', 'Direkt in Mount steigen', 'Fernes Bein tief fixiert'],

  ['pass-double-under', 'pos-side-control-top', 'Beine zu Side abkippen', 'Hüfte über Schultern stacken'],
  ['pass-double-under', 'pos-north-south-top', 'North-South sichern', 'Gegner rollt Schultern flach'],
  ['pass-double-under', 'pos-turtle-top', 'Gegner rollt auf den Bauch', 'Hüfte sauber nachsetzen'],

  ['pass-body-lock', 'pos-mount-top', 'Direkt in Mount gleiten', 'Letztes Schienbein sauber klären'],
  ['pass-body-lock', 'pos-side-control-top', 'Side Control sichern', 'Ferne Hüfte pinnen'],
  ['pass-body-lock', 'pos-half-guard-top', 'Chest-to-Chest Half pinnen', 'Gegner klemmt Knöchel ein'],

  ['pass-floating', 'pos-mount-top', 'Direkt in Mount fallen', 'An beiden Schienbeinen vorbeipummeln'],
  ['pass-floating', 'pos-side-control-top', 'In Side Control landen', 'High-Step außen an der Hüfte vorbei'],
  ['pass-floating', 'ctl-saddle', 'Backstep in Saddle', 'Gegner hebt fernes Bein an'],

  ['pass-leg-weave', 'pos-side-control-top', 'Vorbeilaufen in Side Control', 'Weave-Arm pinnt Oberschenkel'],
  ['pass-leg-weave', 'pos-mount-top', 'Übersteigen in Mount', 'Knie flach gedrückt'],

  ['pass-backstep', 'ctl-reverse-scarf', 'Reverse Scarf sichern', 'Knee Shield klären'],
  ['pass-backstep', 'pos-side-control-top', 'Bein zu Side befreien', 'Oberkörper pinnen'],
  ['pass-backstep', 'ctl-saddle', 'Direkt in Saddle fallen', 'Eingeklemmtes Bein beim Backstep verriegeln'],
  ['pass-backstep', 'ctl-kimura-trap', 'Kimura schnappen', 'Gegner greift nach Underhook'],

  ['pass-tripod-half', 'pos-mount-top', 'Direkt in Mount gleiten', 'Schienbein per Scheibenwischer befreien'],
  ['pass-tripod-half', 'pos-side-control-top', 'In Side Control klären', 'Oberes Bein vom Knie lösen'],

  ['pass-hip-switch-half', 'pos-side-control-top', 'Bein zu Side befreien', 'Oberes Knie nach unten drücken'],
  ['pass-hip-switch-half', 'ctl-reverse-scarf', 'Reverse Scarf halten', 'Fernen Underhook kontrollieren'],

  ['pass-camping', 'pos-north-south-top', 'In North-South schlüpfen', 'Guard-Frames ermüden'],
  ['pass-camping', 'pos-side-control-top', 'Side Control sichern', 'Knie fallen frei'],
  ['pass-camping', 'ctl-wrist-ride', 'Fernes Handgelenk fangen', 'Gegner dreht sich auf die Seite'],

  ['pass-crazy-dog', 'pos-side-control-top', 'Cross-Step in Side Control', 'Hüfte wegdrehen'],
  ['pass-crazy-dog', 'pos-mount-top', 'In Mount landen', 'Innenhook sauber klären'],

  ['pass-split-squat', 'pass-knee-cut', 'In Knee Cut absenken', 'Schienbein flach gepinnt'],
  ['pass-split-squat', 'pos-mount-top', 'Übersteigen in Mount', 'Nahen Oberschenkel vollständig pinnen'],
  ['pass-split-squat', 'pos-side-control-top', 'In Side Control schneiden', 'Hüfte sauber klären'],

  ['pass-collar-drag-pass', 'pos-side-control-top', 'Vorbeisprinten in Side Control', 'Gegner seitlich gezogen'],
  ['pass-collar-drag-pass', 'pos-turtle-top', 'Turtle verfolgen', 'Gegner dreht sich auf den Bauch'],

  ['pass-stack-escape-pass', 'pos-mount-top', 'Full Mount sichern', 'Schienbein sauber über den Bauch gleiten'],

  // =========================================================================
  // 7. TOP PINS, CONTROLS & SUBMISSIONS
  // =========================================================================
  // Side Control Top
  ['pos-side-control-top', 'pos-kob-top', 'Hoch zu KOB', 'Gegner framet eng'],
  ['pos-side-control-top', 'pass-stack-escape-pass', 'In Mount vorrücken', 'Underhook & Crossface sitzen'],
  ['pos-side-control-top', 'pos-north-south-top', 'Zu North-South kreisen', 'Gegner bringt nahes Knie als Frame rein'],
  ['pos-side-control-top', 'pos-kesa-top', 'Wechsel zu Kesa Gatame', 'Kopf & nahen Ellbogen isolieren'],
  ['pos-side-control-top', 'ctl-reverse-scarf', 'Hip Switch', 'Gegner brückt in dich hinein'],
  ['pos-side-control-top', 'ctl-kimura-trap', 'Ferne Kimura isolieren', 'Gegner framet mit gestrecktem fernem Arm'],
  ['pos-side-control-top', 'ctl-gift-wrap', 'Handgelenk über Hals pinnen', 'Gegner dreht sich auf die Seite'],
  ['pos-side-control-top', 'ctl-wrist-ride', 'Fernes Handgelenk fangen', 'Gegner versucht Underhook-Escape'],
  ['pos-side-control-top', 'sub-americana', 'Americana schließen', 'Gegner lässt fernen Arm gebeugt auf der Matte'],
  ['pos-side-control-top', 'sub-kimura', 'Kimura abschließen', 'Ferner Arm isoliert'],
  ['pos-side-control-top', 'sub-arm-triangle', 'Arm-Triangle-Setup', 'Fernen Arm über den Hals schieben'],
  ['pos-side-control-top', 'sub-paper-cutter', 'Paper Cutter Choke', 'Tiefer Griff unter dem Kragen'],
  ['pos-side-control-top', 'sub-canto-choke', 'Canto Choke', 'Daumen in fernen Kragen + Bein schwingen'],
  ['pos-side-control-top', 'sub-armbar-farside', 'Spinning Far Armbar', 'Gegner framet aggressiv'],
  ['pos-side-control-top', 'sub-darce', 'D’Arce fangen', 'Gegner schießt Underhook-Escape'],
  ['pos-side-control-top', 'sub-von-flue', 'Von Flue Choke', 'Gegner hält Guillotine von unten stur fest'],
  ['pos-side-control-top', 'sub-baseball', 'Baseball-Griffe setzen', 'Gegner dreht sich ein'],
  ['pos-side-control-top', 'sub-straight-armbar', 'Straight Armlock', 'Gegner drückt mit steifem Arm auf Hüfte'],

  // Reverse Scarf
  ['ctl-reverse-scarf', 'pos-mount-top', 'Übersteigen in Mount', 'Ferner Underhook pinnt Schulter'],
  ['ctl-reverse-scarf', 'ctl-kimura-trap', 'Nahe Kimura fangen', 'Gegner framet Rippen'],
  ['ctl-reverse-scarf', 'pos-north-south-top', 'Um den Kopf kreisen', 'Brustdruck beibehalten'],
  ['ctl-reverse-scarf', 'ctl-saddle', 'Backstep in Saddle', 'Gegner hakt Knie innen ein'],

  // Knee on Belly Top
  ['pos-kob-top', 'pass-stack-escape-pass', 'In Mount gleiten', 'Gegner ignoriert das Knie'],
  ['pos-kob-top', 'sub-armbar-farside', 'Spinning Armbar', 'Gegner schiebt Knie mit nahem/fernem Arm weg'],
  ['pos-kob-top', 'sub-baseball', 'Baseball Bat Choke', 'Tiefer Reversgriff + Spin zu North-South'],
  ['pos-kob-top', 'sub-canto-choke', 'Canto Choke', 'Cross-Collar-Griff + Bein schwingen'],
  ['pos-kob-top', 'sub-kimura', 'Kimura Trap', 'Gegner framet Knie aggressiv'],
  ['pos-kob-top', 'pos-side-control-top', 'Auf andere Side wechseln', 'Scheibenwischer-Übergang'],
  ['pos-kob-top', 'pos-back-offense', 'Chair-Sit Back Take', 'Gegner dreht sich vom Druck weg'],

  // North-South Top
  ['pos-north-south-top', 'sub-north-south-choke', 'North-South Choke', 'Kinn umschließen & Rippen absenken'],
  ['pos-north-south-top', 'ctl-kimura-trap', 'Übersteigen in T-Kimura', 'Gegner framet Hüfte mit gebeugtem Arm'],
  ['pos-north-south-top', 'sub-kimura', 'North-South Kimura', 'Schulter sauber isolieren'],
  ['pos-north-south-top', 'sub-armbar-farside', 'North-South Armbar', 'Gegner verteidigt Kimura-Griff'],
  ['pos-north-south-top', 'sub-paper-cutter', 'Paper Cutter Choke', 'Kragengriff etabliert'],
  ['pos-north-south-top', 'pos-side-control-top', 'Zurück zu Side kreisen', 'Gegner shrimpt die Hüfte'],

  // Scarf Hold Top
  ['pos-kesa-top', 'sub-americana', 'Bein-Americana', 'Nahen Arm mit Schienbein pinnen'],
  ['pos-kesa-top', 'sub-straight-armbar', 'Bein-Straight-Armbar', 'Gegner streckt eingeklemmten Arm'],
  ['pos-kesa-top', 'sub-arm-triangle', 'Kopf-Arm-Choke', 'Hüfte nach vorn umdrehen'],
  ['pos-kesa-top', 'pos-side-control-top', 'Wechsel zu Side Control', 'Gegner läuft Hüfte für Brücke nah ran'],

  // Mount Top Hub
  ['pos-mount-top', 'ctl-smount', 'In S-Mount klettern', 'Knie hoch in die Achseln wandern'],
  ['pos-mount-top', 'ctl-tech-mount', 'In Technical Mount folgen', 'Gegner dreht sich auf die Seite'],
  ['pos-mount-top', 'ctl-gift-wrap', 'Gift Wrap schließen', 'Gegner framet über die Brust'],
  ['pos-mount-top', 'sub-arm-triangle', 'Arm Triangle isolieren', 'Einen Ellbogen über den Kopf führen'],
  ['pos-mount-top', 'sub-cross-collar', 'Cross Collar Choke', 'Tiefer Reversgriff'],
  ['pos-mount-top', 'sub-ezekiel', 'Ezekiel Choke', 'Gegner klebt Ellbogen eng an den Körper'],
  ['pos-mount-top', 'sub-americana', 'Mounted Americana', 'Gegner framet Brust/Hüfte'],
  ['pos-mount-top', 'sub-mounted-triangle', 'Mounted Triangle', 'Ein Arm über den Oberkörper isoliert'],
  ['pos-mount-top', 'sub-mothers-milk', 'Smother Choke', 'Hohe Mount + doppelte Kopfumklammerung'],
  ['pos-mount-top', 'sub-guillotine', 'Mounted Guillotine', 'Gegner brückt mit offenem Kinn'],
  ['pos-mount-top', 'sub-wrist-lock', 'Mounted Wrist Lock', 'Gegner drückt Handflächen auf Brust/Kragen'],

  // S-Mount, Technical Mount, Gift Wrap, Wrist Ride
  ['ctl-smount', 'sub-armbar-mount', 'S-Mount Armbar', 'Bein übers Gesicht schwingen'],
  ['ctl-smount', 'sub-mounted-triangle', 'Wechsel zur Triangle', 'Gegner zieht oberen Ellbogen nach innen'],
  ['ctl-smount', 'sub-ezekiel', 'Hoher Ezekiel', 'Gegner verklammert Hände gegen Armbar'],
  ['ctl-smount', 'ctl-tech-mount', 'Drehung mitgehen', 'Gegner dreht sich auf die Schulter'],

  ['ctl-tech-mount', 'pos-back-offense', 'Chair-Sit Back Take', 'Seatbelt schließen + auf Hüfte ziehen'],
  ['ctl-tech-mount', 'sub-bow-arrow', 'Bow and Arrow Choke', 'Tiefer Cross-Collar + Hosengriff'],
  ['ctl-tech-mount', 'sub-armbar-mount', 'Top Armbar', 'Gegner stützt oberen Arm defensiv ab'],
  ['ctl-tech-mount', 'sub-rnc', 'Rear Naked Choke', 'Hals während des Übergangs offen'],

  ['ctl-gift-wrap', 'ctl-tech-mount', 'Gegner auf Seite rollen', 'Handgelenk über dem Hals halten'],
  ['ctl-gift-wrap', 'pos-back-offense', 'Direkter Back Take', 'Unteres Knie hinter die Rippen schieben'],
  ['ctl-gift-wrap', 'sub-arm-triangle', 'In Arm Triangle fallen', 'Gegner brückt zurück auf den Rücken'],

  ['ctl-wrist-ride', 'pos-mount-top', 'In Mount gleiten', 'Ferner Arm hinter der Hüfte gepinnt'],
  ['ctl-wrist-ride', 'ctl-gift-wrap', 'In Gift Wrap übergeben', 'Gegner dreht sich auf die Seite'],
  ['ctl-wrist-ride', 'pos-back-offense', 'Auf den Rücken klettern', 'Gegner geht zur Flucht in die Turtle'],

  // Back Control Offense Hub
  ['pos-back-offense', 'sub-rnc', 'Rear Naked Choke', 'Handkampf gewinnen & Kinn klären'],
  ['pos-back-offense', 'sub-bow-arrow', 'Bow and Arrow Choke', 'Tiefer Gi-Cross-Collar-Griff'],
  ['pos-back-offense', 'sub-armbar-back', 'Back Armbar', 'Gegner verteidigt Würgehand auf schwacher Seite'],
  ['pos-back-offense', 'sub-reverse-triangle', 'Back Triangle', 'Arm der Würgeseite mit dem Bein fangen'],
  ['pos-back-offense', 'ctl-crucifix', 'Arm im Crucifix fangen', 'Gegner dreht Schultern zur Matte'],
  ['pos-back-offense', 'ctl-truck', 'In The Truck abtauchen', 'Gegner löst oberen Hook & dreht sich'],
  ['pos-back-offense', 'sub-ezekiel', 'Rear Ezekiel', 'Gegner zieht Kinn extrem eng an'],
  ['pos-back-offense', 'pos-mount-top', 'In Mount folgen', 'Gegner bringt Schultern flach & löst Hook'],

  // Turtle Top & Front Headlock Hubs
  ['pos-turtle-top', 'pos-back-offense', 'Seatbelt & Hooks', 'Hüfte per Spiral Ride brechen'],
  ['pos-turtle-top', 'ctl-front-headlock', 'Zum Kopf kreisen', 'Gegner hält Ellbogen eng an den Knien'],
  ['pos-turtle-top', 'ctl-crucifix', 'Arm zum Crucifix haken', 'Gegner greift heraus zum Abstützen'],
  ['pos-turtle-top', 'ctl-truck', 'Rolling-Truck-Einstieg', 'Fernen Hook hinter Knie einfädeln'],
  ['pos-turtle-top', 'sub-clock-choke', 'Clock Choke', 'Tief in den fernen Gi-Kragen greifen'],
  ['pos-turtle-top', 'ctl-wrist-ride', 'Power Half / Wrist Ride', 'Gegner flach zusammenbrechen'],
  ['pos-turtle-top', 'sub-reverse-triangle', 'Inverted Back Triangle', 'Gegner bleibt eng auf Ellbogen'],

  ['ctl-front-headlock', 'sub-guillotine', 'Guillotine Choke', 'Chinstrap sauber geschlossen'],
  ['ctl-front-headlock', 'sub-darce', 'D’Arce Choke', 'Gegner drückt Kopf in deine Achsel'],
  ['ctl-front-headlock', 'sub-anaconda', 'Anaconda Gator Roll', 'Gegner zieht Ellbogen nach innen'],
  ['ctl-front-headlock', 'sub-peruvian', 'Peruvian Necktie', 'Gegner igelt eng ein und blockt Go-Behind'],
  ['ctl-front-headlock', 'sub-japanese-necktie', 'Japanese Necktie', 'Flacher D’Arce-Griff + Beinklemme'],
  ['ctl-front-headlock', 'pos-back-offense', 'Go-Behind zum Rücken', 'Kopf runterreißen & am Ellbogen vorbei'],
  ['ctl-front-headlock', 'pos-turtle-top', 'Hinter Hüfte spinnen', 'Gegner hält Kinn tief versteckt'],

  // Kimura Trap, Crucifix, Truck Hubs
  ['ctl-kimura-trap', 'sub-kimura', 'Kimura abschließen', 'Griff lösen & rotieren'],
  ['ctl-kimura-trap', 'pos-back-offense', 'Chair-Sit Back Take', 'Gegner rollt defensiv weg'],
  ['ctl-kimura-trap', 'sub-armbar-mount', 'T-Kimura Armbar', 'Gegner verklammert Hände am Gürtel'],
  ['ctl-kimura-trap', 'sub-tarikoplata', 'Wechsel zur Tarikoplata', 'Gegner versteckt Hand eng am Oberschenkel'],
  ['ctl-kimura-trap', 'sub-wrist-lock', 'Opportunistischer Wrist Lock', 'Gegner verankert Hand an der Hose'],
  ['ctl-kimura-trap', 'sub-reverse-triangle', 'Kopf in Reverse Triangle', 'Gegner dreht aus Kimura in die Turtle'],

  ['ctl-crucifix', 'sub-rnc', 'Einarmiger RNC', 'Freier Hals bei fixiertem unteren Arm'],
  ['ctl-crucifix', 'sub-bow-arrow', 'Crucifix Collar Choke', 'Revers über den Hals führen'],
  ['ctl-crucifix', 'sub-kimura', 'Leg-Trapped Kimura', 'Eingeklemmten Arm direkt angreifen'],
  ['ctl-crucifix', 'sub-bicep-slicer', 'Crucifix Bicep Slicer', 'Gegner beugt eingeklemmten Arm eng'],
  ['ctl-crucifix', 'pos-back-offense', 'In Back Control wechseln', 'Gegner zieht eingeklemmten Ellbogen raus'],

  ['ctl-truck', 'pos-back-offense', 'In Back Control rollen', 'Gegner schützt Beine & dreht sich'],
  ['ctl-truck', 'sub-calf-slicer', 'Truck Calf Slicer', 'Fernen Knöchel zur Hüfte ziehen'],
  ['ctl-truck', 'sub-banana-split', 'Banana Split', 'Fernes Knie umfassen & Lockdown strecken'],
  ['ctl-truck', 'sub-twister', 'Twister Spine Lock', 'Fernen Arm hinter dem Kopf fixieren'],

  // =========================================================================
  // 8. LEG LOCK ENTANGLEMENT ECOSYSTEM
  // =========================================================================
  ['ctl-saddle', 'sub-inside-heel-hook', 'Inside Heel Hook', 'Ferse freilegen & zweites Bein kontrollieren'],
  ['ctl-saddle', 'sub-kneebar', 'Wechsel zur Kneebar', 'Gegner versteckt Ferse & streckt Bein'],
  ['ctl-saddle', 'sub-toe-hold', 'Cross-Leg Toe Hold', 'Zweiter Fuß kreuzt vorn vorbei'],
  ['ctl-saddle', 'sub-straight-ankle', 'Cross-Ankle Lock', 'Gi-legales Finish aus dem Saddle'],
  ['ctl-saddle', 'ctl-crab-ride', 'Zu Crab Ride drehen', 'Gegner rollt weg und befreit Ferse'],
  ['ctl-saddle', 'grd-5050', 'Übergang in 50/50', 'Gegner löst das Inside Triangle'],
  ['ctl-saddle', 'esc-heel-slip', 'Gegner verteidigt Knielinie', 'Fuß anziehen & Knie freischlüpfen'],

  ['ctl-outside-ashi', 'sub-straight-ankle', 'Belly-Down Ankle Lock', 'Hebelstarker Achilles-Finish'],
  ['ctl-outside-ashi', 'sub-outside-heel-hook', 'Outside Heel Hook', 'Hüfte nach außen gedreht'],
  ['ctl-outside-ashi', 'sub-toe-hold', 'Toe Hold', 'Gegner beugt Knie, um Ferse zu verstecken'],
  ['ctl-outside-ashi', 'sub-aoki-lock', 'Aoki Lock', 'Ferse rutscht außen am Unterarm vorbei'],
  ['ctl-outside-ashi', 'ctl-saddle', 'Nach innen in Saddle wechseln', 'Gegner zieht Fuß an und dreht Knie rein'],
  ['ctl-outside-ashi', 'grd-5050', 'In 50/50 verriegeln', 'Gegner drückt Gewicht nach vorn'],

  ['ctl-backside-5050', 'sub-inside-heel-hook', 'Direkter Inside Heel Hook', 'Sofortige Fersen-Exposition'],
  ['ctl-backside-5050', 'ctl-saddle', 'Rolle in Saddle folgen', 'Gegner spinnt, um Ferse zu verstecken'],
  ['ctl-backside-5050', 'ctl-crab-ride', 'Zu Crab Ride klettern', 'Gegner klärt Knielinie & setzt sich'],
  ['ctl-backside-5050', 'grd-5050', 'In 50/50 festsetzen', 'Gegner dreht Hüfte zu dir'],

  ['grd-5050', 'sub-inside-heel-hook', 'Inside Heel Hook', 'Ferse sauber freilegen'],
  ['grd-5050', 'sub-outside-heel-hook', 'Outside Heel Hook', 'Griff auf versteckte Ferse umgreifen'],
  ['grd-5050', 'sub-straight-ankle', '50/50 Ankle Lock', 'Gi-legales Finish'],
  ['grd-5050', 'sub-toe-hold', '50/50 Toe Hold', 'Gegner lässt fernen Fuß ungeschützt'],
  ['grd-5050', 'pos-open-guard-top', 'Aufstehen in Oberlage', 'Sweep-Punkte-Duell gewinnen'],
  ['grd-5050', 'ctl-saddle', 'Bein in Saddle klären', 'Symmetrie in dominante Kontrolle brechen'],

  // =========================================================================
  // 9. SUBMISSION CHAINS & DEFENSIVE COUNTERS
  // =========================================================================
  ['sub-triangle', 'sub-armbar-guard', 'Wechsel zum Armbar', 'Gegner versteckt Kopf & richtet sich auf'],
  ['sub-triangle', 'sub-omoplata', 'Winkel zur Omoplata', 'Gegner schiebt Schulter durch'],
  ['sub-triangle', 'sub-baratoplata', 'Baratoplata einfädeln', 'Gegner zieht eingeklemmten Ellbogen an'],
  ['sub-triangle', 'sub-wrist-lock', 'Wrist Lock am gefangenen Arm', 'Gegner drückt Handfläche eng auf Brust'],
  ['sub-triangle', 'esc-triangle-stack', 'Gegner stackt', 'Frühe Haltungs- & Stack-Verteidigung'],

  ['sub-armbar-guard', 'sub-triangle', 'Wechsel zur Triangle', 'Gegner reißt Ellbogen sauber raus'],
  ['sub-armbar-guard', 'sub-omoplata', 'Übergang zur Omoplata', 'Gegner stackt schwer nach vorn'],
  ['sub-armbar-guard', 'sub-baratoplata', 'Baratoplata', 'Gegner verklammert Hände eng'],
  ['sub-armbar-guard', 'sub-bicep-slicer', 'Armbar Bicep Slicer', 'Gegner löst RNC-Verteidigungsgriff nicht'],
  ['sub-armbar-guard', 'esc-hitchhiker', 'Gegner macht Hitchhiker', 'Rotations-Escape mit Daumen nach unten'],

  ['sub-armbar-mount', 'sub-mounted-triangle', 'Mounted Triangle', 'Gegner dreht ein und befreit Ellbogen'],
  ['sub-armbar-mount', 'sub-kimura', 'Kimura-Griffbruch', 'Gegner verklammert Hände fest'],
  ['sub-armbar-mount', 'sub-wrist-lock', 'Wrist-Lock-Finish', 'Gegner hält Revers zur Verteidigung'],
  ['sub-armbar-mount', 'esc-hitchhiker', 'Gegner macht Hitchhiker', 'Späte Rotations-Verteidigung'],

  ['sub-omoplata', 'pos-side-control-top', 'Omoplata Sweep', 'Gegner rollt zur Flucht vorwärts'],
  ['sub-omoplata', 'sub-triangle', 'Wechsel zur Triangle', 'Gegner richtet sich explosiv auf'],
  ['sub-omoplata', 'sub-wrist-lock', 'Omoplata Wrist Lock', 'Gegner versteckt Hand am Oberschenkel'],
  ['sub-omoplata', 'sub-baratoplata', 'In Baratoplata invertieren', 'Gegner steigt über die Beine'],

  ['sub-kimura', 'sub-armbar-guard', 'Wechsel zum Armbar', 'Gegner streckt Arm kraftvoll durch'],
  ['sub-kimura', 'sub-tarikoplata', 'Tarikoplata schließen', 'Gegner verklammert Hände am Gürtel'],
  ['sub-kimura', 'esc-kimura-defense', 'Gegner verankert Hand', 'Griffbruch & Konterrolle'],

  ['sub-guillotine', 'sub-darce', 'Wechsel zur D’Arce', 'Gegner springt auf die sichere Seite'],
  ['sub-guillotine', 'sub-anaconda', 'In Anaconda rollen', 'Gegner taucht Kopf unter die Brust'],
  ['sub-guillotine', 'pos-mount-top', 'Sweep in Mounted Guillotine', 'Butterfly-Hook-Lift nutzen'],
  ['sub-guillotine', 'esc-guillotine-counter', 'Gegner springt auf sichere Seite', 'Cross-Side-Verteidigung'],

  ['sub-darce', 'sub-anaconda', 'Wechsel zur Anaconda', 'Gegner klärt nahen Ellbogen'],
  ['sub-darce', 'sub-japanese-necktie', 'Zu Japanese Necktie wechseln', 'Tiefer Bizepsgriff nicht schließbar'],
  ['sub-darce', 'pos-mount-top', 'In Mount klettern', 'Gegner rollt auf den Rücken'],

  ['sub-anaconda', 'sub-darce', 'Wechsel zur D’Arce', 'Gegner öffnet Ellbogen in der Rolle'],
  ['sub-anaconda', 'pos-back-offense', 'Auf den Rücken folgen', 'Gegner dreht aus dem Choke in die Turtle'],

  ['sub-americana', 'sub-straight-armbar', 'Straight Armbar', 'Gegner streckt Ellbogen zur Flucht'],
  ['sub-americana', 'sub-kimura', 'Wechsel zur Kimura', 'Gegner dreht Daumen nach unten'],

  ['sub-straight-ankle', 'esc-heel-slip', 'Gegner zieht Fuß an (Boot)', 'Knöchel anziehen & Knielinie befreien'],
  ['sub-inside-heel-hook', 'esc-running-heel', 'Gegner rollt mit dem Zug', 'Rotations-Escape der Knielinie'],
  ['sub-outside-heel-hook', 'esc-running-heel', 'Gegner rollt frei', 'Knielinie befreien'],

  // =========================================================================
  // 10. BOTTOM PIN ESCAPES & RECOVERIES (CLOSING THE FULL DIRECTED GRAPH!)
  // =========================================================================
  // Mounted (Bottom)
  ['pos-mount-bottom', 'esc-upa', 'Trap & Roll (Upa)', 'Gegner lehnt sich vor oder greift Kragen'],
  ['pos-mount-bottom', 'esc-elbow-knee-mount', 'Elbow-Knee Escape', 'Auf Hüfte drehen & unteres Knie einkeilen'],
  ['pos-mount-bottom', 'esc-kipping-mount', 'Kipping Escape', 'Hüfte framen & in SLX kippen'],

  ['esc-upa', 'pos-closed-guard-top', 'In Top Closed Guard rollen', 'Sofort Haltung aufbauen'],
  ['esc-upa', 'pos-open-guard-top', 'Ins Open Passing rollen', 'Gegner öffnet Beine bei Landung'],

  ['esc-elbow-knee-mount', 'grd-half', 'Half Guard zurückholen', 'Oberen Knöchel über Schienbein klemmen'],
  ['esc-elbow-knee-mount', 'grd-knee-shield', 'Knee Shield einsetzen', 'Sofort Brust-Frame aufbauen'],
  ['esc-elbow-knee-mount', 'grd-closed', 'Volle Guard-Recovery', 'Beide Hüften frei shrimpen'],

  ['esc-kipping-mount', 'grd-slx', 'In Single Leg X einsteigen', 'Hüfte direkt darunter anheben'],
  ['esc-kipping-mount', 'grd-half-butterfly', 'Half-Butterfly einsetzen', 'Innenhook beim Anheben fangen'],

  // Side Control (Bottom)
  ['pos-side-control-bottom', 'esc-side-shrimp', 'Frame & Shrimp', 'Hals- & Hüft-Frames einsetzen'],
  ['pos-side-control-bottom', 'esc-underhook-side', 'Fernen Underhook graben', 'Gegner lässt fernen Ellbogen hoch'],
  ['pos-side-control-bottom', 'esc-ghost', 'Ghost Escape', 'Schwerer Crossface bei lockerer Hüfte'],
  ['pos-side-control-bottom', 'esc-running-man', 'Running Man zur Turtle', 'Erdrückender Brust-an-Brust-Druck'],
  ['pos-side-control-bottom', 'sub-buggy', 'Buggy Choke', 'Gegner liegt tief ohne Crossface'],

  ['esc-side-shrimp', 'grd-knee-shield', 'Knee Shield einsetzen', 'Unteres Schienbein klärt Hüfte'],
  ['esc-side-shrimp', 'grd-closed', 'Closed Guard zurückholen', 'Voller Hip Escape'],
  ['esc-side-shrimp', 'grd-supine-retention', 'Zu Open Guard ausrichten', 'Raum mit Frames schaffen'],

  ['esc-underhook-side', 'grd-coyote', 'Hoch zum Dogfight', 'Tiefer Underhook gesichert'],
  ['esc-underhook-side', 'swp-wrestle-up', 'Hoch zum Single Leg', 'Gegner zieht Hüfte zurück'],

  ['esc-ghost', 'ctl-front-headlock', 'Raus in Front Headlock', 'Kopf schlüpft an ferner Achsel vorbei'],
  ['esc-ghost', 'sub-darce', 'D’Arce Choke ansetzen', 'Gegner verfolgt Schulter'],
  ['esc-ghost', 'grd-open-seated', 'Reset in Seated Guard', 'Sauber Distanz schaffen'],

  ['esc-running-man', 'pos-turtle-bottom', 'In defensive Turtle', 'Ellbogen eng an Knien geklebt'],

  // Knee on Belly (Bottom)
  ['pos-kob-bottom', 'esc-kob-shrimp', 'Shrimp & Knie klären', 'Oberen Ellbogen schützen & Knie framen'],
  ['esc-kob-shrimp', 'grd-half', 'Half Guard fangen', 'Schienbein beim Shrimpen klemmen'],
  ['esc-kob-shrimp', 'grd-slx', 'In SLX eintauchen', 'Abgestütztes Bein anheben'],
  ['esc-kob-shrimp', 'grd-supine-retention', 'Open Guard zurückholen', 'Hüfte sauber ausrichten'],

  // North-South (Bottom)
  ['pos-north-south-bottom', 'esc-ns-pendulum', 'Pendel-Recovery', 'Ellbogen eng halten & Beine schwingen'],
  ['esc-ns-pendulum', 'grd-supine-retention', 'Open Guard einsetzen', 'Schienbein über die Brust fädeln'],
  ['esc-ns-pendulum', 'pos-turtle-bottom', 'In Turtle rollen', 'Hals beim Drehen schützen'],

  // Scarf Hold (Bottom)
  ['pos-kesa-bottom', 'esc-kesa-bridge', 'Brücken-Roll-Reversal', 'Hüfte nah ranlaufen & überbrücken'],
  ['pos-kesa-bottom', 'esc-kesa-backdoor', 'Back-Door-Escape', 'Eingeklemmten Ellbogen zur Matte bringen'],

  ['esc-kesa-bridge', 'pos-side-control-top', 'In Side Control Top landen', 'Brücken-Reversal vollenden'],
  ['esc-kesa-bridge', 'pos-mount-top', 'Direkt in Mount rollen', 'Schwung trägt vollständig rüber'],

  ['esc-kesa-backdoor', 'pos-back-offense', 'Back Control nehmen', 'Hinter den Headlock schlüpfen'],
  ['esc-kesa-backdoor', 'pos-turtle-top', 'Turtle Top verfolgen', 'Gegner dreht sich auf den Bauch'],

  // Turtle (Bottom)
  ['pos-turtle-bottom', 'esc-granby', 'Granby Roll', 'Gegner schwebt oben ohne Seatbelt'],
  ['pos-turtle-bottom', 'esc-sit-out', 'Sit-Out / Switch', 'Handgelenk kontrollieren & Hüfte durchschießen'],
  ['pos-turtle-bottom', 'grd-half', 'Half Guard pullen', 'Nahes Bein innen einfädeln'],

  ['esc-granby', 'grd-supine-retention', 'Open Guard zurückholen', 'Hüfte über Schultern ausrichten'],
  ['esc-granby', 'grd-half', 'Half Guard fangen', 'Nachziehendes Bein klemmen'],
  ['esc-granby', 'grd-inverted', 'In Inverted Guard pausieren', 'Gegner steigt um Beine herum'],

  ['esc-sit-out', 'ctl-front-headlock', 'In Front Headlock drehen', 'Schultern vor gegnerische Brust bringen'],
  ['esc-sit-out', 'pos-side-control-top', 'Direkt in Oberlage wechseln', 'Gegnerische Hüfte sauber klären'],
  ['esc-sit-out', 'pos-standing', 'Wieder aufstehen', 'Sauber lösen'],

  // Back Taken (Defense)
  ['pos-back-defense', 'esc-back-shoulders', 'Schultern zur Matte', '2-gegen-1 am Würgearm + Hook klären'],
  ['esc-back-shoulders', 'pos-half-guard-top', 'In Top Half drehen', 'Unteren Hook lösen & Brust runterdrehen'],
  ['esc-back-shoulders', 'pos-open-guard-top', 'Befreiung ins Top Passing', 'Beide Hooks sauber klären'],
  ['esc-back-shoulders', 'grd-closed', 'Closed Guard sichern', 'Gegner folgt in die Guard'],

  // Guard Retention & Submission Defense Recoveries
  ['esc-guard-retention', 'grd-supine-retention', '4-Point Guard zurücksetzen', 'High-Leg Pummel richtet Hüfte aus'],
  ['esc-guard-retention', 'grd-kguard', 'Konter in K-Guard', 'Bein hinter Knie des Passers fädeln'],
  ['esc-guard-retention', 'grd-dlr', 'DLR-Hook fangen', 'Außenhook wieder etablieren'],

  ['esc-heel-slip', 'pass-leg-drag', 'Konter-Leg-Drag', 'Knie freidrücken & Bein ablegen'],
  ['esc-heel-slip', 'ctl-headquarters', 'Aufstehen ins HQ', 'Knielinie sauber klären'],
  ['esc-heel-slip', 'pos-open-guard-top', 'Ins Passing lösen', 'Hüftfuß abstreifen & aufstehen'],

  ['esc-running-heel', 'pos-open-guard-top', 'Freispinnen ins Passing', 'Knielinie sicher befreien'],
  ['esc-running-heel', 'pos-standing', 'Im Stand lösen', 'Von der Hüfte freikicken'],

  ['esc-hitchhiker', 'pos-side-control-top', 'In Side Control wandern', 'Ellbogen an Hüfte vorbeiführen'],
  ['esc-hitchhiker', 'pos-open-guard-top', 'Top Passing sichern', 'Gegner holt Guard zurück'],

  ['esc-triangle-stack', 'pass-double-under', 'Direkter Stack Pass', 'Knöchel mit Haltung aufsprengen'],
  ['esc-triangle-stack', 'pos-open-guard-top', 'Zurücktreten ins Passing', 'Kopf sauber befreien'],

  ['esc-kimura-defense', 'pos-side-control-top', 'Konter in Side Control', 'Gegner überdreht die Rolle'],
  ['esc-kimura-defense', 'sub-armbar-guard', 'Konter-Armbar', 'Bei Kimura über den Kopf steigen'],

  ['esc-guillotine-counter', 'pos-side-control-top', 'Sichere Seite fixieren', 'Über Beine springen & Schulter drücken'],
  ['esc-guillotine-counter', 'sub-von-flue', 'Von Flue Choke schließen', 'Gegner lässt Kopf nicht los'],
];
