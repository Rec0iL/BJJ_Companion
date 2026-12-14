export interface NodeDetailsDe {
  cues: string[];
  mistakes: string[];
}

export const BJJ_DETAILS_DE_PART1: Record<string, NodeDetailsDe> = {
  // =========================================================================
  // 1. CORE POSITIONS & PINS
  // =========================================================================
  'pos-standing': {
    cues: [
      'Athletischer, leicht versetzter Stand mit eng an den Rippen anliegenden Ellbogen',
      'Mit Kopf und Händen führen, um den Innenraum zu verweigern',
      'Innengriffe (Inside Ties) oder primäre Gi-Griffe sichern, bevor du zum Takedown ansetzt',
    ],
    mistakes: [
      'Aufrecht mit durchgestreckten Beinen und überkreuzten Füßen stehen',
      'Mit der hinteren Hand vorgreifen und dabei das vordere Bein freigeben',
    ],
  },
  'pos-open-guard-top': {
    cues: [
      'Knöchel, Hosenbeine oder den Innenraum kontrollieren, bevor du hineintrittst',
      'Ellbogen innerhalb der eigenen Knie halten, um Underhooks und Bein-Entries zu verhindern',
      'Schnelle Außen-Passes mit druckvollen Innen-Entries kombinieren',
    ],
    mistakes: [
      'Oberkörper über die Hüfte nach vorn lehnen, ohne die Füße des Gegners zu kontrollieren',
      'Blind zwischen die Beine treten und direkt in SLX oder Ashi Garami laufen',
    ],
  },
  'pos-closed-guard-top': {
    cues: [
      'Wirbelsäule aufrichten, Hüfte nach hinten absenken, Ellbogen eng an die Rippen drücken',
      'Entweder beide Hände drinnen oder beide draußen – niemals einen Arm isolieren lassen',
      'Bizeps oder Brustbein kontrollieren, bevor du zum Öffnen der Guard aufstehst',
    ],
    mistakes: [
      'Die Hände neben dem Kopf des Gegners auf der Matte abstützen',
      'Innerhalb der Closed Guard um den Hals greifen, um einen Choke zu versuchen',
    ],
  },
  'pos-half-guard-top': {
    cues: [
      'Crossface und fernen Underhook erkämpfen, um die Schultern des Gegners flach auf die Matte zu drücken',
      'Hüfte schwer absenken, um Knee Shield und Underhook zu neutralisieren',
      'Tripod-Druck aufbauen oder die Knielinie befreien, um das Bein zu lösen',
    ],
    mistakes: [
      'Dem Gegner den unteren Underhook überlassen und ihn auf die Seite drehen lassen',
      'Hoch auf den Knien bleiben, ohne die nahe Hüfte festzupinnen',
    ],
  },
  'pos-side-control-top': {
    cues: [
      'Schulterdruck quer über die Kieferlinie (Shoulder of Justice), um den Kopf wegzudrehen',
      'Nahe Hüfte mit Knie oder Ellbogen blockieren, um Knee-Elbow-Escapes zu verhindern',
      'Über die Zehenspitzen Druck geben statt das Gewicht auf den Knien abzulegen',
    ],
    mistakes: [
      'Zulassen, dass der untere Spieler beide Unterarm-Frames an Hals und Hüfte setzt',
      'Das Gewicht zu weit über den Oberkörper verlagern und über die Brücke gerollt werden',
    ],
  },
  'pos-side-control-bottom': {
    cues: [
      'Beide Ellbogen eng halten (T-Rex-Arme), bevor du Frames an Hals und Hüfte aufbaust',
      'Niemals komplett flach liegen – leicht auf die nahe Hüfte drehen',
      'Brücken, um Raum zu schaffen, dann shrimpen und das untere Knie dazwischenschieben',
    ],
    mistakes: [
      'Den fernen Arm gerade nach oben strecken (schenkt Americana, Kimura oder Armbar)',
      'Gerade nach oben gegen die Brust drücken statt zu framen und zu shrimpen',
    ],
  },
  'pos-kob-top': {
    cues: [
      'Schienbein diagonal über den Oberkörper legen, äußeres Bein breit wie einen Ständer abstützen',
      'Am fernen Kragen, an der Schulter oder am Arm hochziehen, um den Druck nach unten zu verstärken',
      'Fließend in Mount, Far-Side Armbar oder die gegenüberliegende Side Control wechseln, sobald das Knie weggedrückt wird',
    ],
    mistakes: [
      'Gewicht auf dem abgestützten Fuß abstellen, statt aktiv durch das Knie Druck zu geben',
      'Das Schienbein senkrecht stehen lassen, sodass der Gegner einen Single Leg oder Knöchel greifen kann',
    ],
  },
  'pos-kob-bottom': {
    cues: [
      'Das Knie mit der unteren Hand wegschieben, während der obere Ellbogen eng an den Rippen bleibt',
      'Kraftvoll weg-shrimpen, um das Knie in die Half Guard oder Open Guard abgleiten zu lassen',
      'Den nahen Arm vor Spinning Armbars schützen, wann immer du gegen das Knie drückst',
    ],
    mistakes: [
      'Beide Arme gestreckt zum Wegdrücken des Knies einsetzen (lädt zur Far-Side Armbar ein)',
      'Flach wegdrehen, ohne den Rücken zu schützen',
    ],
  },
  'pos-north-south-top': {
    cues: [
      'Rippen schwer auf dem Brustbein des Gegners ablegen und Ellbogen ausstellen, um die Schultern zu pinnen',
      'Innenraum an den Bizeps kontrollieren, damit der Gegner keine Frames an deiner Hüfte setzen kann',
      'Mit der Hüfte herumwandern, um einen Arm in der Kimura Trap zu isolieren',
    ],
    mistakes: [
      'Die Hüfte zu hoch halten, sodass der Gegner invertieren oder ein Bein fangen kann',
      'Zu viel Raum lassen, damit der Gegner seine Knie zu den Ellbogen ziehen kann',
    ],
  },
  'pos-north-south-bottom': {
    cues: [
      'Ellbogen eng an den Rippen halten, um Kimura-Griffe zu verhindern',
      'Hüfte oder Bizeps framen und die Beine pendeln, um auf eine Seite zu drehen',
      'Vor dem Drehen den Hals gegen den North-South Choke schützen',
    ],
    mistakes: [
      'Hinter den Rücken des Gegners greifen (schenkt eine leichte Kimura oder Armbar)',
      'Das Kinn beim flachen Drehen anheben und den Hals öffnen',
    ],
  },
  'pos-mount-top': {
    cues: [
      'Grapevines oder Skydiving-Base nutzen, um erste Brücken zu neutralisieren',
      'Knie bis in die Achselhöhlen hocharbeiten (High Mount), indem du die Ellbogen über den Kopf schiebst',
      'Crossface-Druck mit Underhooks kombinieren, um Arm Triangle, Rücken oder S-Mount zu öffnen',
    ],
    mistakes: [
      'Zu weit hinten auf der Hüfte sitzen, wo der Gegner leicht einen Arm einklemmen und brücken kann',
      'Die eigenen Knöchel unter den Beinen des Gegners überkreuzen (Gefahr für Ankle Lock oder Sweep)',
    ],
  },
  'pos-mount-bottom': {
    cues: [
      'Ellbogen eng innerhalb der Knie halten, um das Hochklettern in die High Mount zu verhindern',
      'Brücken genau dann timen, wenn sich das Gewicht nach vorn verlagert oder ein Arm fixiert ist',
      'Auf eine Hüfte drehen, um einen Keil für den Elbow-Knee Escape zu schaffen',
    ],
    mistakes: [
      'Die Arme gerade nach oben strecken, um den Gegner wegzudrücken (sofortige Armbar)',
      'Gerade nach oben brücken, ohne vorher einen Stützpunkt (Post) zu blockieren',
    ],
  },
  'pos-back-offense': {
    cues: [
      'Zur Underhook-Seite (starke Seite) fallen oder einen Arm mit dem Straight-Jacket-System festsetzen',
      'Kopf eng am Ohr des Gegners auf der Seite des Würgearms halten, um Back-to-Mat-Escapes zu verhindern',
      'Erst den Handkampf dominieren (2-gegen-1 Handgelenksfallen), bevor du den Choke erzwingst',
    ],
    mistakes: [
      'Die eigenen Knöchel vor der Hüfte des Gegners überkreuzen (sofortiger Ankle Lock)',
      'Auf die Overhook-Seite fallen, ohne den verteidigenden Arm zu kontrollieren',
    ],
  },
  'pos-back-defense': {
    cues: [
      'Sofort mit beiden Händen Handgelenk oder Hand des Würgearms kontrollieren und das Kinn einziehen',
      'Daran arbeiten, Kopf und Schultern auf der Underhook-Seite flach auf die Matte zu bringen',
      'Den unteren Hook mit Ferse oder Hand abstreifen, sobald die Schultern auf der Matte liegen',
    ],
    mistakes: [
      'An den Hooks des Gegners zerren, während der Würgearm am Hals ignoriert wird',
      'Beim hektischen Rollen das Kinn anheben und den Hals freigeben',
    ],
  },
  'pos-turtle-top': {
    cues: [
      'Brust schwer hinter der Schulterlinie des Gegners halten, damit du nicht nach vorn abgerollt wirst',
      'Nahe Hüfte sowie fernes Handgelenk oder Kragen kontrollieren, bevor du nach Hooks suchst',
      'Seatbelt, Spiral Ride oder Power Half nutzen, um den Raum zwischen Ellbogen und Knien zu öffnen',
    ],
    mistakes: [
      'Zu hoch über den Kopf des Gegners klettern und nach vorn gekippt werden',
      'Blind Hooks hineinzwingen, ohne vorher die Struktur des Gegners zu brechen',
    ],
  },
  'pos-turtle-bottom': {
    cues: [
      'Ellbogen eng an den Knien, Kinn eingezogen, Hände schützen Hals und Kragen',
      'Aktiv auf den Zehenspitzen bleiben, statt passiv auf den Fersen zu sitzen',
      'Explosiv in Guard-Recovery, Sit-Out oder Granby Roll gehen, bevor die Hooks sitzen',
    ],
    mistakes: [
      'Große Lücken zwischen Ellbogen und Knien für Hooks oder Seatbelt offenlassen',
      'Statisch verharren, bis der Gegner einen engen Seatbelt oder Crucifix schließt',
    ],
  },
  'pos-kesa-top': {
    cues: [
      'Den eingeklemmten nahen Ellbogen des Gegners fest von der Matte weg in deine Rippen ziehen',
      'Gewicht auf die unteren Rippen des Gegners setzen – nicht flach auf dem eigenen Gesäß sitzen',
      'Den Kopf tief halten, um Back Takes zu verhindern',
    ],
    mistakes: [
      'Zulassen, dass der Gegner den eingeklemmten Ellbogen zur Matte zieht und deinen Rücken nimmt',
      'Zu hoch am Kopf des Gegners sitzen, wo er dich direkt über die Brücke rollen kann',
    ],
  },
  'pos-kesa-bottom': {
    cues: [
      'Mit dem freien Arm Hüfte oder Hals framen, statt planlos ins Leere zu greifen',
      'Mit der Hüfte eng an die Seite des Gegners heranlaufen, um ihn für eine Brücken-Rolle aufzuladen',
      'Den eingeklemmten Ellbogen Richtung Matte arbeiten, um nach hinten herauszuschlüpfen',
    ],
    mistakes: [
      'In Panik gerade wegziehen (verstärkt nur den Brustdruck)',
      'Den eingeklemmten Arm locker liegen lassen und eine Americana oder einen Bein-Armhebel riskieren',
    ],
  },

  // =========================================================================
  // 2. GUARD SYSTEMS (Bottom Perspective)
  // =========================================================================
  'grd-closed': {
    cues: [
      'Haltung permanent brechen, indem du die Knie zur Brust ziehst und gleichzeitig Kragen oder Kopf ziehst',
      'Mit Hüft-Escapes Winkel schaffen, statt flach auf der Wirbelsäule anzugreifen',
      'Einen Arm über deine Mittellinie ziehen, um Back Takes und Armbars vorzubereiten',
    ],
    mistakes: [
      'Flach liegen bleiben und den oberen Spieler eine aufrechte Haltung aufbauen lassen',
      'Die Knöchel noch geschlossen halten, wenn der Gegner aufsteht, statt in eine Open Guard zu wechseln',
    ],
  },
  'grd-high-closed': {
    cues: [
      'Knie eng über dem oberen Rücken und der Schulterlinie des Gegners zusammendrücken',
      'Die Schulterklemme (Shoulder Clamp) nutzen, um den Arm über die Mittellinie einzuklemmen',
      'Armbar, Triangle und Omoplata nahtlos aneinanderketten',
    ],
    mistakes: [
      'Die Knöchel unter die Schulterblätter abrutschen lassen, bevor der Winkel geschnitten ist',
      'Die Haltung und Gegenwehr des freien Arms ignorieren',
    ],
  },
  'grd-rubber': {
    cues: [
      'Erst einen scharfen Hüftwinkel schneiden, bevor du das Schienbein über den Rücken ziehst, um dein Knie zu schützen',
      'Das Schienbein umarmen – nicht am Fuß ziehen –, um seitlichen Druck aufs Knie (LCL) zu vermeiden',
      'Die eingeklemmte Hand zur Matte räumen, um in Dead Orchard, Omoplata oder Gogoplata einzusteigen',
    ],
    mistakes: [
      'Flach auf dem Rücken liegend am eigenen Fuß ziehen (Verletzungsrisiko fürs Knie)',
      'In Mission Control stehen bleiben, ohne die Griffe weiterzuentwickeln',
    ],
  },
  'grd-williams': {
    cues: [
      'Scharf auf die Overhook-Seite heraus-shrimpen und das Knie hinter der Schulter des Gegners einklemmen',
      'Mit dem freien Unterarm Kieferlinie oder Hals framen, um ein Stacken zu verhindern',
      'Aus den Haltungsreaktionen heraus Omoplata, Triangle sowie Kimura oder Mir Lock androhen',
    ],
    mistakes: [
      'Ohne Hals-Frame flach auf den Rücken gedrückt werden',
      'Am Ellbogen zu viel Spielraum lassen, sodass der Overhook-Arm herausgezogen wird',
    ],
  },
  'grd-open-seated': {
    cues: [
      'Kopf vor der Hüfte halten – niemals vorschnell nach hinten auf die Hände lehnen',
      'Aktiv im Handkampf arbeiten, um Kopfkontrolle zu verhindern und Kragen- oder Handgelenksgriffe zu gewinnen',
      'Mit einer Hand auf der Matte als Stütze (Tripod Post) drehen und den Winkeln des Passers folgen',
    ],
    mistakes: [
      'Mit den Schultern hinter der Hüfte sitzen (leicht flach auf den Rücken zu schieben)',
      'Wild nach den Knöcheln greifen und dabei den Kopf für Snapdowns freigeben',
    ],
  },
  'grd-supine-retention': {
    cues: [
      'Vier Kontaktpunkte (Hände und Füße) aktiv am Passer halten',
      'Knie eng zur Brust gezogen halten, um Chest-to-Chest-Raum im Inneren zu blockieren',
      'Sofort in DLR, K-Guard, SLX oder Collar-Sleeve weiterleiten',
    ],
    mistakes: [
      'Die Füße passiv und ohne Kontakt zum Körper des Gegners hängen lassen',
      'Zulassen, dass beide Beine auf eine Seite gedrückt werden (Leg Drag oder Toreando)',
    ],
  },
  'grd-half': {
    cues: [
      'Auf der Seite bleiben – niemals akzeptieren, mit einem Crossface flachgedrückt zu werden',
      'Mit der oberen Hand den Hals schützen, während du den tiefen Underhook erkämpfst',
      'Knie eng um den eingeklemmten Oberschenkel und die Knielinie des Gegners zusammenpressen',
    ],
    mistakes: [
      'Flach auf dem Rücken liegen und den Hals des Gegners umklammern (ermöglicht einen leichten Crossface-Pass)',
      'Den Underhook flach an der Taille lassen, statt hochzuklettern oder tief abzutauchen',
    ],
  },
  'grd-knee-shield': {
    cues: [
      'Den Knee Shield mit einem starken Bizeps- oder Schulter-Frame kombinieren, um das Crossface zu stoppen',
      'Unteren Knöchel über dem eingeklemmten Bein einklemmen, um Backsteps zu verhindern',
      'Sobald der Gegner Druck nach vorn gibt, in Underhook, Kimura Trap oder John Wayne Sweep gehen',
    ],
    mistakes: [
      'Das Knie gerade nach oben zeigen lassen, statt es diagonal über den Oberkörper anzuwinkeln',
      'Zulassen, dass der obere Spieler die Knielinie in einen Smash Pass zusammendrückt',
    ],
  },
  'grd-coyote': {
    cues: [
      'Das äußere Knie nach innen drehen, um das eingeklemmte Knie des Gegners Richtung Matte zu hebeln',
      'Über den Ellbogen auf die Hand hochbauen und den Kopf eng an der Brust des Gegners kleben lassen',
      'Auf die Whizzer-Reaktion mit Knee Tap, Roll-Under (Plan B) oder Back Take reagieren',
    ],
    mistakes: [
      'Zulassen, dass ein schwerer Whizzer deinen Kopf zurück auf die Matte drückt',
      'Zu weit über den Rücken greifen, statt die ferne Hüfte oder den Oberschenkel zu fassen',
    ],
  },
  'grd-deep-half': {
    cues: [
      'Den nahen Arm eng am Oberschenkel des Gegners verstecken, damit keine Kimura angesetzt werden kann',
      'Knie fest um das Standbein klemmen und kompakt auf der Seite eingerollt bleiben',
      'Nach vorn oder hinten aus dem Gleichgewicht bringen für Homer Simpson, Old School oder Waiter Sweep',
    ],
    mistakes: [
      'Den oberen Arm offen für eine Kimura oder Darce liegen lassen',
      'Flach unter der Hüfte liegen, ohne das Gewicht des Gegners auf dich aufzuladen',
    ],
  },
  'grd-lockdown': {
    cues: [
      'Mit dem Whip-Up (Beine kraftvoll wegstrecken) das Gewicht des Gegners von deiner Brust ziehen',
      'Sofort nach doppelten Underhooks greifen, sobald der Gegner langgestreckt ist',
      'Unter das ferne Bein für den Electric Chair abtauchen, wenn der Gegner breit abstützt',
    ],
    mistakes: [
      'Den Lockdown statisch halten, ohne den Whip-Up zu nutzen oder Underhooks zu erkämpfen',
      'Den Kopf gegen Ezekiel- oder Darce-Setups ungeschützt lassen',
    ],
  },
  'grd-half-butterfly': {
    cues: [
      'Den oberen Fuß als aktiven, klebrigen Butterfly-Hook an der Oberschenkelinnenseite einsetzen',
      'Mit Shoulder Crunch, Overhook oder Underhook kombinieren, um das Gewicht aufzuladen',
      'Sauber in Single Leg X, Saddle oder Hook Sweep anheben',
    ],
    mistakes: [
      'Zulassen, dass der Passer dein Butterfly-Knie flach auf die Matte drückt',
      'Versuchen anzuheben, während das Gewicht des Gegners noch hinten auf den Fersen ruht',
    ],
  },
  'grd-octopus': {
    cues: [
      'Auf der unteren Hand aufstützen, um Höhe zu gewinnen, während der ferne Arm über den oberen Rücken greift',
      'Das Ohr eng hinter der Schulter des Gegners halten, damit kein erneutes Crossface möglich ist',
      'Bei Vorwärtsdruck in Hip Bump Sweep, Back Take oder Wrestle-Up übergehen',
    ],
    mistakes: [
      'Den Kopf vor die Brust des Gegners sinken lassen (lädt zu Guillotine oder Darce ein)',
      'Auf dem Ellbogen zusammengesackt bleiben, statt Höhe aufzubauen',
    ],
  },
  'grd-butterfly': {
    cues: [
      'Kopf tiefer als das Kinn des Gegners halten und leicht nach vorn lehnen',
      'Innenposition mit den Armen gewinnen (Underhook, 2-gegen-1 oder Shoulder Crunch)',
      'Bei Hook Sweeps auf die Schulter fallen – nicht gerade nach hinten auf den Rücken',
    ],
    mistakes: [
      'Zulassen, dass der Passer deine Schultern flach auf die Matte drückt (Body-Lock-Gefahr)',
      'Die Füße passiv hängen lassen, statt aktiv an den Oberschenkelinnenseiten einzuhaken',
    ],
  },
  'grd-shin-to-shin': {
    cues: [
      'Den Arm eng hinter Knie und Wade des Gegners schließen und die Stirn an sein Knie kleben',
      'Kompakt bleiben, damit er das Bein nicht freikicken oder einen Backstep machen kann',
      'Auf die äußere Hüfte kippen und das Schienbein anheben, um direkt in Single Leg X darunterzuschießen',
    ],
    mistakes: [
      'Raum zwischen deiner Brust und dem Knie des Gegners lassen (ermöglicht einen Knee Cut)',
      'Gerade nach hinten fallen, statt diagonal zu kippen und sein Gewicht aufzuladen',
    ],
  },
  'grd-dlr': {
    cues: [
      'Auf der DLR-Hüfte angewinkelt bleiben – mit aktivem Knöchelgriff und klebrigem Außen-Hook',
      'Den freien Fuß an der fernen Hüfte oder am Bizeps nutzen, um Distanz zu halten und zu stören',
      'Sobald sich das Gewicht verlagert, in Berimbolo, X-Guard oder Overhead Sweep wechseln',
    ],
    mistakes: [
      'Zulassen, dass der Passer deinen freien Fuß kontrolliert und direkt in Headquarters eintritt',
      'Flach liegen mit einem zu flachen DLR-Hook, der leicht per Knee Cut gepasst wird',
    ],
  },
  'grd-rdlr': {
    cues: [
      'Ferne Hüfte oder Schulter mit dem freien Fuß framen, um den Knee Slide zu blockieren',
      'Den eingeklemmten Knöchel fest umfassen und die Knie geschützt halten',
      'Fließend in Kiss of the Dragon invertieren oder in K-Guard bzw. Shin-to-Shin wechseln',
    ],
    mistakes: [
      'Zulassen, dass der Passer sein Knie an deinem inneren Schienbein vorbei auf die Matte bringt',
      'Den Crossface-Griff des Gegners ignorieren, während du nach Inversionen suchst',
    ],
  },
  'grd-slx': {
    cues: [
      'Knie eng zusammenpressen und die Hüfte nach oben drücken, um die Base des Gegners zu brechen',
      'Den Fuß an der Hüfte aktiv halten – Ferse tief verankern –, damit er nicht abgestreift wird',
      'Technical Standup Sweep, Übergang in die X-Guard und Straight Ankle Lock kombinieren',
    ],
    mistakes: [
      'Die Hüfte tief auf der Matte lassen und die Knie nach außen öffnen',
      'Zulassen, dass der Gegner den Fuß von der Hüfte löst und direkt in den Leg Drag drückt',
    ],
  },
  'grd-xguard': {
    cues: [
      'Den Fuß des Gegners hoch auf deiner Schulter fixieren und ihn mit beiden Hooks langstrecken',
      'Den fernen Knöchel oder das Hosenbein kontrollieren, damit er nicht zurücktreten kann',
      'Technical Standup, Backwards Overhead Sweep oder Saddle-Entries nutzen',
    ],
    mistakes: [
      'Die Spannung in den Hooks verlieren, sodass der Gegner sein Gewicht auf deine Brust fallen lässt',
      'Zulassen, dass er den Fuß von deiner Schulter wieder auf die Matte stellt',
    ],
  },
  'grd-kguard': {
    cues: [
      'Hüfte im 90-Grad-Winkel darunterdrehen, wobei das obere Schienbein hinter seinem Knie einhakt',
      'Das ferne Knie oder die nahe Ferse kontrollieren und dabei den eigenen Kopf schützen',
      'Direkt in Backside 50/50 (No-Gi) oder den Matrix Back Take (Gi/No-Gi) eindrehen',
    ],
    mistakes: [
      'Das K-Bein gerade ausstrecken, ohne unter die Base des Gegners zu schöpfen',
      'Parallel zum Gegner liegen bleiben, wo er einen Backstep machen oder deine Knie zusammenpressen kann',
    ],
  },
  'grd-collar-sleeve': {
    cues: [
      'Zur Ärmelseite angewinkelt bleiben und mit dem Fuß am Bizeps die Haltung des Gegners strecken',
      'Unerbittlich am Cross-Collar ziehen, um sein Gewicht nach vorn auf die Zehen zu zwingen',
      'Triangle, Omoplata sowie Tripod- und Balloon Sweeps ständig im Wechsel androhen',
    ],
    mistakes: [
      'Flach auf dem Rücken liegen und beide Füße passiv auf der Hüfte ruhen lassen',
      'Am Ärmel festhalten, ohne mit dem Kragengriff aktiv die Haltung zu brechen',
    ],
  },
  'grd-spider': {
    cues: [
      'Konstante Spannung zwischen ziehenden Händen und drückenden Beinen halten (Push-Pull)',
      'Die Hüfte von Seite zu Seite bewegen, um das Gleichgewicht zu stören, statt gerade liegen zu bleiben',
      'Fließend in Lasso, DLR oder Triangle wechseln, sobald ein Fuß abgestreift wird',
    ],
    mistakes: [
      'Beide Beine gleichzeitig komplett durchstrecken (ermöglicht einen einfachen Toreando)',
      'Schwache Ärmelgriffe, die beim ersten Auskreisen gelöst werden',
    ],
  },
  'grd-lasso': {
    cues: [
      'Den Fuß tief über Rücken und Rippen des Gegners einfädeln und auf die Lasso-Hüfte drehen',
      'Den Ärmel eng an den eigenen Bauch ziehen, damit der Gegner den Ellbogen nicht zurückziehen kann',
      'Lasso Sweep, Omoplata sowie Bicep Slicer und Triangle-Übergänge kombinieren',
    ],
    mistakes: [
      'Das Lasso zu flach ansetzen und platt auf dem Rücken liegen (leicht über die freie Seite zu passen)',
      'Vergessen, den freien Arm oder das freie Bein des Gegners zu kontrollieren',
    ],
  },
  'grd-worm': {
    cues: [
      'Den fernen Lapel früh lösen und eng hinter dem Knie an die äußere Hand übergeben',
      'Dauerhafte Spannung auf dem Lapel halten, damit der Gegner nicht per Backstep entkommt',
      'Den Gegner zum Hinsetzen oder Lehnen zwingen für Ringworm Sweep, Back Take oder Squid-Übergänge',
    ],
    mistakes: [
      'Zu viel Spiel im Lapel lassen, sodass der Gegner einfach über dein Bein steigen kann',
      'Die eigene Struktur vernachlässigen und den Oberkörper zusammendrücken lassen',
    ],
  },
  'grd-5050': {
    cues: [
      'Die eigene Ferse sicher am Oberschenkel des Gegners verstecken, bevor du seine Ferse jagst',
      'Den Kampf um die innere Ferse gewinnen oder über Cross-Lapel-/Hosenkontrolle zuerst hochkommen',
      'In Backside 50/50 oder Saddle wechseln, sobald der Gegner seine Ferse versteckt',
    ],
    mistakes: [
      'Unachtsam die eigene Ferse freigeben, während du nach seiner greifst',
      'Passiv zurücksitzen und das Sweep- oder Come-Up-Duell nach Punkten verlieren',
    ],
  },
  'grd-inverted': {
    cues: [
      'Das Gewicht konsequent auf den Schulterblättern tragen – niemals auf Schädeldecke oder Nacken',
      'Die Hüfte des Gegners permanent mit aktiven Hooks sowie Griffen an Knöcheln oder Hose verfolgen',
      'Saddle, Kneebar oder Berimbolo angreifen, bevor der Gegner deine Hüfte flach stackt',
    ],
    mistakes: [
      'Unter schwerem Druck von oben über den Nacken abrollen',
      'Ziellos invertieren, ohne Griffe an Beinen oder Hüfte des Gegners zu haben',
    ],
  },

  // =========================================================================
  // 3. CONTROLS & ENTANGLEMENTS
  // =========================================================================
  'ctl-clinch': {
    cues: [
      'Stirn an der Schläfe des Gegners halten und Inside-Ties an Bizeps und Handgelenken gewinnen',
      'Rhythmisch ziehen und snappen, um sein Gewicht auf Fersen oder Zehen zu zwingen',
      'Niemals mit ausgestelltem Ellbogen oben drübergreifen (lädt zu Underhook oder Body Lock ein)',
    ],
    mistakes: [
      'Mit gestreckten Armen schwer im Nacken des Gegners hängen',
      'Parallel stehend in Fußfeger oder Hüftwürfe hineinlaufen',
    ],
  },
  'ctl-rear-body-lock': {
    cues: [
      'Brust fest an die Wirbelsäule des Gegners kleben und Hände eng oberhalb des Beckenkamms schließen',
      'Die eigene Hüfte tiefer als seine halten, um Kimura-Angriffe oder Standing Switches zu verhindern',
      'Den Gegner per Mat Return oder Tani Otoshi auf die Hüfte zu Boden bringen',
    ],
    mistakes: [
      'Raum an der Hüfte lassen, sodass er sich eindrehen oder einen Kimura-Griff fangen kann',
      'Direkt auf den Rücken springen, ohne die Hooks sicher zu etablieren',
    ],
  },
  'ctl-headquarters': {
    cues: [
      'Das Gewicht schwer auf der Ferse des eingeklemmten Beins absitzen, um jede Elevation zu stoppen',
      'Knie eng um den Oberschenkel des Gegners pressen und inneres Knie oder Kragen kontrollieren',
      'Den Hüftwinkel lesen und Knee Cut, Smash Pass oder Long Step aneinanderketten',
    ],
    mistakes: [
      'Zu aufrecht stehen und den Gegner in Shin-to-Shin oder X-Guard schlüpfen lassen',
      'Dem Gegner einen Underhook gewähren, bevor die ferne Hüfte fixiert ist',
    ],
  },
  'ctl-body-lock': {
    cues: [
      'Stirn in Brustbein oder Kinn des Gegners drücken und einen engen Gable Grip um die Taille schließen',
      'Hüfte tief absenken und per Tripod Druck geben, um Butterfly-Hooks auszuschalten, bevor du über ein Schienbein steigst',
      'Beine nacheinander über die Knielinie in die Half Guard oder Mount arbeiten',
    ],
    mistakes: [
      'Den Kopf nach außen abrutschen lassen (lädt zu Guillotine oder Sumi Gaeshi ein)',
      'Raum lassen, damit der Gegner eine Kimura greift oder mit doppelten Hooks anhebt',
    ],
  },
  'ctl-front-headlock': {
    cues: [
      'Brust schwer auf den Schulterblättern des Gegners halten, damit er keine Höhe aufbauen kann',
      'Kinn mit engem Ellbogen umfassen (Chinstrap) und gegenüberliegenden Trizeps oder Achsel kontrollieren',
      'Guillotine, Darce, Anaconda und Go-Behind Back Takes kombinieren',
    ],
    mistakes: [
      'Zu tief um den Hals greifen, ohne einen Arm zu kontrollieren (ermöglicht den Peek-Out)',
      'Das Gewicht auf den Knien ablegen, statt aktiv auf den Zehenspitzen zu bleiben',
    ],
  },
  'ctl-kimura-trap': {
    cues: [
      'Daumenlose Monkey Grips eng am Handgelenk und oberhalb des Ellbogens ansetzen',
      'Das fixierte Handgelenk eng an Brust oder Rücken des Gegners drücken, um seine Frame-Kraft zu brechen',
      'Seiner defensiven Rolle direkt in T-Kimura, Rückenkontrolle oder Armbar folgen',
    ],
    mistakes: [
      'Die eigenen Beine beim Rollen unsauber kreuzen und am Ende unten gepinnt landen',
      'Gerade wegziehen, statt die Schulter in einem engen Bogen zu rotieren',
    ],
  },
  'ctl-crucifix': {
    cues: [
      'Mit Figure-Four oder zusammengepressten Knien eng oberhalb des eingeklemmten Ellbogens sichern',
      'Freies Handgelenk oder Ärmel kontrollieren, bevor du One-Arm RNC oder Collar Choke angreifst',
      'Brust eng hinter den Schultern des Gegners halten, damit er sich nicht flachdrehen kann',
    ],
    mistakes: [
      'Den eingeklemmten Ellbogen über deine Knielinie herausrutschen lassen',
      'Zu weit nach dem Choke greifen, ohne den freien Arm zu kontrollieren',
    ],
  },
  'ctl-truck': {
    cues: [
      'Figure-Four eng um das Knie des Gegners schließen und die Hüfte fest an seiner Oberschenkelrückseite halten',
      'Das ferne Schienbein oder den Knöchel kontrollieren, damit er sich nicht zu dir drehen kann',
      'Auf seine Hüftverteidigung mit dem Übergang in die Rückenkontrolle, Calf Slicer oder Twister reagieren',
    ],
    mistakes: [
      'Zulassen, dass er die Knielinie befreit und sich in deine Guard dreht',
      'Den Twister erzwingen, ohne vorher den fernen Arm fixiert zu haben',
    ],
  },
  'ctl-crab-ride': {
    cues: [
      'Beide Hosenbeine oder Hüften kontrollieren und beide Schienbeine hinter seine Knie treiben, um das Gesäß von der Matte zu heben',
      'Eigene Knie nach außen ausstellen, um die Hüftrotation des Gegners zu steuern',
      'Direkt zu Seatbelt und Rückenkontrolle hochklettern oder in den Leg Drag wechseln, falls er schwer absitzt',
    ],
    mistakes: [
      'Zulassen, dass er deine Hooks zusammendrückt und seine Hüfte flach auf der Matte absetzt',
      'Nach dem Oberkörper greifen, bevor die Hüfte kontrolliert ist',
    ],
  },
  'ctl-smount': {
    cues: [
      'Unter Kopf und Schulter schöpfen, damit sich dein Schienbein tief hinter dem Nacken verkeilt',
      'Das Gewicht direkt auf dem Brustbein des Gegners halten – nicht nach hinten auf die Matte absitzen',
      'Den isolierten Arm eng an dir halten, bevor du das obere Bein zur Armbar über den Kopf schwingst',
    ],
    mistakes: [
      'Zu früh nach hinten lehnen, sodass der Gegner seinen Ellbogen zur Matte ziehen kann',
      'Raum unter der Ferse lassen, sodass er brücken und sich eindrehen kann',
    ],
  },
  'ctl-tech-mount': {
    cues: [
      'Das Knie hoch hinter Kopf und Schultern des Gegners schieben, damit er sich nicht wieder flachlegen kann',
      'Gift Wrap oder Seatbelt schließen, um ihn sauber in die Rückenkontrolle zu ziehen',
      'Bow & Arrow, Rear Naked Choke oder Mounted Armbar androhen',
    ],
    mistakes: [
      'Raum zwischen deinem Knie und seinem Rücken lassen, sodass er seine Hüfte durchschieben kann',
      'Den oberen Arm nicht kontrollieren, bevor du zum Rücken wechselst',
    ],
  },
  'ctl-gift-wrap': {
    cues: [
      'Das Handgelenk des Gegners mit deiner fernen Hand fest seitlich an seinen Hals drücken',
      'Mit Brust und freiem Arm Druck geben, um ihn auf die Seite in die Technical Mount zu rollen',
      'Den Handgelenksgriff so lange halten, bis die Hooks im Rücken sicher sitzen',
    ],
    mistakes: [
      'Lustlos das eigene Handgelenk greifen, statt Druck über Hals und Schulter zu halten',
      'Zulassen, dass er seinen Ellbogen wieder an die Rippen zurückzieht',
    ],
  },
  'ctl-saddle': {
    cues: [
      'Enge Figure-Four-Triangle oberhalb der Knielinie schließen und die eigenen Füße sicher verstecken',
      'Das zweite Bein kontrollieren (Cross-Ankle oder Double Trouble), um herausdrehende Escapes zu stoppen',
      'Die Hüfte sauber in die Knielinie brücken, sobald die Ferse freiliegt',
    ],
    mistakes: [
      'Zulassen, dass der Gegner die Knielinie an deiner Hüfte vorbeischiebt, bevor die Ferse gesichert ist',
      'Das freie Bein ignorieren, sodass er einen Backstep machen oder sich freikicken kann',
    ],
  },
  'ctl-outside-ashi': {
    cues: [
      'Knie eng oberhalb seines Knies zusammenpressen und die untere Ferse dicht an seiner Hüfte halten',
      'Fernes Bein oder Hosenbein kontrollieren, damit er nicht aufstehen und dich zusammendrücken kann',
      'In Saddle oder 50/50 wechseln, wenn er die Knielinie befreit oder defensiv den Fuß anwinkelt (Boot)',
    ],
    mistakes: [
      'Die Knie weit geöffnet lassen (ermöglicht sofortiges Herausrutschen der Knielinie)',
      'Versuchen, einen Outside Heel Hook zu finishen, während seine Hüfte noch zu dir zeigt',
    ],
  },
  'ctl-backside-5050': {
    cues: [
      'Hinter der Oberschenkelrückseite des Gegners eingedreht bleiben, damit er deine Beine nicht kontern kann',
      'Sein Knie eng zwischen deinen Oberschenkeln einklemmen und sofort die Ferse schöpfen',
      'In Saddle oder Crab Ride wechseln, wenn er wegrollt, um die Ferse zu befreien',
    ],
    mistakes: [
      'Zu früh zu weit herumrotieren und in eine normale symmetrische 50/50 gelangen',
      'Die Kontrolle über die eingeklemmte Hüfte verlieren, wenn er per Limp-Leg herauszieht',
    ],
  },
  'ctl-wrist-ride': {
    cues: [
      'Das Handgelenk eng am Hüftknochen des Gegners festklemmen und mit der Brust Druck auf seine Schulter geben',
      'Den fixierten Arm nutzen, um ein Abstützen zu verhindern, während du in die Mount schwebst',
      'Sauber in Gift Wrap oder Rückenkontrolle übergehen, sobald er sich wegdreht',
    ],
    mistakes: [
      'Die eingeklemmte Hand freikommen lassen, bevor dein Brustgewicht richtig sitzt',
      'Zu weit nach vorn überstrecken und den Hüftdruck verlieren',
    ],
  },
  'ctl-reverse-scarf': {
    cues: [
      'Nahen Ellbogen mit Hüfte und Rippen eng festpinnen und das Brustgewicht schwer auf dem Brustbein halten',
      'Fernen Arm mit tiefem Underhook oder Head-and-Arm-Griff kontrollieren, damit er nicht hinter dir herausschlüpft',
      'Fließend in die Mount übersteigen oder in Saddle bzw. Kimura fallen, sobald er deine Hüfte framt',
    ],
    mistakes: [
      'Raum hinter deinem Rücken lassen, sodass er heraus-shrimpen und deinen Rücken nehmen kann',
      'Das Gewicht flach auf der eigenen Hüfte ablegen, statt aktiv in seine Brust zu drücken',
    ],
  },
};
