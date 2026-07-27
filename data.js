// Beispieldaten für die Studi-Demo.
// Themen stammen aus dem CGBV Kurs (D_CGBV_2023.xlsx),
// auf einen zusammenhängenden Ausschnitt "Digitale Grundlagen" gekürzt, damit der Abhängigkeitsgraph im Interview überschaubar bleibt


var COURSE = {
  title: 'Grundlagen der Digitalisierung',
  options: [
    { value: 't1', label: 'Kurs 1', semester: 'WiSe 26/27', fach: 'Medieninformatik (B.Sc.)' },
    { value: 't2', label: 'Kurs 2', semester: 'SoSe 27', fach: 'Digital Humanities (M.A.)' },
    { value: 't3', label: 'Kurs 3', semester: 'SoSe 27', fach: 'Digital Humanities (M.A.)' }
  ]
};

// id =  Schlüssel, label = Anzeigename, category = Gruppierung fürs UI,
// competency = "Ich kann..."-Formulierung (kompetenzorientiert, aus Pilotinterview-Feedback),
// explanation = kurze Erklärung, was mit dem Thema konkret gemeint ist,
// resources = simuliertes verlinktes Lernmaterial zum Thema,
// prereqs = IDs der Themen, die vorausgesetzt werden
var TOPICS = [
  { id: 'addition', label: 'Addition', competency: 'Ich kann zwei Zahlen addieren.', explanation: 'Grundrechenart: Zusammenzählen von Zahlen.', resources: [{ type: 'uebung', label: 'Rechenübung: Kopfrechnen Addition' }], category: 'Zahlensysteme', prereqs: [] },
  { id: 'multiplikation', label: 'Multiplikation', competency: 'Ich kann zwei Zahlen multiplizieren.', explanation: 'Wiederholte Addition derselben Zahl.', resources: [{ type: 'uebung', label: 'Rechenübung: Einmaleins auffrischen' }], category: 'Zahlensysteme', prereqs: ['addition'] },
  { id: 'natzahlen', label: 'Natürliche Zahlen', competency: 'Ich weiß, was natürliche Zahlen sind (0, 1, 2, 3, …).', explanation: 'Positive ganze Zahlen (und die Null), Basis des Zählens.', resources: [{ type: 'artikel', label: 'Kurzartikel: Zahlbereiche im Überblick' }], category: 'Zahlensysteme', prereqs: [] },
  { id: 'dezimalsystem', label: 'Dezimalsystem', competency: 'Ich kann erklären, wie das Zehnersystem aufgebaut ist.', explanation: 'Das gewohnte Zahlensystem mit den Ziffern 0–9, das wir im Alltag nutzen.', resources: [{ type: 'video', label: 'Erklärvideo: Das Zehnersystem' }], category: 'Zahlensysteme', prereqs: [] },
  { id: 'zahlensysteme', label: 'Zahlensysteme', competency: 'Ich kann erklären, was ein Stellenwertsystem ist.', explanation: 'Allgemeines Prinzip, wie Zahlen in unterschiedlichen Basen dargestellt werden.', resources: [{ type: 'artikel', label: 'Skript: Stellenwertsysteme allgemein' }], category: 'Zahlensysteme', prereqs: ['natzahlen', 'multiplikation'] },
  { id: 'binaerzahlen', label: 'Binärzahlen', competency: 'Ich kann eine Dezimalzahl in eine Binärzahl umwandeln.', explanation: 'Zahlensystem mit nur zwei Ziffern (0 und 1), Basis aller digitalen Datenverarbeitung.', resources: [{ type: 'video', label: 'Erklärvideo: Dezimal → Binär umwandeln' }], category: 'Zahlensysteme', prereqs: ['zahlensysteme', 'dezimalsystem'] },
  { id: 'hexadezimalzahlen', label: 'Hexadezimalzahlen', competency: 'Ich kann eine Binärzahl in eine Hexadezimalzahl umwandeln.', explanation: 'Zahlensystem zur Basis 16, oft genutzt, um Binärzahlen kompakter darzustellen.', resources: [{ type: 'tool', label: 'Interaktiver Umrechner: Bin ↔ Hex' }], category: 'Zahlensysteme', prereqs: ['zahlensysteme', 'binaerzahlen'] },
  { id: 'add_binaer', label: 'Addition von Binärzahlen', competency: 'Ich kann zwei Binärzahlen schriftlich addieren.', explanation: 'Rechenregeln für die Addition im Binärsystem, inklusive Übertrag.', resources: [{ type: 'uebung', label: 'Übung: Binäre Addition mit Übertrag' }], category: 'Zahlensysteme', prereqs: ['binaerzahlen', 'addition'] },
  { id: 'zweierkomplement', label: 'Zweierkomplementdarstellung', competency: 'Ich kann erklären, wie negative Zahlen binär dargestellt werden.', explanation: 'Verfahren zur Darstellung negativer Zahlen im Binärsystem.', resources: [{ type: 'video', label: 'Erklärvideo: Negative Zahlen binär darstellen' }], category: 'Zahlensysteme', prereqs: ['add_binaer'] },
  { id: 'boolesche_op', label: 'Boolesche Operatoren', competency: 'Ich kenne die Operatoren UND, ODER, NICHT.', explanation: 'Logische Verknüpfungen, die Wahr/Falsch-Werte verarbeiten.', resources: [{ type: 'artikel', label: 'Skript: Boolesche Algebra Grundlagen' }], category: 'Zahlensysteme', prereqs: [] },
  { id: 'bitweise_op', label: 'Bitweise Operatoren', competency: 'Ich kann boolesche Operatoren auf einzelne Bits einer Zahl anwenden.', explanation: 'Anwendung logischer Operatoren direkt auf die Bits einer Zahl.', resources: [{ type: 'tool', label: 'Interaktives Beispiel: Bitweise Operatoren' }], category: 'Zahlensysteme', prereqs: ['binaerzahlen', 'boolesche_op'] },

  { id: 'bits', label: 'Bits', competency: 'Ich weiß, was ein Bit ist.', explanation: 'Kleinste Informationseinheit, kann 0 oder 1 sein.', resources: [{ type: 'artikel', label: 'Kurzartikel: Was ist ein Bit?' }], category: 'Codierung', prereqs: ['binaerzahlen'] },
  { id: 'bytes', label: 'Bytes', competency: 'Ich weiß, dass ein Byte aus 8 Bit besteht.', explanation: 'Gruppe von 8 Bit, gängige Speichereinheit.', resources: [{ type: 'artikel', label: 'Kurzartikel: Byte & gängige Vielfache (KB, MB, …)' }], category: 'Codierung', prereqs: ['bits', 'binaerzahlen'] },
  { id: 'datentypen', label: 'Datentypen', competency: 'Ich kann Beispiele für Datentypen nennen (z. B. Zahl, Zeichen).', explanation: 'Kategorien, wie Daten im Computer strukturiert und interpretiert werden.', resources: [{ type: 'video', label: 'Erklärvideo: Datentypen im Überblick' }], category: 'Codierung', prereqs: ['bytes', 'binaerzahlen'] },
  { id: 'zeichenvorrat', label: 'Zeichenvorrat', competency: 'Ich weiß, was ein Zeichenvorrat ist.', explanation: 'Menge aller Zeichen (Buchstaben, Ziffern, Symbole), die ein System darstellen kann.', resources: [{ type: 'artikel', label: 'Skript: Zeichenvorrat & Zeichensätze' }], category: 'Codierung', prereqs: [] },
  { id: 'codierung', label: 'Codierung', competency: 'Ich kann erklären, was Codierung bedeutet.', explanation: 'Zuordnung von Zeichen zu Zahlen(-folgen), damit sie im Computer gespeichert werden können.', resources: [{ type: 'video', label: 'Erklärvideo: Was ist Codierung?' }], category: 'Codierung', prereqs: ['zeichenvorrat'] },
  { id: 'ascii', label: 'ASCII', competency: 'Ich kenne den Aufbau von ASCII.', explanation: 'Ältere Zeichencodierung für englische Buchstaben, Ziffern und Symbole (7 Bit).', resources: [{ type: 'tool', label: 'ASCII-Tabelle zum Nachschlagen' }], category: 'Codierung', prereqs: ['codierung', 'hexadezimalzahlen'] },
  { id: 'unicode', label: 'Unicode', competency: 'Ich weiß, warum es Unicode gibt.', explanation: 'Zeichencodierung, die (fast) alle Schriftsysteme der Welt abdeckt.', resources: [{ type: 'artikel', label: 'Artikel: Warum Unicode?' }], category: 'Codierung', prereqs: ['codierung', 'hexadezimalzahlen'] },
  { id: 'utf8', label: 'UTF-8', competency: 'Ich kann erklären, wie UTF-8 Unicode-Zeichen speichert.', explanation: 'Codierung mit variabler Länge, die Unicode-Zeichen in 1–4 Byte speichert.', resources: [{ type: 'video', label: 'Erklärvideo: UTF-8 Schritt für Schritt' }], category: 'Codierung', prereqs: ['bytes', 'unicode', 'ascii', 'hexadezimalzahlen'] },

  { id: 'informationsgehalt', label: 'Informationsgehalt', competency: 'Ich kann erklären, was der Informationsgehalt einer Nachricht ist.', explanation: 'Maß dafür, wie überraschend bzw. informativ ein Ereignis ist.', resources: [{ type: 'artikel', label: 'Skript: Informationsgehalt nach Shannon' }], category: 'Kompression & Fehlerkorrektur', prereqs: [] },
  { id: 'entropie', label: 'Entropie', competency: 'Ich kann erklären, was Entropie in der Informationstheorie bedeutet.', explanation: 'Durchschnittlicher Informationsgehalt einer Quelle.', resources: [{ type: 'video', label: 'Erklärvideo: Entropie einfach erklärt' }], category: 'Kompression & Fehlerkorrektur', prereqs: ['informationsgehalt', 'bits'] },
  { id: 'binaercodierung', label: 'Binärcodierung', competency: 'Ich kann Zeichen in Binärcodes umwandeln.', explanation: 'Zuordnung von Zeichen zu Bitfolgen.', resources: [{ type: 'uebung', label: 'Übung: Zeichen in Binärcode übersetzen' }], category: 'Kompression & Fehlerkorrektur', prereqs: ['binaerzahlen', 'codierung'] },
  { id: 'effiziente_codierung', label: 'Effiziente Codierung', competency: 'Ich weiß, warum manche Codierungen kürzer sind als andere.', explanation: 'Ziel: häufige Zeichen kurz, seltene Zeichen lang codieren, um Speicherplatz zu sparen.', resources: [{ type: 'artikel', label: 'Skript: Prinzip effizienter Codierung' }], category: 'Kompression & Fehlerkorrektur', prereqs: ['binaercodierung'] },
  { id: 'huffman', label: 'Huffman-Codierung', competency: 'Ich kann das Prinzip der Huffman-Codierung erklären.', explanation: 'Kompressionsverfahren, das Zeichen je nach Häufigkeit unterschiedlich lange Codes zuweist.', resources: [{ type: 'tool', label: 'Interaktive Huffman-Baum-Visualisierung' }], category: 'Kompression & Fehlerkorrektur', prereqs: ['effiziente_codierung', 'entropie'] },
  { id: 'paritaet', label: 'Parität', competency: 'Ich kann ein Paritätsbit berechnen.', explanation: 'Zusatzbit zur einfachen Fehlererkennung bei der Datenübertragung.', resources: [{ type: 'uebung', label: 'Übung: Paritätsbit berechnen' }], category: 'Kompression & Fehlerkorrektur', prereqs: ['bits'] },
  { id: 'hamming_code', label: 'Hamming-Code', competency: 'Ich kann erklären, wie der Hamming-Code Fehler korrigiert.', explanation: 'Verfahren, das Übertragungsfehler nicht nur erkennt, sondern auch korrigiert.', resources: [{ type: 'video', label: 'Erklärvideo: Hamming-Code Schritt für Schritt' }], category: 'Kompression & Fehlerkorrektur', prereqs: ['paritaet', 'bits'] },

  { id: 'datei', label: 'Datei', competency: 'Ich weiß, was eine Datei ist.', explanation: 'Benannte, strukturierte Sammlung von Daten auf einem Speichermedium.', resources: [{ type: 'artikel', label: 'Kurzartikel: Was ist eine Datei?' }], category: 'Dateiformate', prereqs: [] },
  { id: 'plaintext', label: 'Plain-Text-Dateiformate', competency: 'Ich kann Klartext-Dateiformate nennen (z. B. .txt, .csv).', explanation: 'Dateien, deren Inhalt direkt als lesbarer Text gespeichert ist.', resources: [{ type: 'artikel', label: 'Übersicht: Gängige Klartext-Formate' }], category: 'Dateiformate', prereqs: ['codierung', 'datei'] },
  { id: 'binaerformate', label: 'Binäre Dateiformate', competency: 'Ich weiß, warum manche Dateien nicht direkt lesbar sind (z. B. .jpg, .exe).', explanation: 'Dateien, deren Inhalt in binärer, nicht direkt textuell lesbarer Form gespeichert ist.', resources: [{ type: 'artikel', label: 'Übersicht: Gängige Binärformate' }], category: 'Dateiformate', prereqs: ['datei', 'bytes', 'hexadezimalzahlen'] },
  { id: 'zip', label: 'ZIP', competency: 'Ich weiß, wie eine ZIP-Datei Speicherplatz spart.', explanation: 'Komprimiertes Containerformat, das mehrere Dateien platzsparend bündelt.', resources: [{ type: 'video', label: 'Erklärvideo: Wie ZIP komprimiert' }], category: 'Dateiformate', prereqs: ['effiziente_codierung', 'huffman'] }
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

// Studienleistungen/Coursework ,
// mandatory = Pflichtleistung, topics = damit verknüpfte Themen, due = grobe Verortung im Semester
var COURSEWORK = [
  { id: 'cw1', label: 'Übungsblatt 1: Zahlensysteme', mandatory: true, due: 'Woche 3', topics: ['addition', 'binaerzahlen', 'hexadezimalzahlen'] },
  { id: 'cw2', label: 'Kurzquiz: Codierung & ASCII', mandatory: true, due: 'Woche 6', topics: ['codierung', 'ascii', 'unicode'] },
  { id: 'cw3', label: 'Referat: Huffman-Codierung', mandatory: false, due: 'Woche 9', topics: ['huffman', 'entropie'] },
  { id: 'cw4', label: 'Übungsblatt 2: Fehlerkorrektur', mandatory: true, due: 'Woche 11', topics: ['paritaet', 'hamming_code'] },
  { id: 'cw5', label: 'Praxisaufgabe: ZIP selbst nachbauen', mandatory: false, due: 'Woche 13', topics: ['zip', 'effiziente_codierung'] }
];
