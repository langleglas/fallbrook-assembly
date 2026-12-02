// Inhalte der interaktiven Montageanleitung OFFICE XL (Entwurf – erst nach „office xl freigeben“ veröffentlichen)
// Quellen: FALLBROOK XL Assembly Instructions B2/B4, B3, C2/C4, C3 (CRL, Juni 2025), Montageanleitung OFFICE complete
// (Längle, Feb. 2025, Kapitel OFFICE XL S. 35–47), Artikelzuordnung Längle ↔ CRL.
// Ablauf nach FALLBROOK XL, Positionsnummern und Bezeichnungen nach Längle (S. 36/37) – auch für FALLBROOK XL.
// Streng getrennt von OFFICE (data.js): eigene Teile, eigene Schritte, eigene Abbildungen (img/xl/…).
(function () {
  'use strict';

  // ---------------------------------------------------------------- Bauteile
  // key = Positionsnummer (Längle XL, S. 36/37; 20/21 Adapterprofil und Klemmkopf, 22–25 Kabelkanal)
  const PARTS = {
    1:  { name: 'Türzargenprofil XL',              nr: '41AL-BASIS-D XL',        crl: 'FXBD6MBL / FXBD6SA' },
    2:  { name: 'Clipprofil für Zargenprofil XL',  nr: '41AL-CLIP-BASIS XL',     crl: 'FXCLPD6MBL / FXCLPD6SA' },
    3:  { name: 'Basisrahmenprofil XL',            nr: '41AL-FRAME-D XL',        crl: 'FXFRMD6MBL / FXFRMD6SA' },
    4:  { name: 'Clipprofil',                      nr: '41AL-CLIP-D',            crl: 'FCLPD6MBL / FCLPD6SA' },
    5:  { name: 'Deckenbasisrahmenprofil XL',      nr: '41AL-TOP-D XL',          crl: 'FXTPD6MBL / FXTPD6SA' },
    6:  { name: 'Glasstoßprofil XL',               nr: '41AL-FRAME T-D XL',      crl: 'FXFRMT6MBL / FXFRMT6SA' },
    7:  { name: 'Anschlagdichtung 20/22/24 mm',    nr: '41AL-EPDM 8/10/12',      crl: 'FFPBL / FFPBL25 / FFGR / FFGR25' },
    8:  { name: 'Anschlagdichtung 26 mm',          nr: '41AL-EPDM 14',           crl: 'FFP14BL / FFP14GR', optional: true },
    9:  { name: 'Anschlagdichtung 28 mm',          nr: '41AL-EPDM 16',           crl: 'FFP16BL / FFP16GR', optional: true },
    10: { name: 'Fixierdichtung',                  nr: '41AL-EPDM F',            crl: 'FRGBL / FRGBL25 / FRGGR / FRGGR25' },
    11: { name: 'Zargendichtung XL',               nr: '41AL-EPDM B XL',         crl: 'FXDJBL / FXDJGR' },
    12: { name: 'C-Verbinder (Boden- und Eckverbinder, vertikal)', nr: '41AL-OFFICE-C', crl: 'FFCC' },
    13: { name: 'CL-Verbinder (L-Verbinder, Top Frame XL und Frame XL Verbinder)', nr: '41AL-OFFICE-CL', crl: 'FFCCL' },
    14: { name: '90°-Eckverbinder (horizontal, für Boden- und Deckenprofil)', nr: '41AL-OFFICE-CH', crl: 'FXCH' },
    15: { name: 'CZ-Verbinder XL (Z-Verbinder, Basis XL und Top Frame XL Verbinder)', nr: '41AL-OFFICE-CZ-XL', crl: 'FXCZ' },
    16: { name: 'Hammerkopfmutter XL für 10–12 mm Glas', nr: '41AL-OFFICE-H XL', crl: 'FXHHN' },
    17: { name: 'Schließblech XL für 10–12 mm Glas', nr: '41AL-OFFICE-CP-XL',    crl: 'FXSP' },
    // nur Längle (in Amerika keine hohen Schlösser)
    18: { name: 'Schließblech Dorma/WSS XL für 10–12 mm Glas', nr: '41AL-OFFICE-CP DORMA-XL', crl: 'FXDSP', optional: true, brand: 'laengle' },
    19: { name: 'Unterlegplatte XL für Dorma-Türband', nr: '41AL-OFFICE-CU-XL',   crl: 'FXCU', optional: true },
    // Fixglas 8–20 mm (Option): Adapterprofil mit Klemmköpfen
    20: { name: 'Adapterprofil XL',                nr: '41AL-FRAME P-D XL',      crl: 'FXNYF6MBL / FXNYF6SA', optional: true },
    21: { name: 'Klemmkopf für Adapterprofil XL',  nr: '41AL-OFFICE-KK-XL',      crl: 'FXNYK', optional: true },
    // Kabelkanal (Option, für alle Systeme) – bei CRL keine eigenen Nummern
    CCB:    { pos: 22, name: 'Kabelkanal Basisprofil (80 × 48 mm)', nr: '41AL-CABLE CHANNEL BASE', crl: '41AL-CABLE CHANNEL BASE', img: 'img/profiles/CCB.jpg' },
    CCC:    { pos: 23, name: 'Abdeckprofil für Kabelkanal 80 mm', nr: '41AL-CABLE CHANNEL COVER', crl: '41AL-CABLE CHANNEL COVER', img: 'img/profiles/CCC.jpg' },
    CC130B: { pos: 24, name: 'Kabelkanal Basisprofil (130 × 62 mm)', nr: '41AL-CC BASE 130', crl: '41AL-CC BASE 130', img: 'img/profiles/CC130B.jpg' },
    CC130C: { pos: 25, name: 'Abdeckprofil für Kabelkanal 130 mm', nr: '41AL-CC COVER 130', crl: '41AL-CC COVER 130', img: 'img/profiles/CC130C.jpg' },
    CS:     { name: '180°-Verbinder',              nr: '41AL-OFFICE-CS',         crl: 'FCS', img: 'img/profiles/CS.jpg', optional: true },
    // Option Eckpfosten (Lena, 11.11.2026): Einzelprofil ohne Clips und Dichtungen (Kombinationsprofil: 41AL-FRAME-C XL).
    // CRL-Nummer noch offen – vorerst die Längle-Nummer.
    FC:     { pos: 26, name: 'Eckpfosten XL',               nr: '41AL-FRAME-C-D XL',      crl: '41AL-FRAME-C-D XL' }
  };
  // Teilebilder XL: img/xl/parts/x<nr>.jpg (Längle, mm) bzw. img/xl/parts-in/… (CRL, Zoll) – BR.img tauscht den Ordner
  Object.keys(PARTS).forEach(k => { if (!PARTS[k].img) PARTS[k].img = 'img/xl/parts/x' + k + '.jpg'; });
  // Reihenfolge in der Teileliste: Profile (Kabelkanal zuletzt), Dichtungen, Kleinteile – je aufsteigend
  const PART_ORDER = [1, 2, 3, 4, 5, 6, 'FC', 20, 'CCB', 'CCC', 'CC130B', 'CC130C',
    7, 8, 9, 10, 11,
    12, 13, 14, 15, 'CS', 16, 17, 18, 19, 21];

  // ---------------------------------------------------------------- Varianten (wie OFFICE)
  const VARIANTS = {
    B2: { type: 'B', door: 'L', label: 'Tür links mit Oberlicht' },
    B3: { type: 'B', door: 'M', label: 'Tür mittig mit Oberlicht' },
    B4: { type: 'B', door: 'R', label: 'Tür rechts mit Oberlicht' },
    C2: { type: 'C', door: 'L', label: 'Tür links bis zur Decke' },
    C3: { type: 'C', door: 'M', label: 'Tür mittig bis zur Decke' },
    C4: { type: 'C', door: 'R', label: 'Tür rechts bis zur Decke' }
  };

  const PHASES = {
    prep:  'Vorbereitung',
    frame: 'Rahmen liegend vormontieren',
    set:   'Rahmen aufstellen und befestigen',
    glass: 'Verglasen',
    door:  'Tür montieren',
    end:   'Abschluss'
  };

  // Einbauposition Hammerkopfmutter XL (S. 42/43 bzw. FALLBROOK XL S. 24/25): Türglas 10 oder 12 mm
  const HKM_XL = { strike: { L: { 10: 'H4', 12: 'H3' }, R: { 10: 'H3', 12: 'H4' } }, hinge: { L: { 10: 'H1', 12: 'H3' }, R: { 10: 'H2', 12: 'H4' } } };
  const TABLE_HKM = `
<table class="tbl">
  <thead>
    <tr><th rowspan="2">Glasdicke</th><th colspan="2">Schließblech</th><th colspan="2">Türband</th></tr>
    <tr><th>10 mm</th><th>12 mm</th><th>10 mm</th><th>12 mm</th></tr>
  </thead>
  <tbody>
    <tr><th>DIN links</th><td>${HKM_XL.strike.L[10]}</td><td>${HKM_XL.strike.L[12]}</td><td>${HKM_XL.hinge.L[10]}</td><td>${HKM_XL.hinge.L[12]}</td></tr>
    <tr><th>DIN rechts</th><td>${HKM_XL.strike.R[10]}</td><td>${HKM_XL.strike.R[12]}</td><td>${HKM_XL.hinge.R[10]}</td><td>${HKM_XL.hinge.R[12]}</td></tr>
  </tbody>
</table>`;

  const TABLE_BAENDER = `
<table class="tbl">
  <thead><tr><th>Gewicht Türblatt</th><th>Anzahl Türbänder</th></tr></thead>
  <tbody>
    <tr><td>&lt; 57,5 kg</td><td>2</td></tr>
    <tr><td>57,5 – 78,5 kg</td><td>3</td></tr>
    <tr><td>&gt; 78,5 kg</td><td>4</td></tr>
  </tbody>
</table>
<p class="small">Richtwerte nach Höhe: über 2.400 mm = 3 Bänder, über 2.800 mm = 4 Bänder.</p>`;

  // Anschlagdichtung nach Fixglasdicke (XL 20–28 mm; mit Adapterprofil 8–20 mm)
  const TABLE_LIPPEN = `
<table class="tbl">
  <thead><tr><th>Glasdicke</th><th>20 mm</th><th>22 mm</th><th>24 mm</th><th>26 mm</th><th>28 mm</th></tr></thead>
  <tbody><tr><th>Anschlagdichtung</th><td>(7) komplett</td><td>(7) 1 Lippe abziehen</td><td>(7) beide Lippen abziehen</td><td>(8)</td><td>(9)</td></tr></tbody>
</table>`;

  const B = c => c.type === 'B', C = c => c.type === 'C';
  // Türzarge an Wand bzw. Decke befestigen: B3 gar nicht, B2/B4 an der Wand, C2/C4 an Wand und Decke, C3 an der Decke
  const ZW = c => c.door !== 'M' && !(c.cable && c.cc.includes(c.door)), ZD = c => c.type === 'C', ZB = c => ZW(c) || ZD(c);
  // Kabelkanal (Lena 24.11.2026): links und rechts vom Kabelkanal je ein eigener, vollständiger Rahmen; beide werden an den
  // Kabelkanal geschraubt. Zum Seitenteil hin bekommt das Seitenteil ein eigenes senkrechtes Basisrahmenprofil (wie an der Wand),
  // an der Wand sitzt die Türzarge direkt am Kabelkanal; bei B im Oberlichtbereich ein senkrechtes Profil zwischen Glas und Kanal.
  const ccOn = c => c.cable ? c.cc : [];
  const wallSide = (c, s) => c.door !== 'M' && (c.door === 'L') === (s === 'L');
  const ccP = c => ccOn(c).filter(s => !wallSide(c, s)), ccW = c => ccOn(c).filter(s => wallSide(c, s));
  const panelDoor = c => ['L', 'R'].filter(s => !wallSide(c, s) && !ccOn(c).includes(s));   // Türseiten direkt am Seitenteil
  // Abbildungen XL mit Präfix X_ (eindeutig, keine Verwechslung mit den OFFICE-Abbildungen in figures.js)
  const f = n => 'img/xl/fig/X_' + n + '.jpg';
  // Zeichnungen sind für Tür rechts bzw. mittig gezeichnet – bei Tür links gespiegelt (passend zum 3D-Modell)
  const fx = n => c => f(n) + (c.door === 'L' ? '#flip' : '');
  const STRIP = {
    c180: { img: 'img/tools/ezcc.jpg', name: 'CRL-Verbindungsstreifen 180°', nr: 'EZCC', crl: 'EZCC' },
    c90: { img: 'img/tools/ezcl.jpg', name: 'CRL-Verbindungsstreifen 90° Ecke', nr: 'EZCL', crl: 'EZCL' }
  };
  const CC = c => c.ccSize === 130 ? { b: 24, c: 25, parts: ['CC130B', 'CC130C'], fig: 'cc130' } : { b: 22, c: 23, parts: ['CCB', 'CCC'], fig: 'cc80' };
  const CC_TEXT = (c, k) => ({ L: `Kabelkanal <b>(${CC(c).b})</b> links neben dem Türzargenprofil <b>(1)</b> einsetzen – vom Boden bis zur Decke.`, R: `Kabelkanal <b>(${CC(c).b})</b> rechts neben dem Türzargenprofil <b>(1)</b> einsetzen – vom Boden bis zur Decke.`, LR: `Kabelkanäle <b>(${CC(c).b})</b> links und rechts neben dem Türzargenprofil <b>(1)</b> einsetzen – jeweils vom Boden bis zur Decke.` })[k];
  // Adapterprofil XL (Option Fixglas 8–20 mm) – Abbildungen aus dem NY-Kapitel der Längle-Anleitung (S. 51/56)
  const fa = n => 'img/xl/fig/XA_' + n + '.jpg';
  const fg = n => 'img/xl/fig/XG_' + n + '.jpg';   // Lippen der Anschlagdichtung (wie OFFICE)
  const ADAPTER = {
    title: 'Option Fixglas 8–20 mm: Adapterprofil XL einsetzen',
    items: [
      'Für dünneres Fixglas (8–20 mm) wird das Adapterprofil XL <b>(20)</b> mit Klemmköpfen <b>(21)</b> in die Rahmenprofile eingesetzt. Die Anschlagdichtung kommt dann in das Adapterprofil.',
      'Klemmköpfe <b>(21)</b> in die Nut der Rahmenprofile einschieben und mit dem Innensechskantschlüssel (1,5 mm) fixieren – Abstand <b>max. 500 mm</b>.',
      { t: 'Adapterprofil XL <b>(20)</b> auf die Klemmköpfe <b>(21)</b> setzen.', fig: [fa('d1'), fa('d2'), fa('d3')] },
      'Anschlagdichtung in das Adapterprofil einziehen – Lippen je nach Glasdicke: <b>8 mm</b> komplett · <b>10 mm</b> eine Lippe abziehen · <b>12 mm</b> beide Lippen abziehen. Bei <b>14 mm</b> die Anschlagdichtung <b>(8)</b>, bei <b>16 mm</b> die Anschlagdichtung <b>(9)</b> verwenden.',
      'Danach wie in den folgenden Schritten beschrieben verglasen und fixieren.'
    ]
  };

  // ---------------------------------------------------------------- Montageschritte
  const STEPS = [
    {
      id: 'vorbereiten', phase: 'prep', view: 'overview',
      title: 'Profile vorbereiten und Bohrungen setzen',
      parts: c => (ZB(c) ? [1, 3, 5, 'CS'] : [3, 5, 'CS']).concat(ccW(c).length ? [CC(c).parts[0]] : []),
      text: [
        'Profile auf einer weichen Unterlage am Boden auslegen, um Kratzer zu vermeiden. Der Rahmen wird <b>liegend vormontiert</b>.',
        { t: 'In Basisrahmenprofil <b>(3)</b> und Deckenprofil <b>(5)</b> Befestigungslöcher bohren: an beiden Profilenden und entlang des Profils alle <b>30–60 cm</b>.', fig: [fx('drill')] },
        c => !ZB(c) ? null : ZW(c) && ZD(c) ? 'Ebenso im Türzargenprofil <b>(1)</b> an der Wandseite und oben zur Decke.' : ZW(c) ? 'Ebenso im Türzargenprofil <b>(1)</b> an der Wandseite.' : 'Ebenso im Türzargenprofil <b>(1)</b> oben zur Decke.',
        c => ccW(c).length ? 'Liegt ein Kabelkanal an der Wand, das Kabelkanal-Basisprofil ebenso an der Wandseite vorbohren: an beiden Enden und entlang des Profils alle <b>30–60 cm</b>.' : null,
        'Lochgröße und Abstand richten sich nach Untergrund und Schrauben.'
      ],
      notes: ['Besteht ein Seitenteil nur aus <b>einer Glasscheibe</b>, wird oben statt des Deckenbasisrahmenprofils XL <b>(5)</b> (Top Frame XL) ein Basisrahmenprofil XL <b>(3)</b> (Frame XL) eingebaut.', 'Der erforderliche Befestigungsabstand ist abhängig von den jeweiligen Gegebenheiten, insbesondere vom Untergrund und den auftretenden Belastungen, und ist bauseits festzulegen.', 'Die Profile werden in der Regel fertig zugeschnitten geliefert. Bei eigenem Zuschnitt: siehe Reiter <a href="#" data-act="cut-tab">Zuschnitt</a>.',
        { t: 'Profile (3) oder (5) länger als 6 m werden mit dem 180°-Verbinder 41AL-OFFICE-CS verbunden.', fig: [f('long')] }],
      hl: ['p1', 'p2floor', 'p2wall', 'p4']
    },
    {
      id: 'k', phase: 'frame', view: 'detail', cond: c => B(c) || c.door !== 'M' || ccP(c).length > 0,
      title: 'Türrahmen-Ecke auf Gehrung verbinden',
      parts: [1, 12],
      text: [
        { t: 'Waagrechtes und senkrechtes Türzargenprofil <b>(1)</b> auf Gehrung (45°) zusammenstecken und mit dem C-Verbinder <b>(12)</b> verbinden.', fig: [c => f(B(c) ? 'K' : 'KC') + (c.door === 'L' ? '#flip' : ''), c => f('K_ok') + (c.door === 'L' ? '' : '#flip')] },
        'Gehrung dicht zusammenschieben und die Madenschrauben festziehen – kein Versatz.'
      ],
      spots: ['K'], hl: ['p1']
    },
    {
      id: 'n', phase: 'frame', view: 'detail', cond: c => B(c) && (c.door !== 'M' || ccOn(c).length > 0),
      title: 'Türrahmen-Ecke mit Wandprofil darüber verbinden',
      parts: [1, 3, 12, 15],
      text: [
        c => ({ t: c.door === 'M' ? 'An der Türrahmen-Ecke neben dem Kabelkanal den C-Verbinder <b>(12)</b> in die Gehrung der Türzargenprofile <b>(1)</b> einschieben und den CZ-Verbinder XL <b>(15)</b> aufsetzen.' : 'An der wandseitigen Türrahmen-Ecke den C-Verbinder <b>(12)</b> in die Gehrung der Türzargenprofile <b>(1)</b> einschieben und den CZ-Verbinder XL <b>(15)</b> aufsetzen.', fig: [fx('N5')] }),
        c => c.door === 'M' ? 'Senkrechtes Basisrahmenprofil <b>(3)</b> von oben auf den CZ-Verbinder schieben – es läuft neben dem Kabelkanal bis zur Decke.' : 'Senkrechtes Basisrahmenprofil <b>(3)</b> von oben auf den CZ-Verbinder schieben – es läuft an der Wand bis zur Decke.',
        c => c.door !== 'M' && ccP(c).length ? 'Mit Kabelkanal gilt das auch für die Türrahmen-Ecke am Kabelkanal: Dort sitzt im Bereich des Oberlichts ein senkrechtes Basisrahmenprofil <b>(3)</b> zwischen Oberlichtglas und Kabelkanal.' : null,
        c => ccW(c).length ? 'Sitzt der Kabelkanal an der Wand, steht dieses senkrechte Basisrahmenprofil <b>(3)</b> zwischen Oberlichtglas und Kabelkanal.' : null,
        'Alles ausrichten und die Madenschrauben festziehen.'
      ],
      spots: ['N'], hl: ['p1', 'p2wall']
    },
    {
      id: 'l', phase: 'frame', view: 'detail', cond: c => C(c) && panelDoor(c).length > 0,
      title: 'Türrahmen mit Deckenprofil verbinden',
      parts: [1, 5, 12, 15],
      text: [
        { t: 'An der Türrahmen-Ecke zum Seitenteil den C-Verbinder <b>(12)</b> in die Gehrung der Türzargenprofile <b>(1)</b> einschieben und den CZ-Verbinder XL <b>(15)</b> aufsetzen.', fig: [fx('L')] },
        'Deckenprofil <b>(5)</b> des Seitenteils seitlich auf den CZ-Verbinder schieben.',
        'Alles bündig ausrichten und die Madenschrauben festziehen.'
      ],
      spots: ['L'], hl: ['p1', 'p4']
    },
    {
      id: 'j', phase: 'frame', view: 'detail',
      title: 'Deckenprofil mit Wandprofil verbinden',
      parts: [5, 3, 13],
      text: [
        { t: 'CL-Verbinder <b>(13)</b> in das Deckenprofil <b>(5)</b> schieben, das senkrechte Basisrahmenprofil <b>(3)</b> von unten aufschieben.', fig: [fx('J')] },
        'Profile <b>stumpf</b> stoßen (nicht auf Gehrung), ausrichten und die Madenschrauben festziehen.',
        c => ccP(c).length ? 'Ebenso neben dem Kabelkanal: Das Seitenteil hat dort ein eigenes senkrechtes Basisrahmenprofil <b>(3)</b> und wird genauso angeschlossen wie an der Wand.' : null
      ],
      spots: ['J'], hl: ['p4', 'p2wall']
    },
    {
      id: 'i', phase: 'frame', view: 'detail', cond: c => panelDoor(c).length > 0,
      title: 'Basisrahmenprofil mit Türrahmen verbinden',
      parts: [3, 1, 13],
      text: [
        { t: 'CL-Verbinder <b>(13)</b> in das Basisrahmenprofil <b>(3)</b> schieben und das Türzargenprofil <b>(1)</b> von oben aufstecken.', fig: [fx('I')] },
        'Basisrahmenprofil stumpf an den Türrahmen schieben, ausrichten und die Madenschrauben festziehen.',
        c => ccP(c).length ? 'Auf der Seite mit Kabelkanal entfällt dieser Anschluss: Dort bekommt das Seitenteil ein eigenes senkrechtes Basisrahmenprofil <b>(3)</b> – wie an der Wand.' : null
      ],
      spots: ['I'], hl: ['p2floor', 'p1']
    },
    {
      id: 'h', phase: 'frame', view: 'detail',
      title: 'Basisrahmenprofil mit Wandprofil verbinden',
      parts: [3, 12],
      text: [
        { t: 'C-Verbinder <b>(12)</b> in das waagrechte Basisrahmenprofil <b>(3)</b> schieben und das senkrechte Basisrahmenprofil <b>(3)</b> von oben aufstecken – Ecke auf <b>Gehrung</b>.', fig: [fx('H')] },
        'Ecke schließen und die Madenschrauben festziehen.',
        c => ccP(c).length ? 'Ebenso neben dem Kabelkanal: Das Seitenteil hat dort ein eigenes senkrechtes Basisrahmenprofil <b>(3)</b> und wird genauso angeschlossen wie an der Wand.' : null
      ],
      spots: ['H'], hl: ['p2floor', 'p2wall']
    },    {
      id: 'kabelkanal', phase: 'frame', view: 'area', option: true,
      cond: c => c.cable && c.cc.length > 0,
      title: 'Kabelkanal einbauen (Option)',
      parts: c => CC(c).parts,
      text: [
        c => ({ t: CC_TEXT(c, c.cc.length > 1 ? 'LR' : c.cc[0]), fig: ccOn(c).map(sd => 'img/xl/fig/' + CC(c).fig + '_' + (wallSide(c, sd) ? 'wall' : 'panel') + '_' + (sd === 'L' ? 'r' : 'l') + '.jpg') }),   // Schnitte aus CC_XL.pdf (02.12.2026)
        'Der Kabelkanal wird beim Zusammenbau des Rahmens am Boden gleich mit eingebaut und geht <b>immer vom Boden bis zur Decke</b>. Basisrahmen- und Deckenprofil laufen nicht durch – sie werden am Kabelkanal unterbrochen.',
        c => ccP(c).length ? 'Links und rechts vom Kabelkanal steht je ein eigener, vollständiger Rahmen: auf der Türseite das Türzargenprofil <b>(1)</b>, auf der Seitenteil-Seite ein senkrechtes Basisrahmenprofil <b>(3)</b>, in dem das Glas sitzt. Beide Rahmen werden seitlich an den Kabelkanal geschraubt.' : null,
        c => ccW(c).length ? 'Kabelkanal an der Wand: Er sitzt direkt an der Wand und wird – vorgebohrt wie die Wandprofile – an der Wand verschraubt. Das Türzargenprofil <b>(1)</b> wird seitlich an den Kabelkanal geschraubt.' : null,
        c => B(c) ? 'Mit Oberlicht: Im Bereich des Oberlichts sitzt zwischen Oberlichtglas und Kabelkanal ein senkrechtes Basisrahmenprofil <b>(3)</b>.' : null,
        c => `Kabelkanal-Basisprofil <b>(${CC(c).b})</b> seitlich mit dem Türzargenprofil <b>(1)</b> und dem Basisrahmenprofil <b>(3)</b> verschrauben – mit selbstbohrenden Schrauben, verteilt über die ganze Höhe.`,
        c => `Nach der Elektroinstallation das Abdeckprofil <b>(${CC(c).c})</b> an die Gegebenheiten vor Ort anpassen (z. B. Aussparungen für Schalter und Steckdosen), auf Länge zuschneiden und einsetzen.`
      ],
      notes: ['Selbstbohrende Schrauben (Profilverbindung inkl. Befestigungsmittel) werden bauseits beigestellt.'],
      spots: ['cc'], hl: ['cc']
    },

    // Option Eckpfosten (Lena, 11.11.2026): ersetzt die Gehrungsecke – Eckpfosten vom Boden bis zur Decke.
    // Er wird wie die übrigen Profile im Liegen an den Hauptrahmen angeschlossen; die Rückwand folgt nach dem Aufstellen.
    {
      id: 'cp-winkel', phase: 'frame', view: 'detail', cond: c => c.corner && c.post, option: true,
      title: 'Eckpfosten vorbereiten',
      parts: ['FC', 13, 12],
      text: [
        'Der Eckpfosten <b>(26)</b> geht <b>immer vom Boden bis zur Decke</b>. Basisrahmen- und Deckenprofil laufen nicht durch – sie werden am Eckpfosten unterbrochen und stoßen stumpf an.',
        { t: 'Oben zwei CL-Verbinder <b>(13)</b> und unten zwei C-Verbinder <b>(12)</b> in den Eckpfosten <b>(26)</b> einschieben.', fig: ['img/xl/fig/XCP_post_t.jpg', 'img/xl/fig/XCP_post_b.jpg'], row: true },
        'Madenschrauben erst nach dem Anschließen der Profile festziehen.'
      ],
      spots: ['M'], hl: ['cpost']
    },
    {
      id: 'cp-haupt', phase: 'frame', view: 'detail', cond: c => c.corner && c.post, option: true,
      title: 'Eckpfosten an den Hauptrahmen anschließen',
      parts: ['FC', 3, 5, 13, 12],
      text: [
        'Den Eckpfosten noch im Liegen – wie zuvor die Basisrahmenprofile – am Ende des Hauptrahmens zur Ecke anschließen.',
        { t: 'Basisrahmenprofil <b>(3)</b> unten auf einen C-Verbinder <b>(12)</b> und Deckenprofil <b>(5)</b> oben auf einen CL-Verbinder <b>(13)</b> schieben und stumpf (90°) an den Eckpfosten <b>(26)</b> stoßen.', fig: ['img/xl/fig/XCP_join_a.jpg'] },
        'Ausrichten und die Madenschrauben dieser beiden Verbinder festziehen. Die zweiten Verbinder bleiben für die Rückwand frei.'
      ],
      spots: ['M'], hl: ['cpost', 'p4', 'p2floor']
    },
    {
      id: 'aufstellen', phase: 'set', view: 'overview',
      title: 'Rahmen aufstellen',
      parts: [],
      text: [
        'Den vormontierten Rahmen zu zweit (bei Bedarf mit mehreren Personen) gleichmäßig vom Boden aufheben und an der vorgesehenen Position aufstellen.',
        c => c.corner && c.post ? 'Der Eckpfosten ist bereits am Hauptrahmen angeschlossen und wird mit aufgestellt.' : null
      ],
      hl: ['p1', 'p2floor', 'p2wall', 'p4']
    },
    {
      id: 'm', phase: 'set', view: 'detail', cond: c => c.corner && !c.post,
      title: 'Ecke 90° verbinden (Ecklösung)',
      parts: [5, 3, 14],
      text: [
        'Rahmen der Rückwand an den Hauptrahmen stellen.',
        { t: 'Oben die Deckenprofile <b>(5)</b> und unten die Basisrahmenprofile <b>(3)</b> jeweils mit einem 90°-Eckverbinder <b>(14)</b> auf Gehrung verbinden.', fig: [f('M_top'), f('M')] },
        'Je Verbinder die Madenschrauben festziehen.'
      ],
      spots: ['M'], hl: ['p4', 'p2floor']
    },
    {
      id: 'cp-anschluss', phase: 'set', view: 'detail', cond: c => c.corner && c.post, option: true,
      title: 'Rückwand an den Eckpfosten anschließen',
      parts: ['FC', 3, 5, 13, 12],
      text: [
        'Rahmen der Rückwand an den aufgestellten Hauptrahmen mit Eckpfosten heranführen.',
        { t: 'Basisrahmenprofil <b>(3)</b> der Rückwand unten auf den zweiten C-Verbinder <b>(12)</b> und Deckenprofil <b>(5)</b> oben auf den zweiten CL-Verbinder <b>(13)</b> schieben und stumpf (90°) an den Eckpfosten <b>(26)</b> stoßen.', fig: ['img/xl/fig/XCP_join_b.jpg'] },
        'Madenschrauben der Verbinder festziehen.'
      ],
      notes: ['Der Eckpfosten wird nicht zusätzlich an Boden oder Decke verschraubt: Er ist nur über die Verbinder mit den Basisrahmen- und Deckenprofilen verbunden und über die Clipprofile mit den Gläsern.'],
      spots: ['M'], hl: ['cpost', 'p4', 'p2floor']
    },
    {
      id: 'ausrichten', phase: 'set', view: 'overview',
      title: 'Rahmen ausrichten',
      parts: [],
      text: [
        { t: 'Rahmen mit Wasserwaage oder Linienlaser ausrichten: Er muss <b>lotrecht, waagrecht und rechtwinklig</b> stehen und darf nicht verdreht sein. Sind Boden, Wände oder Decke schief oder uneben, den Rahmen an den Befestigungspunkten entsprechend unterlegen bzw. hinterlegen – nicht dem Bauwerk folgen.', fig: [f('align')] },
        '<b>Ausnahme:</b> Manche Anlagen sind bewusst so geplant, dass sie dem Wand- bzw. Deckenverlauf folgen. In diesen Fällen den Rahmen <b>nicht</b> automatisch lotrecht, waagrecht und rechtwinklig ausrichten. Die Ausrichtung ist je nach Anlage immer mit den Planvorgaben abzugleichen.'
      ],
      hl: ['p1', 'p2floor', 'p2wall', 'p4']
    },
    {
      id: 'befestigen', phase: 'set', view: 'overview',
      title: 'Rahmen befestigen',
      parts: c => (ZB(c) ? [1, 3, 5] : [3, 5]).concat(ccW(c).length ? [CC(c).parts[0]] : []),
      text: [
        { t: 'Deckenprofil <b>(5)</b> an der Decke verschrauben.', fig: [f('fasten_ceiling')] },
        { t: 'Basisrahmenprofile <b>(3)</b> an Wand und Boden verschrauben.', fig: [f('fasten_wall'), f('fasten_floor')] },
        c => !ZB(c) ? null : { t: ZW(c) && ZD(c) ? 'Türzargenprofil <b>(1)</b> an der Wand und oben an der Decke verschrauben.' : ZW(c) ? 'Türzargenprofil <b>(1)</b> an der Wand verschrauben.' : 'Türzargenprofil <b>(1)</b> oben an der Decke verschrauben.', fig: [f('fasten_frame')] },
        c => ccW(c).length ? 'Kabelkanal an der Wand: das Kabelkanal-Basisprofil wie die Wandprofile an der Wand verschrauben.' : null,
        'Befestigungspunkte alle <b>30–60 cm</b>; Schrauben und Dübel passend zum Untergrund wählen.'
      ],
      notes: ['Der erforderliche Befestigungsabstand ist abhängig von den jeweiligen Gegebenheiten, insbesondere vom Untergrund und den auftretenden Belastungen, und ist bauseits festzulegen.', 'Schraubenköpfe müssen bündig sitzen. Spalt zwischen Profil und Mauerwerk gegebenenfalls hinterfüllen. Im Bereich der Befestigungspunkte unterlegen.'],
      hl: ['p1', 'p2floor', 'p2wall', 'p4']
    },
    {
      id: 'anschlag', phase: 'glass', view: 'overview',
      title: 'Anschlagdichtung einsetzen',
      parts: c => c.post ? [7, 8, 9, 20, 21, 4] : [7, 8, 9, 20, 21],
      text: [
        { t: 'Lippen der Anschlagdichtung <b>(7)</b> je nach Glasdicke der Fixverglasung entfernen: <b>20 mm</b> komplett verwenden · <b>22 mm</b> eine Lippe abziehen · <b>24 mm</b> beide Lippen abziehen. Bei <b>26 mm</b> die Anschlagdichtung <b>(8)</b>, bei <b>28 mm</b> die Anschlagdichtung <b>(9)</b> verwenden.', fig: [fg('a'), fg('b')], row: true },
        { t: 'Anschlagdichtung in Deckenprofil <b>(5)</b>, Basisrahmenprofile <b>(3)</b> und Türzargenprofil <b>(1)</b> einziehen.', fig: [{ src: f('g_5'), size: 'md' }, { src: f('g_3'), size: 'md' }, { src: f('g_1'), size: 'md' }] },
        c => c.post ? { t: '<b>Eckpfosten (26):</b> Anschlagdichtung <b>(7)</b> in die Glasnut einziehen. Für die zweite Glasseite zuerst die Anschlagdichtung <b>(7)</b> in das Clipprofil <b>(4)</b> einziehen (1), dann das Clipprofil in den Eckpfosten einclipsen (2). Clipprofile und Dichtungen am Eckpfosten auf Länge schneiden: Länge des Eckpfostens minus Basisrahmen- und Deckenprofil.', fig: ['img/xl/fig/XCP_sec_a.jpg'] } : null
      ],
      more: ADAPTER,
      extraTitle: 'Anschlagdichtung nach Glasdicke', extraHtml: TABLE_LIPPEN,
      hl: ['p1', 'p2floor', 'p2wall', 'p4'],
      notes: ['Die geschlossene Seite der Anschlagdichtung <b>(7)</b> (Abrissdichtung) muss immer auf der Außenseite liegen – also zum Glas hin, nicht zum Profil.'],
    },
    {
      id: 'kloetze', phase: 'glass', view: 'area',
      title: 'Verglasungsblöcke setzen',
      parts: [],
      text: [
        { t: 'Verglasungsblöcke ca. <b>10 cm</b> von der linken und rechten Glaskante entfernt in das Basisrahmenprofil <b>(3)</b> legen.', fig: [f('blocks_3')] },
        c => B(c) ? { t: 'Für das Oberlicht ebenso Blöcke auf das waagrechte Türzargenprofil <b>(1)</b> legen.', fig: [f('blocks_1')] } : null
      ],
      notes: ['Verglasungsblöcke 80 × 30 mm, Höhe 2–5 mm je nach erforderlichem Abstand.'],
      spots: ['blocks'], spotLimit: 1, hl: ['blocks']
    },
    {
      id: 'glas-seite', phase: 'glass', view: 'area',
      title: c => c.door === 'M' ? 'Seitenteile verglasen' : 'Seitenteil verglasen',
      parts: [],
      text: [
        c => ({ t: c.frameT ? 'Jedes Seitenteil besteht in der Regel aus <b>zwei Gläsern</b>, die mit dem Glasstoßprofil XL <b>(6)</b> verbunden werden (nächster Schritt). Glas zuerst <b>oben</b> in das Deckenprofil <b>(5)</b> einführen.' : 'Jedes Seitenteil besteht in der Regel aus <b>zwei Gläsern</b>. Glas zuerst <b>oben</b> in das Deckenprofil <b>(5)</b> einführen.', fig: [f('glass_up_a'), f('glass_up_b')] }),
        { t: 'Dann <b>unten</b> in das Basisrahmenprofil <b>(3)</b> einschwenken und auf die Verglasungsblöcke absetzen.', fig: [f('glass_down_a'), f('glass_down_b')] },
        { t: 'Glas gerade einsetzen – nicht verkanten.', fig: [{ src: f('glass_bad'), size: 'sm' }, { src: f('glass_good'), size: 'sm' }], row: true },
        c => c.frameT ? null : { t: 'Glasstoß zwischen den beiden Gläsern (ohne Glasstoßprofil): <b>3 mm</b> Fuge – mit Silikon oder dem CRL-Verbindungsstreifen <b>EZCC</b> (180°) schließen. Gläser lotrecht ausrichten.', fig: [f('strip')] },
        c => c.corner && !c.post ? 'Ecklösung: Glasfuge an der 90°-Ecke mit Silikon oder dem CRL-Verbindungsstreifen <b>EZCL</b> (90° Ecke) schließen.' : null,
        c => c.post ? 'Eckpfosten: Beide Gläser an der Ecke sitzen im Eckpfosten <b>(26)</b> und werden mit Anschlag- und Fixierdichtung abgedichtet – Silikonfuge bzw. Verbindungsstreifen EZCL entfallen.' : null
      ],
      notes: ['Besteht ein Seitenteil nur aus <b>einer Glasscheibe</b>, wird oben statt des Deckenbasisrahmenprofils XL <b>(5)</b> (Top Frame XL) ein Basisrahmenprofil XL <b>(3)</b> (Frame XL) eingebaut.', 'Nur ESG, VSG oder VSG aus ESG verwenden.', c => c.frameT ? null : { t: 'Glasfuge 3 mm: Silikonfuge oder CRL-Verbindungsstreifen (180°).', tools: [STRIP.c180] }, c => c.corner && !c.post ? { t: 'Glasfuge an der Ecke: Silikonfuge oder CRL-Verbindungsstreifen (90° Ecke).', tools: [STRIP.c90] } : null],
      spots: ['glass'], hl: ['glass']
    },
    {
      id: 'glas-ober', phase: 'glass', view: 'area', cond: B,
      title: 'Oberlicht verglasen',
      parts: [],
      text: [
        { t: 'Oberlichtglas oben in das Deckenprofil <b>(5)</b> einführen.', fig: [f('over_up_a'), f('over_up_b')] },
        { t: 'Unten in das waagrechte Türzargenprofil <b>(1)</b> einschwenken und auf die Verglasungsblöcke absetzen.', fig: [f('over_down_a'), f('over_down_b')] },
        c => c.frameT
          ? 'Glasstoß zum Seitenteil: Abstand der Glaskanten für das Glasstoßprofil XL <b>(6)</b> – Einbau im nächsten Schritt. Glas lotrecht ausrichten.'
          : { t: 'Glasstoß zum Seitenteil (ohne Glasstoßprofil): <b>3 mm</b> Fuge – mit Silikon oder dem CRL-Verbindungsstreifen <b>EZCC</b> (180°) schließen. Glas lotrecht ausrichten.', fig: [f('strip')] }
      ],
      notes: [c => c.frameT ? null : { t: 'Glasfuge 3 mm: Silikonfuge oder CRL-Verbindungsstreifen (180°).', tools: [STRIP.c180] }],
      spots: ['over'], hl: ['over']
    },
    {
      id: 'glasstoss', phase: 'glass', view: 'area', cond: c => c.frameT,
      title: 'Glasstoßprofil XL einsetzen',
      parts: [6, 7, 4, 10],
      text: [
        c => B(c) && c.frameT ? `Glasstoßprofile XL <b>(6)</b> an allen Glasstößen setzen: in den Seitenteilen sowie zwischen Oberlicht und Seitenteil${c.door === 'M' ? ' (links und rechts der Tür)' : ''}.` : 'Glasstoßprofil XL <b>(6)</b> in jedem Seitenteil zwischen den beiden Gläsern setzen.',
        { t: 'Anschlagdichtungen <b>(7)</b> beidseitig in das Glasstoßprofil XL <b>(6)</b> einziehen.', fig: [f('T_a')] },
        { t: 'Glasstoßprofil zwischen die beiden Glasscheiben setzen, Clipprofile <b>(4)</b> von der Gegenseite einclipsen und Fixierdichtungen <b>(10)</b> eindrücken.', fig: [f('T_b'), f('T_c')], row: true },
        'Zwischen Glasstoßprofil und Decken- bzw. Basisrahmenprofil ist <b>kein Verbinder</b> notwendig – das Profil wird in die Glasfuge gesetzt und wie beschrieben fixiert.'
      ],
      notes: ['Die geschlossene Seite der Anschlagdichtung <b>(7)</b> (Abrissdichtung) muss immer auf der Außenseite liegen – also zum Glas hin, nicht zum Profil.'],
      spots: ['frameT'], hl: ['frameT']
    },
    {
      id: 'fixierung', phase: 'glass', view: 'overview',
      title: 'Fixierdichtung und Clipprofil einsetzen',
      parts: c => c.post ? [10, 4, 'FC'] : [10, 4],
      text: [
        { t: '<b>Deckenprofil (5):</b> Fixierdichtung <b>(10)</b> von unten zwischen Glas und Profil eindrücken.', fig: [f('fix_5a'), f('fix_5b')] },
        { t: '<b>Basisrahmenprofil (3):</b> zuerst Clipprofil <b>(4)</b> einclipsen, dann Fixierdichtung <b>(10)</b> zwischen Glas und Clipprofil eindrücken.', fig: [f('fix_3a'), f('fix_3b')] },
        { t: '<b>Türzargenprofil (1):</b> Fixierdichtung <b>(10)</b> zwischen Glas und Profil eindrücken.', fig: [f('fix_1a'), f('fix_1b')] },
        c => c.post ? { t: '<b>Eckpfosten (26):</b> Fixierdichtung <b>(10)</b> zwischen Glas und Profil eindrücken. Auf der zweiten Glasseite zuerst das Clipprofil <b>(4)</b> einclipsen (1), dann die Fixierdichtung <b>(10)</b> zwischen Glas und Clipprofil eindrücken (2).', fig: ['img/xl/fig/XCP_sec_b1.jpg', 'img/xl/fig/XCP_sec_b2.jpg'] } : null
      ],
      notes: [{ t: 'Tipp: Glasreiniger und Vinylroller erleichtern das Einsetzen der Dichtung.', tools: [
        { img: 'img/tools/glasreiniger.jpg', name: 'Glasreiniger', nr: 'EB1701', crl: 'EB1701' },
        { img: 'img/tools/vinylroller.jpg', name: 'Vinylroller', nr: 'AL-VINYLROLLER', crl: 'VR10' }
      ] }],
      hl: ['p1', 'p2floor', 'p2wall', 'p4']
    },
    // ---- Tür
    {
      id: 'schliessblech', phase: 'door', view: 'detail',
      title: 'Schließblech montieren',
      parts: [1, 16, 17, 18, 2],
      text: [
        { t: 'Das Schließblech XL <b>(17)</b> wird mit Hammerkopfmuttern XL <b>(16)</b> am Türzargenprofil <b>(1)</b> befestigt: Zwei Hammerkopfmuttern an der Schlossseite in die Nut einsetzen und eindrehen – Einbauposition laut Tabelle (ganz unten). Schließblech mit zwei Senkkopfschrauben befestigen – <b>max. 6 Nm</b>.', fig: [f('strike'), { src: f('nuts_h'), size: 'md' }] },
        'Clipprofil <b>(2)</b> ober- und unterhalb des Schließblechs bauseits auf Maß zuschneiden und einclipsen. Die Ausfräsung für das Türschloss erfolgt vor Ort.',
        () => window.BR && window.BR.id === 'crl' ? null : '<b>Option:</b> Bei hohen Schlössern wird das Schließblech Dorma/WSS XL <b>(18)</b> verwendet – Befestigung ebenfalls mit zwei Hammerkopfmuttern und Senkkopfschrauben.'
      ],
      extraTitle: 'Einbauposition Hammerkopfmutter XL', extraHtml: TABLE_HKM,
      spots: ['strike'], hl: ['strike']
    },
    {
      id: 'tuer', phase: 'door', view: 'area',
      title: 'Türblatt einsetzen',
      parts: [],
      text: [
        { t: 'Türglas in die vorgesehene Position stellen. Abstand Boden–Glas laut Plan mit passenden Verglasungsklötzen unterlegen.', fig: [f('door_floor')] },
        { t: 'Spalt zwischen Glas und Profil laut Plan mit Verglasungsklötzen vorübergehend fixieren.', fig: [{ src: f('door_bad'), size: 'sm' }, { src: f('door_good'), size: 'sm' }], row: true }
      ],
      spots: ['door'], hl: ['door']
    },
    {
      id: 'baender', phase: 'door', view: 'area',
      title: 'Türbänder montieren',
      parts: [1, 16, 19],
      text: [
        'Türbänder nach Herstellerangaben montieren.'
      ],
      spots: ['hinge'], hl: ['hinge']
    },
    {
      id: 'schloss', phase: 'door', view: 'area',
      title: 'Bänder schließen und Schloss montieren',
      parts: [],
      text: [
        { t: 'Bänder auf das Türglas schließen; Gegenplatten auf der Gegenseite nach Herstellerangabe montieren.', fig: [f('close')] },
        'Die zur Positionierung verwendeten Verglasungsklötze entfernen, sobald die Bänder am Türglas montiert sind.',
        'Schloss nach Herstellerangabe montieren.',
        'Tür auf leichten Lauf und gleichmäßige Fugen prüfen.'
      ],
      spots: ['handle'], hl: ['handle', 'hinge']
    },
    {
      id: 'zarge-rein', phase: 'door', view: 'area',
      title: 'Zargendichtung eindrücken',
      parts: [11],
      text: [
        { t: 'Zargendichtung XL <b>(11)</b> rundum in das Türzargenprofil <b>(1)</b> eindrücken.', fig: [f('gasket_door')] }
      ],
      spots: ['frameMid'], hl: ['g8']
    },
    {
      id: 'reinigen', phase: 'end', view: 'overview',
      title: 'Anlage reinigen',
      parts: [],
      text: [
        'Gesamte Anlage und Glas reinigen.',
        'Zement, Gips oder Mörtelreste auf dem Aluminium sofort mit Wasser und milder Seife entfernen – keine scharfen oder alkalischen Reiniger.'
      ],
      hl: []
    }
  ];
  // leere Hinweise entfernen
  STEPS.forEach(s => { if (s.notes) s.notes = s.notes.filter(n => n !== undefined); });

  const GENERAL = `
<h4>Allgemeine Montagehinweise</h4>
<ul>
  <li>Nur mit von Längle für die Einbausituation geplanten und freigegebenen Komponenten montieren. Freigegebene Planung bzw. Systemzeichnung hat Vorrang.</li>
  <li>Montage ausschließlich durch Fachpersonal, nur unbeschädigte Produkte verwenden.</li>
  <li>Bauteile lotrecht, waagrecht und rechtwinklig montieren; nur die vorgesehenen Befestigungsmittel verwenden.</li>
  <li>Nur ESG, VSG oder VSG aus ESG verwenden.</li>
  <li>Nur für den Innenbereich – nicht für Dusche, Sauna, Schwimm-/Solebad oder Räume mit Chemikalien (z. B. Chlor).</li>
  <li>Dichtstoffe müssen mit allen angrenzenden Materialien verträglich sein.</li>
</ul>
<h4>OFFICE XL</h4>
<ul>
  <li>Glastür 10–12 mm, Fixverglasung 20–28 mm (mit Adapterprofil XL zusätzlich 8–20 mm).</li>
  <li>Seitenteile sind immer mindestens zweiteilig und werden mit dem Glasstoßprofil XL verbunden.</li>
</ul>
<h4>Aluminium richtig behandeln</h4>
<ul>
  <li>Profile geschützt und trocken lagern, von Wasser, Schlamm und Spritzwasser fernhalten.</li>
  <li>Ware sofort nach Übergabe auf Vollständigkeit prüfen, Mängel innerhalb von 8 Werktagen melden.</li>
  <li>Nach der Montage schützen: Zement, Gips oder Reinigungsmittel sofort mit Wasser und milder Seife entfernen.</li>
</ul>
<h4>Anzahl Türbänder</h4>
${TABLE_BAENDER}
<p class="small">Garantie: 5 Jahre ab Übergabe.</p>
`;

  window.OFFICE_XL = { PARTS, PART_ORDER, VARIANTS, PHASES, STEPS, GENERAL };
})();
