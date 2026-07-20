// Beispieldaten für die Studi-Demo.
// Themen stammen aus dem CGBV Kurs (D_CGBV_2023.xlsx),
// auf einen zusammenhängenden Ausschnitt "Digitale Grundlagen" gekürzt, damit der Abhängigkeitsgraph im Interview überschaubar bleibt


var COURSE = {
  title: 'Grundlagen der Digitalisierung',
  options: [
    { value: 'gdd', label: 'Grundlagen der Digitalisierung', semester: 'WiSe 25/26', fach: 'Medieninformatik (B.Sc.)' },
    { value: 'ci', label: 'Grundlagen der Computational Intelligence', semester: 'SoSe 26', fach: 'Digital Humanities (M.A.)' },
    { value: 'sed', label: 'Survey and Experiment Design', semester: 'SoSe 26', fach: 'Digital Humanities (M.A.)' }
  ]
};

// id =  Schlüssel, label = Anzeigename, category = Gruppierung fürs UI,
// prereqs = IDs der Themen, die vorausgesetzt werden
var TOPICS = [
  { id: 'addition', label: 'Addition', category: 'Zahlensysteme', prereqs: [] },
  { id: 'multiplikation', label: 'Multiplikation', category: 'Zahlensysteme', prereqs: ['addition'] },
  { id: 'natzahlen', label: 'Natürliche Zahlen', category: 'Zahlensysteme', prereqs: [] },
  { id: 'dezimalsystem', label: 'Dezimalsystem', category: 'Zahlensysteme', prereqs: [] },
  { id: 'zahlensysteme', label: 'Zahlensysteme', category: 'Zahlensysteme', prereqs: ['natzahlen', 'multiplikation'] },
  { id: 'binaerzahlen', label: 'Binärzahlen', category: 'Zahlensysteme', prereqs: ['zahlensysteme', 'dezimalsystem'] },
  { id: 'hexadezimalzahlen', label: 'Hexadezimalzahlen', category: 'Zahlensysteme', prereqs: ['zahlensysteme', 'binaerzahlen'] },
  { id: 'add_binaer', label: 'Addition von Binärzahlen', category: 'Zahlensysteme', prereqs: ['binaerzahlen', 'addition'] },
  { id: 'zweierkomplement', label: 'Zweierkomplementdarstellung', category: 'Zahlensysteme', prereqs: ['add_binaer'] },
  { id: 'boolesche_op', label: 'Boolesche Operatoren', category: 'Zahlensysteme', prereqs: [] },
  { id: 'bitweise_op', label: 'Bitweise Operatoren', category: 'Zahlensysteme', prereqs: ['binaerzahlen', 'boolesche_op'] },

  { id: 'bits', label: 'Bits', category: 'Codierung', prereqs: ['binaerzahlen'] },
  { id: 'bytes', label: 'Bytes', category: 'Codierung', prereqs: ['bits', 'binaerzahlen'] },
  { id: 'datentypen', label: 'Datentypen', category: 'Codierung', prereqs: ['bytes', 'binaerzahlen'] },
  { id: 'zeichenvorrat', label: 'Zeichenvorrat', category: 'Codierung', prereqs: [] },
  { id: 'codierung', label: 'Codierung', category: 'Codierung', prereqs: ['zeichenvorrat'] },
  { id: 'ascii', label: 'ASCII', category: 'Codierung', prereqs: ['codierung', 'hexadezimalzahlen'] },
  { id: 'unicode', label: 'Unicode', category: 'Codierung', prereqs: ['codierung', 'hexadezimalzahlen'] },
  { id: 'utf8', label: 'UTF-8', category: 'Codierung', prereqs: ['bytes', 'unicode', 'ascii', 'hexadezimalzahlen'] },

  { id: 'informationsgehalt', label: 'Informationsgehalt', category: 'Kompression & Fehlerkorrektur', prereqs: [] },
  { id: 'entropie', label: 'Entropie', category: 'Kompression & Fehlerkorrektur', prereqs: ['informationsgehalt', 'bits'] },
  { id: 'binaercodierung', label: 'Binärcodierung', category: 'Kompression & Fehlerkorrektur', prereqs: ['binaerzahlen', 'codierung'] },
  { id: 'effiziente_codierung', label: 'Effiziente Codierung', category: 'Kompression & Fehlerkorrektur', prereqs: ['binaercodierung'] },
  { id: 'huffman', label: 'Huffman-Codierung', category: 'Kompression & Fehlerkorrektur', prereqs: ['effiziente_codierung', 'entropie'] },
  { id: 'paritaet', label: 'Parität', category: 'Kompression & Fehlerkorrektur', prereqs: ['bits'] },
  { id: 'hamming_code', label: 'Hamming-Code', category: 'Kompression & Fehlerkorrektur', prereqs: ['paritaet', 'bits'] },

  { id: 'datei', label: 'Datei', category: 'Dateiformate', prereqs: [] },
  { id: 'plaintext', label: 'Plain-Text-Dateiformate', category: 'Dateiformate', prereqs: ['codierung', 'datei'] },
  { id: 'binaerformate', label: 'Binäre Dateiformate', category: 'Dateiformate', prereqs: ['datei', 'bytes', 'hexadezimalzahlen'] },
  { id: 'zip', label: 'ZIP', category: 'Dateiformate', prereqs: ['effiziente_codierung', 'huffman'] }
];

// Simulierte Kommiliton*innen-Profile für den Team-Matching-Vorschlag.
// "known" = Themen, die die Person laut Swipe schon kennt.
var MOCK_STUDIS = [
  { name: 'Jana', known: ['addition', 'multiplikation', 'natzahlen', 'dezimalsystem', 'zahlensysteme', 'binaerzahlen', 'bits', 'bytes'] },
  { name: 'Tom', known: ['addition', 'multiplikation', 'natzahlen', 'dezimalsystem', 'zahlensysteme', 'binaerzahlen', 'hexadezimalzahlen', 'ascii', 'unicode', 'utf8'] },
  { name: 'Mira', known: ['informationsgehalt', 'entropie', 'bits', 'binaercodierung', 'effiziente_codierung', 'huffman'] },
  { name: 'Lukas', known: ['addition', 'natzahlen', 'dezimalsystem'] },
  { name: 'Sofia', known: ['zeichenvorrat', 'codierung', 'plaintext', 'datei', 'binaerformate', 'zip'] }
];
