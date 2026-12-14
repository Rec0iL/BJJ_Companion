export interface NodeDeTranslation {
  name: string;
  aliases?: string[];
  description: string;
}

export const BJJ_NODE_DE: Record<string, NodeDeTranslation> = {
  // 1. POSITIONS & PINS
  'pos-standing': {
    name: 'Stand (Neutral)',
    aliases: ['Standkampf', 'Im Stand', 'Neutral'],
    description: 'Neutrale Standposition vor Griffkampf, Würfen, Takedowns oder Guard Pulls.',
  },
  'pos-open-guard-top': {
    name: 'Offene Guard (Oben / Passing)',
    aliases: ['Guard Passen', 'Oben Offene Guard'],
    description: 'Stehend oder kniend vor der offenen Guard des Gegners, um Füße und Knielinien zu überwinden.',
  },
  'pos-closed-guard-top': {
    name: 'In der Geschlossenen Guard (Oben)',
    aliases: ['Oben in Closed Guard', 'Closed Guard öffnen'],
    description: 'Eingeschlossen in der geschlossenen Guard des Gegners; Priorität sind Haltung, sichere Hände und das Öffnen der Beine.',
  },
  'pos-half-guard-top': {
    name: 'Half Guard (Oben)',
    aliases: ['Halb-Guard Oben', 'Halbguard Oben'],
    description: 'Oberlage mit einem eingeklemmten Bein; Kampf um Crossface, fernen Underhook und Hüftkontrolle zum Passen.',
  },
  'pos-side-control-top': {
    name: 'Seitenkontrolle (Oben)',
    aliases: ['Side Control Oben', 'Side Mount', 'Kreuzposition'],
    description: 'Dominante seitliche Oberkörper-Kontrolle, die Schultern und nahe Hüfte des Gegners festpinnt.',
  },
  'pos-side-control-bottom': {
    name: 'Seitenkontrolle (Unten)',
    aliases: ['Unter Seitenkontrolle', 'Side Control Unten'],
    description: 'Unter seitlichem Druck fixiert; Überleben erfordert enge Frames, Halsschutz und Hüft-Shrimps.',
  },
  'pos-kob-top': {
    name: 'Knie auf dem Bauch (Oben)',
    aliases: ['Knee on Belly Oben', 'KOB Oben', 'Knie-Kontrolle'],
    description: 'Dynamische mobile Oberlage mit Schienbeindruck auf dem Brustbein, um Abwehrreaktionen zu erzwingen.',
  },
  'pos-kob-bottom': {
    name: 'Knie auf dem Bauch (Unten)',
    aliases: ['Unter Knee on Belly', 'KOB Unten'],
    description: 'Unter starkem Schienbeindruck; verlangt kontrolliertes Shrimpen mit geschützten Ellbogen gegen Armbars.',
  },
  'pos-north-south-top': {
    name: 'North-South (Oben)',
    aliases: ['Nord-Süd Oben', 'Kopf-zu-Hüfte Pin'],
    description: 'Kopf-zu-Hüfte-Pin, der Brücken neutralisiert und Kimura-, Armbar- sowie North-South-Choke-Ketten öffnet.',
  },
  'pos-north-south-bottom': {
    name: 'North-South (Unten)',
    aliases: ['Nord-Süd Unten', 'Unter North-South'],
    description: 'Kopf-zu-Hüfte fixiert; Befreiung durch Hüft-Frames, Beinpendel oder Übergang in die Turtle.',
  },
  'pos-mount-top': {
    name: 'Mount (Oben)',
    aliases: ['Full Mount Oben', 'Reitsitz'],
    description: 'Dominante Hüftkontrolle über dem Oberkörper, die Beinabwehr ausschaltet und Oberkörper-Dilemmas erzeugt.',
  },
  'pos-mount-bottom': {
    name: 'In der Mount (Unten)',
    aliases: ['Mounted Unten', 'Unter Mount'],
    description: 'Unter der Full Mount fixiert; Fokus auf Ellbogen-Knie-Verbindung, Halsschutz sowie Upa- und Kipping-Escapes.',
  },
  'pos-back-offense': {
    name: 'Rückenkontrolle (Angriff)',
    aliases: ['Back Control', 'Back Mount', 'Rücken', 'Hooks drin'],
    description: 'Höchstwertige Kontrollposition im BJJ: Brust am Rücken mit Seatbelt, Hooks oder Body Triangle.',
  },
  'pos-back-defense': {
    name: 'Rückenkontrolle (Abwehr)',
    aliases: ['Back Taken', 'Rücken verteidigen', 'Gegner im Rücken'],
    description: 'In der Rückenkontrolle des Gegners; Priorität sind 2-gegen-1-Handkampf am Würgearm und Schultern zur Matte.',
  },
  'pos-turtle-top': {
    name: 'Turtle / Bank (Oben)',
    aliases: ['Bankposition Oben', 'Turtle Angriff'],
    description: 'Dominieren eines zusammengerollten Gegners durch Hüft-Breakdown, Hooks, Halsangriffe oder Spiral Ride.',
  },
  'pos-turtle-bottom': {
    name: 'Turtle / Bank (Unten)',
    aliases: ['Bankposition Unten', 'Defensive Bank'],
    description: 'Übergangsposition gegen Pins – niemals verharren, sondern sofort Granby, Sit-Out oder Guard-Recovery nutzen.',
  },
  'pos-kesa-top': {
    name: 'Kesa Gatame / Schärpenhalte (Oben)',
    aliases: ['Scarf Hold Oben', 'Kopfkontrolle'],
    description: 'Aus dem Judo stammender seitlicher Brustdruck-Pin mit Kontrolle über Kopf und nahen Arm.',
  },
  'pos-kesa-bottom': {
    name: 'Kesa Gatame / Schärpenhalte (Unten)',
    aliases: ['Unter Kesa Gatame', 'Unter Kopfkontrolle'],
    description: 'In der Schärpenhalte fixiert; Befreiung durch Heranlaufen für Brücke-Rolle oder Ellbogen-Durchschlüpfen zum Rücken.',
  },

  // 2. GUARDS
  'grd-closed': {
    name: 'Geschlossene Guard',
    aliases: ['Closed Guard', 'Full Guard'],
    description: 'Grundlegende Unterlage mit geschlossenen Beinen um die Hüfte des Gegners zum Haltungsbruch, Sweepen und Submitten.',
  },
  'grd-high-closed': {
    name: 'Hohe Geschlossene Guard',
    aliases: ['High Guard', 'Schulter-Klemme'],
    description: 'Hoch über eine Schulter gekletterte Closed Guard, die Haltung bricht und einen Arm isoliert.',
  },
  'grd-rubber': {
    name: 'Rubber Guard',
    aliases: ['Mission Control', '10th Planet Guard'],
    description: 'Flexible High-Guard-Variante im No-Gi, bei der das eigene Schienbein hoch über den Rücken des Gegners geklemmt wird.',
  },
  'grd-williams': {
    name: 'Williams Guard',
    aliases: ['London Guard', 'Overhook Schulter-Guard'],
    description: 'Overhook-Variante der Closed Guard mit hohem Knie-Schild über der Schulter für Omoplata, Triangle und Schulterhebel.',
  },
  'grd-open-seated': {
    name: 'Sitzende Guard (Seated Guard)',
    aliases: ['Sitzguard', 'Offene Sitzguard'],
    description: 'Aktive aufrechte offene Guard gegen stehende Passer mit Handkampf, Shin-to-Shin und Wrestle-Ups.',
  },
  'grd-supine-retention': {
    name: 'Offene Guard (Rückenlage)',
    aliases: ['Supine Guard', 'Guard Retention', 'Vier-Punkte-Guard'],
    description: 'Offene Guard in Rückenlage mit Füßen an Hüfte/Bizeps und hoher Beinmobilität für Guard-Erhalt und Angriffe.',
  },
  'grd-half': {
    name: 'Half Guard (Unten)',
    aliases: ['Halbguard Unten', 'Halb-Guard', 'Underhook Half'],
    description: 'Ein Bein des Gegners wird zwischen den eigenen Beinen fixiert, während man auf die Seite für Underhook und Sweeps kämpft.',
  },
  'grd-knee-shield': {
    name: 'Knie-Schild / Z-Guard',
    aliases: ['Knee Shield', 'Z-Guard', '93 Guard'],
    description: 'Half-Guard-Rahmen mit dem oberen Schienbein diagonal vor Brust oder Hüfte des Gegners gegen Druck.',
  },
  'grd-coyote': {
    name: 'Coyote Half / Dogfight',
    aliases: ['Dogfight', 'Underhook Half Guard'],
    description: 'Aggressive Underhook-Half-Guard mit Knie-Drehmoment nach innen, um in den Dogfight aufzusteigen.',
  },
  'grd-deep-half': {
    name: 'Deep Half Guard',
    aliases: ['Tiefe Halbguard', 'Deep Half'],
    description: 'Vollständiges Eintauchen unter den Schwerpunkt des Gegners, um Oberdruck zu neutralisieren und zu sweepen.',
  },
  'grd-lockdown': {
    name: 'Lockdown Half Guard',
    aliases: ['Lockdown', '10th Planet Half'],
    description: 'Doppelte Beinverhakung am gefangenen Bein im No-Gi, um die Hüfte des Gegners zu strecken und Underhooks zu öffnen.',
  },
  'grd-half-butterfly': {
    name: 'Half-Butterfly Guard',
    aliases: ['Halb-Schmetterling', 'Butterfly Half'],
    description: 'Hybrid-Guard aus äußerem Half-Guard-Bein und innerem Butterfly-Haken für explosive Hebel-Sweeps und Bein-Einstiege.',
  },
  'grd-octopus': {
    name: 'Octopus Guard',
    aliases: ['Oktopus Guard'],
    description: 'Sitzende Half-Guard-Variante mit Übergreifen hinter den Rücken des Gegners gegen Crossfaces.',
  },
  'grd-butterfly': {
    name: 'Butterfly Guard',
    aliases: ['Schmetterlings-Guard', 'Sitzende Butterfly'],
    description: 'Sitzende Guard mit beiden Füßen als Haken an den Oberschenkelinnenseiten – ideal für Elevation-Sweeps und Leg Entries.',
  },
  'grd-shin-to-shin': {
    name: 'Shin-to-Shin Guard',
    aliases: ['Schienbein-an-Schienbein'],
    description: 'Sitzende Verbindung mit dem Schienbein vor dem vorderen Schienbein eines stehenden Gegners für SLX oder Wrestle-Ups.',
  },
  'grd-dlr': {
    name: 'De La Riva Guard (DLR)',
    aliases: ['DLR', 'De La Riva'],
    description: 'Distanz-Guard mit Außenhaken hinter dem vorderen Knie eines stehenden Gegners sowie Knöchel- und Hüftkontrolle.',
  },
  'grd-rdlr': {
    name: 'Reverse De La Riva (RDLR)',
    aliases: ['RDLR', 'Umgekehrte De La Riva'],
    description: 'Innenhaken-Guard gegen Knee-Cut-Pässe mit Rahmen am fernen Bein und direkter Option auf Kiss of the Dragon.',
  },
  'grd-slx': {
    name: 'Single Leg X (SLX / Ashi Garami)',
    aliases: ['SLX', 'Ashi Garami', 'Standard Ashi'],
    description: 'Grundlegende Unter-Guard und Beinverhakung zur Isolation eines Beins für Sweeps, X-Guard und gerade Fußhebel.',
  },
  'grd-xguard': {
    name: 'X-Guard',
    aliases: ['Volle X-Guard'],
    description: 'Starke Unter-Guard mit gekreuzten Beinhaken um ein stehendes Bein des Gegners zum Ausheben und Sweepen.',
  },
  'grd-kguard': {
    name: 'K-Guard',
    aliases: ['K Guard', 'Matrix Guard'],
    description: 'Moderne Rückenlage-Guard mit hohem Knie hinter dem gegnerischen Knie für Backside 50/50 und Matrix Back Takes.',
  },
  'grd-collar-sleeve': {
    name: 'Collar-Sleeve Guard',
    aliases: ['Kragen-Ärmel Guard'],
    description: 'Klassische Gi-Open-Guard mit Kreuzkragen, Ärmelgriff und aktiven Füßen an Hüfte und Bizeps.',
  },
  'grd-spider': {
    name: 'Spider Guard',
    aliases: ['Spinnen-Guard'],
    description: 'Gi-Distanzguard mit doppelter Ärmelkontrolle und beiden Füßen in den Bizeps des Gegners.',
  },
  'grd-lasso': {
    name: 'Lasso Guard',
    aliases: ['Tiefe Lasso', 'Spider Lasso'],
    description: 'Gi-Open-Guard, bei der ein Bein von außen um den Arm des Gegners gewickelt wird, um Druckpässe zu stoppen.',
  },
  'grd-worm': {
    name: 'Worm / Lapel Guard',
    aliases: ['Lapel Guard', 'Revers-Guard', 'Squid Guard'],
    description: 'Gi-Revers-System, das das gelöste Jackenende unter dem gegnerischen Bein einfädelt und die Basis bindet.',
  },
  'grd-5050': {
    name: '50/50 Guard',
    aliases: ['Fifty-Fifty', '50-50'],
    description: 'Symmetrische Beinverhakung beider Kämpfer – Zentrum für Punktesweeps und Heel-Hook-Duelle.',
  },
  'grd-inverted': {
    name: 'Inverted / Tornado Guard',
    aliases: ['Invertierte Guard', 'Tornado Guard'],
    description: 'Dynamische Überkopf-Guard auf den Schulterblättern zur Pass-Abwehr und für Kneebar-, Triangle- oder Saddle-Angriffe.',
  },

  // 3. CONTROLS & ENTANGLEMENTS
  'ctl-clinch': {
    name: 'Collar Tie / Stand-Clinch',
    aliases: ['Clinch', 'Griffkampf im Stand', 'Nackengriff'],
    description: 'Oberkörper-Griffkampf im Stand für Kopfposition, Innenraum und Gleichgewichtsbrüche vor Takedowns.',
  },
  'ctl-rear-body-lock': {
    name: 'Rear Body Lock (Stand)',
    aliases: ['Hüftklammer von hinten', 'Standing Back Control'],
    description: 'Geschlossener Griff um die gegnerische Hüfte von hinten im Stand für Mat Returns und Back Takes.',
  },
  'ctl-headquarters': {
    name: 'Headquarters (HQ)',
    aliases: ['HQ Position', 'Passing Hub'],
    description: 'Zentrale Passing-Position mit einem Bein zwischen den gegnerischen Beinen zum Festpinnen der Hüfte.',
  },
  'ctl-body-lock': {
    name: 'Body Lock (Passing)',
    aliases: ['Körperklammer Passing'],
    description: 'Moderne Druck-Passing-Kontrolle mit engem Griff um die Taille gegen sitzende und Butterfly-Guards.',
  },
  'ctl-front-headlock': {
    name: 'Front Headlock',
    aliases: ['Vorderer Kopfhaken', 'Sprawl-Kontrolle'],
    description: 'Dominante Oberkörperkontrolle an Kinn und Trizeps nach Snapdown oder Sprawl für Würger und Back Takes.',
  },
  'ctl-kimura-trap': {
    name: 'Kimura-Trap-System',
    aliases: ['T-Kimura', 'Kimura Kontrolle'],
    description: 'Vielseitige Figur-4-Schulterkontrolle aus Ober-, Unterlage und Scrambles für Rücken, Sweeps oder Finishes.',
  },
  'ctl-crucifix': {
    name: 'Crucifix',
    aliases: ['Kruzifix', 'Rücken-Crucifix'],
    description: 'Asymmetrische Rückenkontrolle, bei der ein Arm zwischen den Beinen fixiert wird, um einarmig zu würgen.',
  },
  'ctl-truck': {
    name: 'The Truck',
    aliases: ['Truck Position', 'Twister Kontrolle'],
    description: 'Hüftkontrolle mit Lockdown von hinten/seitlich für Calf Slicer, Banana Split, Twister und Back Control.',
  },
  'ctl-crab-ride': {
    name: 'Crab Ride',
    aliases: ['Berimbolo Hooks', 'Krabbenkontrolle'],
    description: 'Dynamische Hüft-Elevation mit beiden Haken hinter den Knien, um direkt in die Rückenkontrolle aufzusteigen.',
  },
  'ctl-smount': {
    name: 'S-Mount',
    aliases: ['Hohe S-Mount'],
    description: 'Asymmetrische hohe Mount-Kontrolle mit einem Schienbein hinter dem Kopf zur Isolation des nahen Arms.',
  },
  'ctl-tech-mount': {
    name: 'Technical Mount',
    aliases: ['Technische Mount', 'Seitliche Mount'],
    description: 'Übergangs-Mount, wenn der Gegner sich auf die Seite dreht – ideal für Back Take, Bow & Arrow oder Armbar.',
  },
  'ctl-gift-wrap': {
    name: 'Gift Wrap',
    aliases: ['Geschenkgriff', 'Arm-über-Hals Kontrolle'],
    description: 'Starker Griff, der das gegnerische Handgelenk quer vor dem eigenen Hals fixiert und den Rücken öffnet.',
  },
  'ctl-saddle': {
    name: 'The Saddle (411 / Inside Sankaku)',
    aliases: ['411', 'Honey Hole', 'Inside Sankaku', 'Sattel'],
    description: 'Dominanteste Beinhebel-Kontrolle mit Figur-4 über der Knielinie und Kontrolle des zweiten Beins für Inside Heel Hooks.',
  },
  'ctl-outside-ashi': {
    name: 'Outside Ashi Garami',
    aliases: ['Außen-Ashi', 'Outside SLX'],
    description: 'Beinverhakung an der Außenseite des gefangenen Beins für gerade Fußhebel, Toe Holds und Outside Heel Hooks.',
  },
  'ctl-backside-5050': {
    name: 'Backside 50/50',
    aliases: ['Reverse 50/50', 'Lachlan 50/50'],
    description: 'Offensive Beinverhakung aus der K-Guard hinter der Hüfte des Gegners mit sofortigem Inside Heel Hook.',
  },
  'ctl-wrist-ride': {
    name: 'Dagestani Handcuff / Wrist Ride',
    aliases: ['Handgelenks-Ride', 'Handschellen-Kontrolle'],
    description: 'Ringerische Kontrolle, die das ferne Handgelenk unter der Hüfte des Gegners einklemmt für Mount oder Rücken.',
  },
  'ctl-reverse-scarf': {
    name: 'Reverse Scarf Hold (Kuzure Kesa)',
    aliases: ['Umgekehrte Schärpenhalte', 'Hüftwechsel Side'],
    description: 'Seitlicher Pin mit Blick zu den Beinen und tiefem fernen Underhook gegen Knie-Ellbogen-Befreiungen.',
  },

  // 4. TAKEDOWNS
  'td-double-leg': {
    name: 'Double Leg Takedown',
    aliases: ['Beidbeinangriff', 'Double Leg'],
    description: 'Explosiver Ringer-Einstieg an beide Beine mit Ebenenwechsel und Winkelzug zur Matte.',
  },
  'td-single-leg': {
    name: 'Single Leg Takedown',
    aliases: ['Einbeinangriff', 'Single Leg'],
    description: 'Hochprozentiger Ringer-Einstieg an ein Bein mit Kopf innen an der Brust zum Ausheben oder Umlaufen.',
  },
  'td-ankle-pick': {
    name: 'Ankle Pick',
    aliases: ['Knöchelzug', 'Knöchelangriff'],
    description: 'Risikoarmer Takedown: Kopf nach unten schnappen, um Gewicht auf den vorderen Fuß zu laden, und Ferse wegschaufeln.',
  },
  'td-arm-drag': {
    name: 'Arm Drag im Stand',
    aliases: ['Armzug im Stand', 'Arm Drag zum Rücken'],
    description: 'Umlenken des gegnerischen Arms über die Mittellinie, um seitlich hinter die Hüfte in den Rear Body Lock zu ziehen.',
  },
  'td-snapdown': {
    name: 'Snapdown',
    aliases: ['Kopfreißer nach unten'],
    description: 'Dynamischer Zug nach unten an Hinterkopf und Trizeps, um den Gegner auf Hände und Knie in die Front Headlock zu zwingen.',
  },
  'td-foot-sweep': {
    name: 'Fußfeger (De Ashi / Ko Uchi)',
    aliases: ['Fußfeger', 'De Ashi Barai', 'Ko Uchi Gari'],
    description: 'Präzise getimte Judo-Fußfeger im Moment der Gewichtsverlagerung des Gegners.',
  },
  'td-osoto-gari': {
    name: 'Osoto Gari (Große Außensichel)',
    aliases: ['Große Außensichel', 'Osoto Gari'],
    description: 'Klassischer Judo-Wurf, der das Gewicht auf die hintere Ferse verlagert und das Standbein nach hinten wegsichelt.',
  },
  'td-uchi-mata': {
    name: 'Uchi Mata (Schenkelwurf)',
    aliases: ['Schenkelwurf', 'Uchi Mata'],
    description: 'Dynamischer Judo- und Ringer-Wurf mit hohem Ausheben zwischen den Oberschenkeln – stark auch gegen Single Legs.',
  },
  'td-seoi-nage': {
    name: 'Seoi Nage / Hüftwurf',
    aliases: ['Schulterwurf', 'Hüftwurf', 'Seoi Nage'],
    description: 'Eindrehwurf mit tiefer Hüfte unter dem Schwerpunkt des Gegners direkt in Side Control oder Kesa Gatame.',
  },
  'td-body-lock-td': {
    name: 'Body-Lock Takedown (Stand)',
    aliases: ['Körperklammer-Wurf'],
    description: 'Distanz schließen, Hände eng um die Taille verriegeln und per Innen- oder Außensichel zu Boden bringen.',
  },
  'td-duck-under': {
    name: 'Duck Under',
    aliases: ['Untertauchen', 'Slide-By'],
    description: 'Schneller Ebenenwechsel unter dem gegnerischen Ellbogen oder Collar Tie hindurch direkt hinter den Rücken.',
  },
  'td-russian-tie': {
    name: 'Russian 2-on-1 Takedown',
    aliases: ['Russischer Griff', '2-gegen-1 im Stand'],
    description: 'Starke Arm-Isolation im Stand zum Lösen von Nackengriffen für Single Legs, Fußfeger oder Sumi Gaeshi.',
  },
  'td-collar-drag': {
    name: 'Collar Drag (Kragenzug)',
    aliases: ['Kragenzug', 'Lapel Drag'],
    description: 'Explosiver Gi-Takedown mit tiefem Kreuzkragengriff und seitlichem Fallenlassen der Hüfte.',
  },
  'td-sumi-gaeshi': {
    name: 'Sumi Gaeshi / Tomoe Nage',
    aliases: ['Opferwurf', 'Eckenwurf', 'Sumi Gaeshi'],
    description: 'Opferwurf unter einen vorwärtsdrückenden Gegner mit Butterfly-Haken oder Fuß an der Hüfte direkt in Mount oder Saddle.',
  },
  'td-guard-pull': {
    name: 'Kontrollierter Guard Pull',
    aliases: ['Guard ziehen', 'In die Guard ziehen'],
    description: 'Bewusster Übergang aus dem Stand in die bevorzugte Guard – immer erst mit starken Griffen und Fußkontakt.',
  },
  'td-imanari-roll': {
    name: 'Imanari Roll',
    aliases: ['Imanari Rolle', 'Beinhebel-Rolle'],
    description: 'Invertierte Tauchrolle unter das vordere Bein eines stehenden Gegners direkt in Saddle oder Outside Ashi.',
  },
  'td-mat-return': {
    name: 'Mat Return / Tani Otoshi',
    aliases: ['Tani Otoshi', 'Rückwärtswurf'],
    description: 'Abschluss aus dem Rear Body Lock durch seitliches Ausheben oder Ablegen zur Matte in Turtle oder Back Control.',
  },
  'td-sprawl': {
    name: 'Sprawl & Front Headlock Konter',
    aliases: ['Sprawl', 'Takedown-Abwehr'],
    description: 'Zentrale Takedown-Abwehr: Hüfte schwer nach hinten auf die Schultern des Angreifers werfen und Front Headlock sichern.',
  },

  // 5. GUARD PASSES
  'pass-standing-cg-break': {
    name: 'Geschlossene Guard im Stand öffnen',
    aliases: ['Closed Guard im Stand öffnen'],
    description: 'Hochprozentiges Öffnen der Closed Guard durch Ärmelkontrolle, aufrechtes Aufstehen und Knie-Keil.',
  },
  'pass-kneeling-cg-break': {
    name: 'Knie-im-Steißbein Guard Break',
    aliases: ['Log Splitter', 'Closed Guard kniend öffnen'],
    description: 'Traditionelles Öffnen im Knien durch Hüftpin, Keil-Knie hinter dem Steißbein und Zurückwinkeln.',
  },
  'pass-sao-paulo': {
    name: 'Sao Paulo / Tozi Pass',
    aliases: ['Tozi Pass', 'Druck-Pass Closed Guard'],
    description: 'Schwerer Druckpass aus der Closed Guard durch Flachpinnen einer Schulter mit Underhook und seitlichem Herauslaufen.',
  },
  'pass-toreando': {
    name: 'Toreando (Stierkämpfer) Pass',
    aliases: ['Torreando', 'Stierkämpfer-Pass'],
    description: 'Klassischer Außen-Speed-Pass mit Griff an beiden Hosenbeinen/Schienbeinen zum Weglenken der Beine.',
  },
  'pass-knee-cut': {
    name: 'Knee Cut (Knie-Schnitt) Pass',
    aliases: ['Knee Slice', 'Knie-Slide Pass'],
    description: 'Wichtigster moderner Innenpass: Schienbein diagonal über den Oberschenkel schneiden mit fernem Underhook.',
  },
  'pass-leg-drag': {
    name: 'Leg Drag Pass',
    aliases: ['Beinzug-Pass', 'Leg Drag'],
    description: 'Starkes Passing-System, das den gegnerischen Fuß quer über die Hüfte legt und Seitenkontrolle oder Rücken öffnet.',
  },
  'pass-smash': {
    name: 'Smash / Folding Pass',
    aliases: ['Falt-Pass', 'Hüft-Smash Pass'],
    description: 'Erdrückender Druckpass, der beide Knie des Gegners auf eine Seite faltet und die Hüfte flach pinnt.',
  },
  'pass-long-step': {
    name: 'Long Step Pass',
    aliases: ['Langschritt-Pass'],
    description: 'Explosiver Richtungswechsel aus HQ oder DLR mit weitem Rückschritt vorbei an allen Guard-Frames.',
  },
  'pass-xpass': {
    name: 'X-Pass',
    aliases: ['Kick-Back Pass'],
    description: 'Schneller stehender Außenpass durch Festpinnen des nahen Schienbeins und Zurückkicken des gefangenen Beins.',
  },
  'pass-over-under': {
    name: 'Over-Under Pass',
    aliases: ['Über-Unter Pass'],
    description: 'Unerbittlicher Druckpass: ein Arm unter dem Oberschenkel, das andere Bein mit schwerem Sprawl überspannt.',
  },
  'pass-double-under': {
    name: 'Double Under / Stack Pass',
    aliases: ['Stack Pass', 'Doppel-Underhook Pass'],
    description: 'Klassischer Druckpass unter beiden Oberschenkeln zum Aufstapeln der Hüfte über die Schultern.',
  },
  'pass-body-lock': {
    name: 'Body Lock Pass',
    aliases: ['Körperklammer-Pass'],
    description: 'Moderner No-Gi- und Gi-Standard zum Flachdrücken sitzender Guards per Hüftklammer und schrittweisem Übersteigen.',
  },
  'pass-floating': {
    name: 'Floating / High-Step Pass',
    aliases: ['Float Pass', 'Schwebepass'],
    description: 'Agiles Innen-Passing mit Handstütz an den Schultern und flüssigem Übersteigen über aktive Schienbeine.',
  },
  'pass-leg-weave': {
    name: 'Leg Weave Pass',
    aliases: ['Bein-Web-Pass'],
    description: 'Einfädeln eines Arms über das obere und unter das untere Bein, um Knee Shield und Half Guard zu blockieren.',
  },
  'pass-backstep': {
    name: 'Backstep Pass',
    aliases: ['Rückschritt-Pass'],
    description: '180-Grad-Hüftdrehung über Knee Shield oder Half Guard in Reverse Scarf oder direkt in The Saddle.',
  },
  'pass-tripod-half': {
    name: 'Tripod / Scheibenwischer Half Pass',
    aliases: ['Tripod Pass', 'Half Guard zu Mount'],
    description: 'Hochprozentiger Half-Guard-Pass mit Crossface, Underhook und hoher Tripod-Hüfte direkt in die Mount.',
  },
  'pass-hip-switch-half': {
    name: 'Hip Switch Half Pass',
    aliases: ['Hüftwechsel Half Pass'],
    description: 'Ablegen der Hüfte Richtung Beine aus Top Half Guard, um das eingeklemmte Bein mit der freien Hand zu befreien.',
  },
  'pass-camping': {
    name: 'Camping / J-Point Pass',
    aliases: ['J-Point Camping', 'Ermüdungspass'],
    description: 'Moderne No-Gi-Strategie: Brustgewicht am J-Punkt hinter der Knielinie parken, bis die Guard-Frames ermüden.',
  },
  'pass-crazy-dog': {
    name: 'Crazy Dog / Cross-Step Pass',
    aliases: ['Kreuzschritt-Pass'],
    description: 'Dynamischer Innenpass diagonal über die Mittellinie zum Ausschalten von DLR- und RDLR-Haken.',
  },
  'pass-split-squat': {
    name: 'Split Squat / Shin-Pin Pass',
    aliases: ['Schienbein-Pin Pass'],
    description: 'Festpinnen des offenen Schienbeins am Boden mit dem eigenen Schienbein als Basis für Knee Cut oder Mount.',
  },
  'pass-collar-drag-pass': {
    name: 'Gi Kragenzug-Pass',
    aliases: ['Collar Drag Pass'],
    description: 'Scharfer Kreuzkragenzug gegen sitzende Guards im Gi, um den Gegner seitlich wegzuziehen und vorbeizusprinten.',
  },
  'pass-stack-escape-pass': {
    name: 'Übergang in die Mount (Scheibenwischer)',
    aliases: ['Side Control zu Mount', 'KOB zu Mount'],
    description: 'Sauberer Positionswechsel aus Side Control oder KOB direkt in die Mount, ohne in Half Guard gefangen zu werden.',
  },

  // 6. SWEEPS & REVERSALS
  'swp-scissor': {
    name: 'Scheren-Sweep (Scissor Sweep)',
    aliases: ['Scissor Sweep', 'Beinschere'],
    description: 'Grundlegender Closed-Guard-Sweep mit seitlichem Hüftwinkel, Schienbein vor dem Bauch und Scherbewegung in die Mount.',
  },
  'swp-hip-bump': {
    name: 'Hip Bump Sweep (Aufricht-Sweep)',
    aliases: ['Sit-Up Sweep', 'Hüftstoß-Sweep'],
    description: 'Explosiver Closed-Guard-Sweep gegen einen aufrechten Gegner durch Hochkommen, Armblock und Hüftstoß in die Mount.',
  },
  'swp-flower': {
    name: 'Flower / Pendel-Sweep',
    aliases: ['Pendulum Sweep', 'Blumen-Sweep'],
    description: 'Closed-Guard-Sweep mit Untergreifen am Bein und schwerem Pendelschwung des oberen Beins direkt in die Mount.',
  },
  'swp-lumberjack': {
    name: 'Lumberjack Sweep (Holzfäller)',
    aliases: ['Double Ankle Sweep', 'Holzfäller-Sweep'],
    description: 'Sofortiger Konter beim Aufstehen in der Closed Guard: beide Fersen greifen und Hüfte explosiv nach oben stoßen.',
  },
  'swp-butterfly-hook': {
    name: 'Butterfly Hook Sweep',
    aliases: ['Schmetterlings-Sweep', 'Sumi Gaeshi Sweep'],
    description: 'Klassischer Butterfly-Sweep: Stützarm binden, auf die Schulter fallen und mit dem Innenhaken ausheben.',
  },
  'swp-shoulder-crunch': {
    name: 'Shoulder Crunch Sumi Gaeshi',
    aliases: ['Schulterklemme Sweep'],
    description: 'Moderner Butterfly- und Half-Butterfly-Standard mit engem Griff über dem Schultergelenk zum mühelosen Ausheben.',
  },
  'swp-arm-drag-seated': {
    name: 'Arm Drag aus der Sitzguard',
    aliases: ['Butterfly Arm Drag', 'Armzug am Boden'],
    description: 'Aggressiver Armzug aus Butterfly oder Sitzguard, um direkt an den Rücken zu klettern oder zu sweepen.',
  },
  'swp-dummy': {
    name: 'Dummy Sweep',
    aliases: ['Doppel-Knöchel-Sweep'],
    description: 'Simpler, hocheffektiver Open-Guard-Sweep gegen parallel stehende Passer durch Fersengriff und Fußstoß an die Hüfte.',
  },
  'swp-tripod': {
    name: 'Tripod Sweep',
    aliases: ['Dreibein-Sweep'],
    description: 'Hochprozentiger Open-Guard-Sweep mit Fuß an der Hüfte, Haken hinter dem fernen Knöchel und nahem Knöchelgriff.',
  },
  'swp-sickle': {
    name: 'Sickle Sweep (Sichel-Sweep)',
    aliases: ['Sichel-Sweep'],
    description: 'Direkte Folgeaktion zum Tripod Sweep, wenn der Gegner zurücktritt – Wegsicheln des belasteten Standbeins.',
  },
  'swp-overhead-dlr': {
    name: 'Überkopf- / Ballon-Sweep',
    aliases: ['Balloon Sweep', 'Overhead Sweep'],
    description: 'Ausheben eines stark nach vorn drückenden Passers über den eigenen Kopf direkt in Mount oder KOB.',
  },
  'swp-berimbolo': {
    name: 'Berimbolo',
    aliases: ['Bolo', 'DLR Inversion Back Take'],
    description: 'Klassische DLR-Inversion unter die gegnerische Hüfte in den Crab Ride und direkt in die Rückenkontrolle.',
  },
  'swp-kiss-dragon': {
    name: 'Kiss of the Dragon',
    aliases: ['RDLR Inversion'],
    description: 'Dynamische RDLR-Inversion unter einen Knee-Cut-Passer direkt in Crab Ride oder Rückenkontrolle.',
  },
  'swp-matrix': {
    name: 'Matrix Back Take',
    aliases: ['K-Guard Matrix'],
    description: 'Moderne K-Guard-/DLR-Rückenübernahme durch Wegdrücken der fernen Hüfte direkt in Back Control.',
  },
  'swp-coyote-knee-tap': {
    name: 'Coyote Knee Tap Sweep',
    aliases: ['Dogfight Kniezug'],
    description: 'Hauptabschluss aus dem Dogfight mit Schulterdruck an die Brust und Griff hinter das ferne Knie.',
  },
  'swp-plan-b': {
    name: 'Dogfight Roll-Under (Plan B)',
    aliases: ['Plan B Sweep', 'Whizzer-Konter'],
    description: 'Klassischer Konter gegen einen schweren Whizzer im Dogfight durch Eintauchen der Schulter unter den Schwerpunkt.',
  },
  'swp-old-school': {
    name: 'Old School Sweep',
    aliases: ['Zehengriff Half-Guard Sweep'],
    description: 'Grundlegender Half-Guard-Sweep mit tiefem Griff unter das eingeklemmte Bein an die Zehen und Druck in die Hüfte.',
  },
  'swp-waiter': {
    name: 'Waiter Sweep (Kellner-Sweep)',
    aliases: ['Kellner-Sweep', 'Deep Half Waiter'],
    description: 'Deep-Half-Sweep mit Anheben des Standbeins auf der Handfläche wie ein Tablett in Leg Drag oder Back Control.',
  },
  'swp-homer-simpson': {
    name: 'Homer Simpson / Back-Door Sweep',
    aliases: ['Deep Half Hintertür-Sweep'],
    description: 'Hochprozentiger Deep-Half-Sweep durch Vorwärtskippen des Gegners und Hinausgleiten hinter der Hüfte.',
  },
  'swp-electric-chair': {
    name: 'Electric Chair Sweep',
    aliases: ['Lockdown Sweep'],
    description: 'Lockdown-Sweep durch Eintauchen unter den fernen Oberschenkel und Aufspreizen bis zum Umkippen.',
  },
  'swp-john-wayne': {
    name: 'John Wayne (Kniehebel-Kipp-Sweep)',
    aliases: ['Knee Lever Sweep', 'Giggler Sweep'],
    description: 'Mühelose Half-Guard-Umkehrung durch Bindung des nahen Stützarms und seitliches Weghebeln beider Knie.',
  },
  'swp-slx-standup': {
    name: 'SLX Technical Standup Sweep',
    aliases: ['Ashi Garami Sweep'],
    description: 'Primärer Single-Leg-X-Sweep: Hüfte ausdrehen, Gegner auf das Gesäß setzen und sauber in den Stand/Leg Drag kommen.',
  },
  'swp-xguard-standup': {
    name: 'X-Guard Technical Standup',
    aliases: ['X-Guard Aufsteh-Sweep'],
    description: 'Wichtigster X-Guard-Sweep: Gegner auf die Hände strecken, Bein auf der Schulter behalten und zum Single Leg aufstehen.',
  },
  'swp-xguard-overhead': {
    name: 'X-Guard Rückwärts-Sweep',
    aliases: ['X-Guard Overhead Sweep'],
    description: 'Konter gegen zurücklehnende Gegner in der X-Guard durch Griff am fernen Knöchel und Wegstoßen nach hinten.',
  },
  'swp-wrestle-up': {
    name: 'Wrestle-Up (Single Leg aus Guard)',
    aliases: ['Aufstehen zum Single Leg', 'Guard Wrestle-Up'],
    description: 'Moderner Standard: aus Sitzguard, Shin-to-Shin oder DLR explosiv in ein Single Leg aufstehen, wenn der Passer weicht.',
  },
  'swp-lasso': {
    name: 'Lasso Sweep',
    aliases: ['Lasso Überkopf-Sweep'],
    description: 'Hochprozentiger Gi-Sweep durch Eindrehen unter das ferne Bein und Ausheben über das tiefe Lasso-Schienbein.',
  },
  'swp-spider-overhead': {
    name: 'Spider Guard Überkopf-Sweep',
    aliases: ['Spider Sweep'],
    description: 'Klassischer Gi-Sweep mit konstanter Ärmelspannung, Bizepsstreckung und Hüftschere direkt in die Mount.',
  },
  'swp-worm-ringworm': {
    name: 'Worm / Ringworm Sweep',
    aliases: ['Lapel Sweep'],
    description: 'Gi-Revers-Sweep, der das umwickelte Bein verankert und den Gegner über die blockierte Seite kippt.',
  },
  'swp-octopus-bump': {
    name: 'Octopus Hip-Bump Sweep',
    aliases: ['Oktopus-Umkehrung'],
    description: 'Explosive Umkehrung aus der Octopus Guard durch Schulterdruck in den oberen Rücken und seitliches Kippen.',
  },
  'swp-crab-back-take': {
    name: 'Crab Ride zur Rückenkontrolle',
    aliases: ['Crab Ride Back Take'],
    description: 'Umwandeln des Crab Ride in volle Rückenkontrolle durch Hüft-Elevation, Seatbelt und doppelte Hooks.',
  },
  'swp-kimura-sweep': {
    name: 'Kimura Sweep / Sumi-Umkehrung',
    aliases: ['Kimura Guard Sweep'],
    description: 'Nutzen eines geschlossenen Kimura-Griffs aus der Guard, um den Stützarm zu töten und direkt in Top Side zu rollen.',
  },

  // 7. ESCAPES & RECOVERIES
  'esc-upa': {
    name: 'Brücke & Rolle (Upa) Mount-Befreiung',
    aliases: ['Upa', 'Trap and Roll', 'Mount-Brücke'],
    description: 'Grundlegende Mount-Befreiung: Arm und gleiches Bein blockieren und diagonal über die Schulter brücken.',
  },
  'esc-elbow-knee-mount': {
    name: 'Ellbogen-Knie Mount-Befreiung',
    aliases: ['Shrimp aus Mount', 'Elbow-Knee Escape'],
    description: 'Technische Mount-Befreiung über Seitenlage, Knie-Frame und Einschieben des unteren Beins in Half oder Closed Guard.',
  },
  'esc-kipping-mount': {
    name: 'Kipping Mount-Befreiung',
    aliases: ['Kipping Escape'],
    description: 'Moderne Mount-Befreiung durch rhythmisches Hüft-Kippen mit Frames an der Hüfte direkt in Single Leg X.',
  },
  'esc-side-shrimp': {
    name: 'Side Control Frame & Shrimp',
    aliases: ['Seitenkontrolle Befreiung', 'Knie-Ellbogen Escape'],
    description: 'Zentrale Befreiung aus Seitenkontrolle mit Hals-/Hüft-Frames, Brücke und Shrimp zurück in die Guard.',
  },
  'esc-ghost': {
    name: 'Ghost Escape',
    aliases: ['Geister-Befreiung'],
    description: 'Raffinierte Side-Control-Befreiung bei schwerem Crossface ohne Hüftkontrolle durch Durchtauchen unter die ferne Achsel.',
  },
  'esc-underhook-side': {
    name: 'Underhook / Harpoon Befreiung',
    aliases: ['Underhook Side Escape'],
    description: 'Aggressive Befreiung aus Seitenkontrolle durch tiefen fernen Underhook auf die Knie in Dogfight oder Single Leg.',
  },
  'esc-running-man': {
    name: 'Running Man / Turtle-Übergang',
    aliases: ['Running Man Escape'],
    description: 'Sicheres Wegdrehen aus erdrückender Seitenkontrolle mit engen Ellbogen in die defensive Turtle.',
  },
  'esc-granby': {
    name: 'Turtle Granby Roll',
    aliases: ['Schulterrolle', 'Granby Rolle'],
    description: 'Flüssige Schulter-Inversion aus der Bankposition, um Hooks abzuschütteln und wieder in die Guard zu kommen.',
  },
  'esc-sit-out': {
    name: 'Turtle Sit-Out / Switch',
    aliases: ['Durchsitzer', 'Ausdrehen aus Bank'],
    description: 'Explosive Ringer-Befreiung aus der Bank: Handgelenk kontrollieren, Hüfte durchschießen und nach oben wechseln.',
  },
  'esc-back-shoulders': {
    name: 'Rücken-Befreiung (Schultern zur Matte)',
    aliases: ['Back Escape', 'Hooks lösen'],
    description: 'Zentrale Abwehr aus der Rückenkontrolle: 2-gegen-1 am Würgearm, Schultern zur Underhook-Seite auf die Matte und Hook lösen.',
  },
  'esc-kob-shrimp': {
    name: 'Knie-auf-Bauch Shrimp & Befreiung',
    aliases: ['KOB Befreiung'],
    description: 'Sichere Befreiung aus KOB durch geschütztes Knie-Framing und scharfes Shrimpen in Half Guard oder SLX.',
  },
  'esc-ns-pendulum': {
    name: 'North-South Pendel-Recovery',
    aliases: ['North-South Befreiung'],
    description: 'Befreiung aus North-South mit eng geschützten Ellbogen, Hüft-Frames und Beinpendel zurück in die Guard.',
  },
  'esc-kesa-bridge': {
    name: 'Kesa Gatame Brücke-Rolle',
    aliases: ['Schärpenhalte Brücke'],
    description: 'Klassische Umkehrung aus Kesa Gatame durch enges Heranlaufen an die gegnerische Hüfte und explosive Diagonal-Brücke.',
  },
  'esc-kesa-backdoor': {
    name: 'Kesa Gatame Hintertür-Befreiung',
    aliases: ['Ellbogen durchziehen Kesa'],
    description: 'Befreiung aus kopflastiger Kesa Gatame durch Ablegen des gefangenen Ellbogens auf die Matte direkt zum Rücken.',
  },
  'esc-guard-retention': {
    name: 'High-Leg & Inversions Guard Retention',
    aliases: ['Guard Erhalt', 'Hohe Bein-Retention'],
    description: 'Systematischer Guard-Erhalt mit steifen Arm-Frames, hohem Beinpummeln und kurzen Schulter-Inversionen.',
  },
  'esc-heel-slip': {
    name: 'Boot & Fersen-Befreiung (Beinhebel)',
    aliases: ['Stiefel anziehen', 'Heel Slip', 'Knielinie befreien'],
    description: 'Zentrale Beinhebel-Abwehr: Fuß hart anziehen („Stiefel“), Ferse verstecken und die Knielinie nach vorn befreien.',
  },
  'esc-running-heel': {
    name: 'Rotations-Befreiung (Heel Hook)',
    aliases: ['Mitrollen Heel Hook'],
    description: 'Späte Heel-Hook-Verteidigung durch kontrolliertes Mitdrehen IN Richtung des Hebels zum Befreien der Knielinie.',
  },
  'esc-hitchhiker': {
    name: 'Armbar Hitchhiker-Befreiung',
    aliases: ['Daumen-runter Befreiung', 'Armhebel Escape'],
    description: 'Späte Armbar-Befreiung: Daumen Richtung Matte drehen, Hüfte brücken und um den Kopf des Gegners herumlaufen.',
  },
  'esc-triangle-stack': {
    name: 'Triangle Haltung & Stack-Abwehr',
    aliases: ['Dreieckswürger Abwehr'],
    description: 'Frühe Triangle-Abwehr durch Aufrichten der Wirbelsäule, Schützen des Arms und Aufstapeln in den Stack Pass.',
  },
  'esc-kimura-defense': {
    name: 'Kimura Griffbruch & Konterrolle',
    aliases: ['Kimura Abwehr'],
    description: 'Kimura-Verteidigung durch Verankern der Hand am Oberschenkel/Gürtel und Enghalten des Ellbogens.',
  },
  'esc-guillotine-counter': {
    name: 'Guillotine Seitenwechsel-Abwehr',
    aliases: ['Guillotine Befreiung', 'Sichere Seite'],
    description: 'Hauptabwehr gegen Guillotine: Handgelenk greifen, Beine auf die sichere Seite bringen und Schulterdruck (oder Von Flue) ansetzen.',
  },

  // 8. SUBMISSIONS
  'sub-rnc': {
    name: 'Rear Naked Choke (RNC)',
    aliases: ['Würgegriff von hinten', 'Mata Leao', 'RNC'],
    description: 'Hochprozentigster Blutwürger im Grappling aus der Rückenkontrolle mit sauberem Abklemmen der Halsschlagadern.',
  },
  'sub-bow-arrow': {
    name: 'Bow and Arrow Choke (Pfeil & Bogen)',
    aliases: ['Pfeil und Bogen Würger', 'Bow & Arrow'],
    description: 'Extrem starker Gi-Würger aus Rückenkontrolle oder Technical Mount mit tiefem Kragengriff und Hosenzug.',
  },
  'sub-cross-collar': {
    name: 'Cross Collar Choke (Kreuzwürger)',
    aliases: ['Kreuzwürger', 'X-Choke'],
    description: 'Grundlegender Gi-Würger aus Closed Guard oder Mount mit tiefen gekreuzten Kragengriffen und engem Ellbogenzug.',
  },
  'sub-ezekiel': {
    name: 'Ezekiel Choke',
    aliases: ['Ärmelwürger', 'Ezekiel'],
    description: 'Hinterlistiger Würger mit tiefem Arm hinter dem Kopf und Unterarmkante quer vor dem Hals – im Gi und No-Gi.',
  },
  'sub-baseball': {
    name: 'Baseball Bat Choke',
    aliases: ['Baseball-Würger'],
    description: 'Drehstarker Gi-Würger mit engem Doppelgriff am selben Revers und Drehung in Richtung North-South.',
  },
  'sub-loop-choke': {
    name: 'Loop Choke (Schlaufenwürger)',
    aliases: ['Schlaufenwürger'],
    description: 'Explosiver Gi-Konterwürger gegen nach vorn drückende Gegner durch Einklappen des Kopfes in den Kreuzkragen.',
  },
  'sub-clock-choke': {
    name: 'Clock Choke (Uhrzeiger-Würger)',
    aliases: ['Uhrzeiger-Würger', 'Turtle Würger'],
    description: 'Klassischer Gi-Würger gegen die Bankposition durch tiefen Kragengriff und Herumlaufen um den Kopf.',
  },
  'sub-paper-cutter': {
    name: 'Paper Cutter Choke',
    aliases: ['Papierschneider-Würger', 'Bread Cutter'],
    description: 'Erdrückender Gi-Würger aus der Seitenkontrolle mit tiefem Kragengriff und Absenken des oberen Ellbogens.',
  },
  'sub-guillotine': {
    name: 'Guillotine Choke',
    aliases: ['Guillotine', 'Frontwürger'],
    description: 'Vielseitiger Frontwürger aus Stand, Front Headlock, Butterfly oder Guard (High-Elbow oder Arm-In).',
  },
  'sub-darce': {
    name: 'D’Arce Choke',
    aliases: ['Darce', 'Brabo Würger'],
    description: 'Hochprozentiger Arm-Triangle-Würger durch Einfädeln unter der nahen Achsel bis hinter den Nacken.',
  },
  'sub-anaconda': {
    name: 'Anaconda Choke',
    aliases: ['Anakonda Würger', 'Gator Roll'],
    description: 'Spiegelbild des D’Arce: erst um den Hals, dann unter der Achsel heraus mit Rolle auf die Seite.',
  },
  'sub-peruvian': {
    name: 'Peruvian Necktie',
    aliases: ['Peruanische Krawatte'],
    description: 'Explosiver Front-Headlock-Würger gegen die Bankposition durch Überwerfen des Beins über den Nacken.',
  },
  'sub-japanese-necktie': {
    name: 'Japanese Necktie',
    aliases: ['Japanische Krawatte'],
    description: 'Kompakter Front-Headlock-Würger mit flachem D’Arce-Griff und eingeklemmtem nahem Bein.',
  },
  'sub-arm-triangle': {
    name: 'Arm Triangle (Kata Gatame)',
    aliases: ['Kopf-und-Arm-Würger', 'Armdreieck'],
    description: 'Starker Blutwürger aus Mount oder Seitenkontrolle, der die eigene Schulter des Gegners in dessen Hals drückt.',
  },
  'sub-von-flue': {
    name: 'Von Flue Choke',
    aliases: ['Schulterwürger', 'Guillotine-Konter'],
    description: 'Schulterwürger aus der Seitenkontrolle gegen Gegner, die eine aussichtslose Guillotine nicht loslassen.',
  },
  'sub-north-south-choke': {
    name: 'North-South Choke',
    aliases: ['Nord-Süd-Würger'],
    description: 'Subtiler, schwer abzuwehrender Würger aus North-South durch flachen Brustdruck neben dem Kiefer.',
  },
  'sub-buggy': {
    name: 'Buggy Choke',
    aliases: ['Buggy Würger'],
    description: 'Unkonventioneller Konterwürger aus unterer Seitenkontrolle mit dem fernen Bein um Kopf und Arm.',
  },
  'sub-mothers-milk': {
    name: 'Smother Choke (Mother’s Milk)',
    aliases: ['Brust-Smother', 'Mothers Milk'],
    description: 'Moderner High-Mount-Abschluss im No-Gi durch schweres Brust-Versiegeln und Doppelgriff hinter dem Kopf.',
  },
  'sub-triangle': {
    name: 'Dreieckswürger (Triangle Choke)',
    aliases: ['Triangle', 'Sankaku Jime', 'Dreieck'],
    description: 'Ikonischer Beinwürger mit Kopf und einem Arm zwischen den Oberschenkeln und scharfem 90-Grad-Winkel.',
  },
  'sub-mounted-triangle': {
    name: 'Mounted Triangle',
    aliases: ['Dreieckswürger aus Mount'],
    description: 'Dominante Top-Variante des Dreieckswürgers aus Mount oder S-Mount mit direkter Armbar-Option.',
  },
  'sub-reverse-triangle': {
    name: 'Reverse / Back Triangle',
    aliases: ['Umgekehrtes Dreieck', 'Rücken-Triangle'],
    description: 'Dreieckswürger aus der Rückenkontrolle oder Turtle – öffnet gleichzeitig Würger, Armbar und Kimura.',
  },
  'sub-gogoplata': {
    name: 'Gogoplata',
    aliases: ['Schienbeinwürger'],
    description: 'Spektakulärer Rubber-Guard-Würger mit dem eigenen Schienbein direkt unter dem Kinn des Gegners.',
  },
  'sub-armbar-guard': {
    name: 'Armbar aus der Guard (Juji Gatame)',
    aliases: ['Armhebel aus Guard', 'Gestreckter Armhebel'],
    description: 'Klassischer Ellbogenhebel aus der Unterlage durch Isolieren des Arms über die Mittellinie und Hüftwinkel.',
  },
  'sub-armbar-mount': {
    name: 'Armbar aus Mount / S-Mount',
    aliases: ['Mount Armhebel', 'S-Mount Armbar'],
    description: 'Hochprozentiger Top-Armbar direkt aus der S-Mount über das Gesicht des Gegners.',
  },
  'sub-armbar-farside': {
    name: 'Spinning Far-Side Armbar',
    aliases: ['Gesprungener Seiten-Armbar', 'KOB Armbar'],
    description: 'Dynamischer Top-Armbar über den Kopf gegen Frames aus Seitenkontrolle oder Knie auf dem Bauch.',
  },
  'sub-armbar-back': {
    name: 'Armbar aus der Rückenkontrolle',
    aliases: ['Back Armbar', 'Rücken-Armhebel'],
    description: 'Nahtloser Übergang aus der Rückenkontrolle, wenn der Gegner den RNC auf der schwachen Seite überverteidigt.',
  },
  'sub-kimura': {
    name: 'Kimura',
    aliases: ['Schulterhebel rückwärts', 'Double Wrist Lock'],
    description: 'Rotations-Schulterhebel mit daumenlosem Figur-4-Griff zum Drehen des Unterarms hinter den Rücken.',
  },
  'sub-americana': {
    name: 'Americana (Keylock)',
    aliases: ['Schulterhebel vorwärts', 'Keylock'],
    description: 'Grundlegender Top-Schulterhebel mit am Boden fixiertem Handgelenk und Anheben des Ellbogens.',
  },
  'sub-omoplata': {
    name: 'Omoplata',
    aliases: ['Bein-Schulterhebel'],
    description: 'Vielseitiger Schulterhebel und Sweep-Einstieg mit dem Bein über der Schulter des Gegners.',
  },
  'sub-mir-lock': {
    name: 'Mir Lock (Overhook-Schulterhebel)',
    aliases: ['Frank Mir Lock', 'Overhook Hebel'],
    description: 'Explosiver Overhook-Schulter- und Ellbogenhebel aus Closed Guard, Williams Guard oder Butterfly.',
  },
  'sub-tarikoplata': {
    name: 'Tarikoplata',
    aliases: ['Bein-Kimura'],
    description: 'Stark gehebelte Kimura-/Omoplata-Kombination mit eigenem Bein über der Schulter gegen blockierte Kimuras.',
  },
  'sub-baratoplata': {
    name: 'Baratoplata',
    aliases: ['Bizeps-Schulterhebel'],
    description: 'Raffinierter Schulterhebel als Kette nach verteidigten Triangles oder Armbars mit Griff am eigenen Oberschenkel.',
  },
  'sub-wrist-lock': {
    name: 'Handgelenkshebel (Wrist Lock)',
    aliases: ['Wristlock', 'Kote Gaeshi'],
    description: 'Opportunistischer Gelenkhebel durch Fixieren des Ellbogens an Brust oder Matte und Beugen des Handgelenks.',
  },
  'sub-straight-ankle': {
    name: 'Gerader Fußhebel (Straight Ankle Lock)',
    aliases: ['Fußhebel', 'Achilles Lock', 'Ankle Lock'],
    description: 'Grundlegender (ab Weißgurt legaler) Fußhebel aus Single Leg X mit scharfer Handgelenkskante an der Achillessehne.',
  },
  'sub-inside-heel-hook': {
    name: 'Inside Heel Hook (Fersenhebel innen)',
    aliases: ['Fersenhebel innen', 'Inside Heel Hook', 'Beinhebel'],
    description: 'Stärkster No-Gi-Beinhebel aus Saddle oder Backside 50/50 mit sauberer Knielinien-Kontrolle und Innenrotation.',
  },
  'sub-outside-heel-hook': {
    name: 'Outside Heel Hook (Fersenhebel außen)',
    aliases: ['Fersenhebel außen', 'Outside Heel Hook'],
    description: 'Rotations-Kniehebel aus Outside Ashi oder 50/50 mit Drehung der Ferse nach außen.',
  },
  'sub-kneebar': {
    name: 'Kniehebel (Kneebar)',
    aliases: ['Kneebar', 'Gestreckter Kniehebel'],
    description: 'Gerade Überstreckung des Kniegelenks – mechanisch wie ein Armbar auf dem Bein.',
  },
  'sub-toe-hold': {
    name: 'Toe Hold (Fußdrehhebel)',
    aliases: ['Toe Hold', 'Zehenhebel'],
    description: 'Rotations-Fuß- und Kniehebel mit Figur-4-Griff über den Zehen Richtung Hüfte des Gegners.',
  },
  'sub-aoki-lock': {
    name: 'Aoki Lock',
    aliases: ['Aoki Fußhebel'],
    description: 'Hybrider Fuß-/Fersenhebel mit tief eingeklemmten Zehen unter der Achsel und außen herausgehebelter Ferse.',
  },
  'sub-estima-lock': {
    name: 'Estima Lock',
    aliases: ['Bauch-Fußhebel'],
    description: 'Plötzlicher Top-Fußhebel gegen einen unvorsichtigen Fuß an der Hüfte durch Einklemmen vor dem Bauch.',
  },
  'sub-calf-slicer': {
    name: 'Calf Slicer (Wadenquetscher)',
    aliases: ['Wadenquetscher', 'Kniebeugen-Hebel'],
    description: 'Kompressionshebel mit dem Schienbein tief in der Kniekehle des Gegners, häufig aus The Truck.',
  },
  'sub-bicep-slicer': {
    name: 'Bicep Slicer (Bizepsquetscher)',
    aliases: ['Bizepsquetscher'],
    description: 'Kompressionshebel mit Schienbein oder Unterarm tief in der Armbeuge – stark aus Lasso oder Armbar-Abwehr.',
  },
  'sub-twister': {
    name: 'Twister (Wirbelsäulenhebel)',
    aliases: ['Twister', 'Wirbelsäulenhebel'],
    description: 'Signature-Finish aus The Truck mit fixierter Hüfte, hinter dem Kopf gefangenem Arm und gegensinniger Rotation.',
  },
  'sub-banana-split': {
    name: 'Banana Split / Crotch Ripper',
    aliases: ['Spagat-Hebel', 'Banana Split'],
    description: 'Hüftspreizender Kompressionshebel aus The Truck mit Lockdown an einem Bein und Umklammern des anderen Knies.',
  },
  'sub-electric-chair-sub': {
    name: 'Electric Chair Submission',
    aliases: ['Elektrischer Stuhl', 'Lockdown Stretch'],
    description: 'Leistendehnender Abschluss direkt aus dem Lockdown mit angehobenem fernen Oberschenkel.',
  },
  'sub-dead-orchard': {
    name: 'Dead Orchard',
    aliases: ['Doppelarm-Triangle Armbar'],
    description: 'Hochprozentige Rubber-Guard-Submission: hohes Dreieck um BEIDE Arme plus sofortiger gestreckter Armbar.',
  },
  'sub-canto-choke': {
    name: 'Canto Choke',
    aliases: ['Flavio Canto Würger'],
    description: 'Raffinierter Gi-Würger aus Seitenkontrolle oder KOB mit tiefem Kreuzkragengriff und Beinschwung über das Gesicht.',
  },
  'sub-straight-armbar': {
    name: 'Gestreckter Armhebel (Ude Gatame)',
    aliases: ['Ude Gatame', 'Cutting Armbar'],
    description: 'Plötzliche Ellbogen-Überstreckung durch Einklemmen des Handgelenks und Unterarmdruck direkt über dem Ellbogen.',
  },
};
