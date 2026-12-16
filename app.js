"use strict";

const STORAGE_KEY = "claro-spanish-v1";
const DAY = 24 * 60 * 60 * 1000;

const LEVEL_INTERVALS = [0, 1, 3, 7, 14, 30, 90];

const grammarThemes = [
  { id: "presente", title: "Gegenwart", subtitle: "Was jetzt gilt oder regelmäßig passiert.", category: "tenses" },
  { id: "pasados", title: "Vergangenheit", subtitle: "Ereignis, Hintergrund, Verlauf oder Gegenwartsbezug?", category: "tenses" },
  { id: "futuro", title: "Zukunft", subtitle: "Pläne, Absichten und Vorhersagen ausdrücken.", category: "tenses" },
  { id: "zeitmarker", title: "Zeitmarker", subtitle: "Zeitangaben geben Hinweise, schreiben aber keine Verbform vor.", category: "tenses" },
  { id: "weitere-zeitformen", title: "Weitere Zeitbezüge", subtitle: "Zeitformen im Satz verbinden und Nuancen ausdrücken.", category: "tenses" },
  { id: "gustos", title: "Vorlieben & Gefühle", subtitle: "Vorlieben, Interessen und Reaktionen ausdrücken.", category: "complex" },
  { id: "connectors", title: "Satzbau & Verknüpfungen", subtitle: "Fragen, verbinden und Aussagen strukturieren.", category: "connectors" },
  { id: "complex", title: "Komplexe Strukturen", subtitle: "Anrede, Pronomen und anspruchsvolle Satzmuster.", category: "complex" }
];

const conjugationSets = {
  presente: {
    id: "presente",
    title: "Presente de indicativo",
    usage: "Für Gegenwärtiges, Gewohnheiten und allgemeine Aussagen.",
    formation: "Bei regelmäßigen Verben ersetzt du -ar, -er oder -ir durch die Endung der Person.",
    tables: [{
      title: "Regelmäßige Konjugation",
      headers: ["Person", "-ar · hablar", "-er · comer", "-ir · vivir"],
      rows: [
        ["yo", "hablo", "como", "vivo"],
        ["tú", "hablas", "comes", "vives"],
        ["él / ella / usted", "habla", "come", "vive"],
        ["nosotros/as", "hablamos", "comemos", "vivimos"],
        ["ellos / ustedes", "hablan", "comen", "viven"]
      ]
    }, {
      title: "Wichtige unregelmäßige Verben",
      headers: ["Verb", "yo", "tú", "él / ella / usted", "nosotros/as", "ellos / ustedes"],
      rows: [
        ["ser", "soy", "eres", "es", "somos", "son"],
        ["estar", "estoy", "estás", "está", "estamos", "están"],
        ["ir", "voy", "vas", "va", "vamos", "van"],
        ["tener", "tengo", "tienes", "tiene", "tenemos", "tienen"],
        ["hacer", "hago", "haces", "hace", "hacemos", "hacen"],
        ["poder", "puedo", "puedes", "puede", "podemos", "pueden"],
        ["querer", "quiero", "quieres", "quiere", "queremos", "quieren"],
        ["decir", "digo", "dices", "dice", "decimos", "dicen"]
      ]
    }],
    example: "Todos los días hablo español y voy al gimnasio.",
    translation: "Jeden Tag spreche ich Spanisch und gehe ins Fitnessstudio."
  },
  indefinido: {
    id: "indefinido",
    title: "Pretérito indefinido",
    usage: "Für ein als abgeschlossen erzähltes Ereignis oder eine abgeschlossene Folge. Die Handlung wird als Ganzes betrachtet – nicht bloß wegen eines Zeitworts.",
    formation: "Regelmäßige Endungen: Verbstamm + Endung. Bei -er und -ir sind die Endungen gleich.",
    tables: [{
      title: "Regelmäßige Konjugation",
      headers: ["Person", "-ar · hablar", "-er · comer", "-ir · vivir"],
      rows: [
        ["yo", "hablé", "comí", "viví"],
        ["tú", "hablaste", "comiste", "viviste"],
        ["él / ella / usted", "habló", "comió", "vivió"],
        ["nosotros/as", "hablamos", "comimos", "vivimos"],
        ["ellos / ustedes", "hablaron", "comieron", "vivieron"]
      ]
    }, {
      title: "Häufige unregelmäßige Formen",
      headers: ["Verb", "yo", "él / ella / usted", "ellos / ustedes"],
      rows: [
        ["ser / ir", "fui", "fue", "fueron"],
        ["estar", "estuve", "estuvo", "estuvieron"],
        ["tener", "tuve", "tuvo", "tuvieron"],
        ["hacer", "hice", "hizo", "hicieron"],
        ["decir", "dije", "dijo", "dijeron"],
        ["venir", "vine", "vino", "vinieron"],
        ["poner", "puse", "puso", "pusieron"],
        ["poder", "pude", "pudo", "pudieron"],
        ["querer", "quise", "quiso", "quisieron"],
        ["saber", "supe", "supo", "supieron"],
        ["traer", "traje", "trajo", "trajeron"],
        ["ver", "vi", "vio", "vieron"]
      ]
    }],
    example: "Ayer llegué, abrí mis apuntes y estudié una hora.",
    translation: "Gestern kam ich an, öffnete meine Notizen und lernte eine Stunde."
  },
  imperfecto: {
    id: "imperfecto",
    title: "Pretérito imperfecto",
    usage: "Für frühere Gewohnheiten, Beschreibungen, Alter, Uhrzeit und Zustände. Es malt den Hintergrund, ohne Anfang oder Ende in den Vordergrund zu stellen.",
    formation: "Regelmäßige Endungen: -ar → -aba; -er/-ir → -ía. Nur ser, ir und ver sind unregelmäßig.",
    tables: [{
      title: "Regelmäßige Konjugation",
      headers: ["Person", "-ar · hablar", "-er · comer", "-ir · vivir"],
      rows: [
        ["yo", "hablaba", "comía", "vivía"],
        ["tú", "hablabas", "comías", "vivías"],
        ["él / ella / usted", "hablaba", "comía", "vivía"],
        ["nosotros/as", "hablábamos", "comíamos", "vivíamos"],
        ["ellos / ustedes", "hablaban", "comían", "vivían"]
      ]
    }, {
      title: "Die drei unregelmäßigen Verben",
      headers: ["Person", "ser", "ir", "ver"],
      rows: [
        ["yo", "era", "iba", "veía"],
        ["tú", "eras", "ibas", "veías"],
        ["él / ella / usted", "era", "iba", "veía"],
        ["nosotros/as", "éramos", "íbamos", "veíamos"],
        ["ellos / ustedes", "eran", "iban", "veían"]
      ]
    }],
    example: "Cuando era niño, jugaba al fútbol todos los días.",
    translation: "Als ich ein Kind war, spielte ich jeden Tag Fußball."
  },
  continuo: {
    id: "continuo",
    title: "Pasado continuo · estar + gerundio",
    usage: "Hebt hervor, was gerade im Verlauf war – häufig als Hintergrund für ein plötzliches, abgeschlossenes Ereignis.",
    formation: "Imperfecto von estar + Gerundium: -ar → -ando; -er/-ir → -iendo. Manche Stämme verändern sich.",
    tables: [{
      title: "estar im Imperfecto",
      headers: ["Person", "Form"],
      rows: [["yo", "estaba"], ["tú", "estabas"], ["él / ella / usted", "estaba"], ["nosotros/as", "estábamos"], ["ellos / ustedes", "estaban"]]
    }, {
      title: "Gerundium bilden",
      headers: ["Infinitiv", "Gerundium", "Muster"],
      rows: [
        ["hablar", "hablando", "-ar → -ando"],
        ["comer / vivir", "comiendo / viviendo", "-er/-ir → -iendo"],
        ["leer", "leyendo", "i → y nach Vokal"],
        ["venir / dormir", "viniendo / durmiendo", "Stammvokalwechsel"],
        ["ir", "yendo", "unregelmäßig"]
      ]
    }],
    example: "Estaba estudiando cuando me llamaste.",
    translation: "Ich lernte gerade, als du mich anriefst."
  },
  perfecto: {
    id: "perfecto",
    title: "Pretérito perfecto compuesto",
    usage: "Für Erfahrungen mit Bezug zu jetzt oder einen noch offenen Zeitraum. Die Verwendung ist regional verschieden, auch innerhalb Kolumbiens.",
    formation: "Präsens von haber + Partizip: -ar → -ado; -er/-ir → -ido. Das Partizip bleibt dabei unverändert.",
    tables: [{
      title: "haber im Präsens",
      headers: ["Person", "Form"],
      rows: [["yo", "he"], ["tú", "has"], ["él / ella / usted", "ha"], ["nosotros/as", "hemos"], ["ellos / ustedes", "han"]]
    }, {
      title: "Häufige Partizipien",
      headers: ["Infinitiv", "Partizip"],
      rows: [
        ["hacer", "hecho"], ["decir", "dicho"], ["ver", "visto"], ["abrir", "abierto"],
        ["volver", "vuelto"], ["escribir", "escrito"], ["poner", "puesto"], ["romper", "roto"],
        ["resolver", "resuelto"], ["morir", "muerto"]
      ]
    }],
    example: "¿Has viajado alguna vez a Colombia?",
    translation: "Bist du schon einmal nach Kolumbien gereist?"
  },
  pluscuamperfecto: {
    id: "pluscuamperfecto",
    title: "Pretérito pluscuamperfecto",
    usage: "Für etwas, das schon vor einem anderen vergangenen Ereignis passiert war. Es markiert die frühere der beiden Handlungen.",
    formation: "Imperfecto von haber + Partizip: había, habías, había, habíamos, habían + -ado/-ido oder unregelmäßiges Partizip.",
    tables: [{
      title: "haber im Imperfecto",
      headers: ["Person", "Form", "Beispiel mit llegar"],
      rows: [
        ["yo", "había", "había llegado"], ["tú", "habías", "habías llegado"],
        ["él / ella / usted", "había", "había llegado"], ["nosotros/as", "habíamos", "habíamos llegado"],
        ["ellos / ustedes", "habían", "habían llegado"]
      ]
    }],
    example: "Cuando llegué, la reunión ya había empezado.",
    translation: "Als ich ankam, hatte die Besprechung schon begonnen."
  },
  futuroPerifrastico: {
    id: "futuro-perifrastico",
    title: "Zukunft: ir a + Infinitiv",
    usage: "Für Pläne und Absichten – oft besonders passend, wenn die Zukunft schon beabsichtigt oder vorbereitet ist.",
    formation: "Präsens von ir + a + Infinitiv. Das Hauptverb bleibt unverändert.",
    tables: [{
      title: "ir im Präsens",
      headers: ["Person", "Form", "Beispiel mit estudiar"],
      rows: [
        ["yo", "voy", "voy a estudiar"], ["tú", "vas", "vas a estudiar"],
        ["él / ella / usted", "va", "va a estudiar"], ["nosotros/as", "vamos", "vamos a estudiar"],
        ["ellos / ustedes", "van", "van a estudiar"]
      ]
    }],
    example: "Mañana voy a estudiar español.",
    translation: "Morgen werde ich Spanisch lernen."
  },
  futuroSimple: {
    id: "futuro-simple",
    title: "Futuro simple",
    usage: "Für Vorhersagen, Vermutungen über die Gegenwart (¿Qué hora será?), Versprechen oder formelle Zusagen und Anordnungen. Im Gespräch ist ir a + Infinitiv ebenfalls sehr üblich.",
    formation: "Die Endungen kommen an den ganzen Infinitiv: -é, -ás, -á, -emos, -án. Sie sind für -ar, -er und -ir gleich.",
    tables: [{
      title: "Regelmäßige Konjugation",
      headers: ["Person", "-ar · hablar", "-er · comer", "-ir · vivir"],
      rows: [
        ["yo", "hablaré", "comeré", "viviré"], ["tú", "hablarás", "comerás", "vivirás"],
        ["él / ella / usted", "hablará", "comerá", "vivirá"], ["nosotros/as", "hablaremos", "comeremos", "viviremos"],
        ["ellos / ustedes", "hablarán", "comerán", "vivirán"]
      ]
    }, {
      title: "Wichtige unregelmäßige Stämme",
      headers: ["Infinitiv", "Stamm", "Beispiel (yo)"],
      rows: [
        ["tener", "tendr-", "tendré"], ["salir", "saldr-", "saldré"], ["poner", "pondr-", "pondré"],
        ["poder", "podr-", "podré"], ["querer", "querr-", "querré"], ["saber", "sabr-", "sabré"],
        ["haber", "habr-", "habrá"], ["hacer", "har-", "haré"], ["decir", "dir-", "diré"], ["venir", "vendr-", "vendré"]
      ]
    }],
    example: "Creo que mañana lloverá.",
    translation: "Ich glaube, dass es morgen regnen wird."
  },
  presenteFuturo: {
    id: "presente-futuro",
    title: "Presente con valor futuro",
    usage: "Für feststehende Termine und vereinbarte Abläufe; im Alltag, etwa in Chats, sehr natürlich.",
    formation: "Präsens des Vollverbs + zukünftige Zeitangabe. Das Verb wird normal nach -ar, -er oder -ir konjugiert; der Zeitbezug macht klar, dass es um die Zukunft geht.",
    tables: [{
      title: "Regelmäßige Konjugation im Präsens",
      headers: ["Person", "-ar · hablar", "-er · comer", "-ir · vivir"],
      rows: [
        ["yo", "hablo", "como", "vivo"], ["tú", "hablas", "comes", "vives"],
        ["él / ella / usted", "habla", "come", "vive"], ["nosotros/as", "hablamos", "comemos", "vivimos"],
        ["ellos / ustedes", "hablan", "comen", "viven"]
      ]
    }],
    example: "En marzo viajo a Bogotá.",
    translation: "Im März fliege/reise ich nach Bogotá (der Termin steht fest)."
  },
  futuroCompuesto: {
    id: "futuro-compuesto",
    title: "Futuro compuesto",
    usage: "Für eine Handlung, die vor einem bestimmten zukünftigen Zeitpunkt oder Ereignis abgeschlossen sein wird.",
    formation: "haber im Futuro simple + unveränderliches Partizip: -ar → -ado; -er/-ir → -ido. Unregelmäßige Partizipien bleiben unregelmäßig, z. B. hacer → hecho.",
    tables: [{
      title: "haber im Futuro simple",
      headers: ["Person", "haber", "Beispiel mit reservar"],
      rows: [
        ["yo", "habré", "habré reservado"], ["tú", "habrás", "habrás reservado"],
        ["él / ella / usted", "habrá", "habrá reservado"], ["nosotros/as", "habremos", "habremos reservado"],
        ["ellos / ustedes", "habrán", "habrán reservado"]
      ]
    }],
    example: "Para abril habré reservado el vuelo.",
    translation: "Bis April werde ich den Flug gebucht haben."
  }
};

const anchorPhrases = [
  {
    category: "Gefühle & Reaktionen",
    pattern: "me pongo + adjetivo",
    translation: "Ich werde / bekomme ... (Zustandsänderung)",
    usage: "Ponerse + Adjektiv beschreibt oft, dass sich ein Gefühl oder Zustand entwickelt. Das Adjektiv richtet sich nach der Person: nervioso/nerviosa.",
    examples: [["Me pongo nervioso antes de hablar en público.", "Ich werde nervös, bevor ich vor Leuten spreche."], ["Me pongo feliz cuando escucho esa canción.", "Ich werde glücklich, wenn ich dieses Lied höre."]],
    replace: "Tausche das Adjektiv gegen ein passendes Gefühl oder einen Zustand aus: nervioso/a, feliz, triste, rojo/a, de buen humor."
  },
  {
    category: "Gefühle & Reaktionen",
    pattern: "me da + sustantivo",
    translation: "Das macht mir ... / Ich bekomme ...",
    usage: "Ein häufiges Muster, um eine Reaktion oder ein Gefühl auszudrücken. Bei Singular steht da, bei Plural dan.",
    examples: [["Me da miedo volar.", "Fliegen macht mir Angst."], ["Me da vergüenza equivocarme.", "Es ist mir peinlich, mich zu irren."]],
    replace: "Setze ein passendes Nomen ein: miedo, vergüenza, alegría, rabia. Auch: Me dan miedo las arañas."
  },
  {
    category: "Gefühle & Reaktionen",
    pattern: "me encanta(n) + nombre / infinitivo",
    translation: "Ich liebe ... / Ich mache ... wahnsinnig gern",
    usage: "Wie bei gustar richtet sich encanta nach dem, was gefällt: encanta bei Singular oder Infinitiv; encantan bei Plural.",
    examples: [["Me encanta cocinar.", "Ich koche wahnsinnig gern."], ["Me encantan los días de sol.", "Ich liebe sonnige Tage."]],
    replace: "Nach encanta kann ein Infinitiv oder ein Nomen im Singular stehen; bei mehreren Dingen verwendest du encantan."
  },
  {
    category: "Gefühle & Reaktionen",
    pattern: "me cuesta(n) + infinitivo / nombre",
    translation: "Es fällt mir schwer ... / ... fällt mir schwer",
    usage: "Für etwas, das Mühe kostet. Mit Infinitiv steht cuesta; mit einem pluralischen Nomen cuestan.",
    examples: [["Me cuesta hablar español con fluidez.", "Es fällt mir schwer, flüssig Spanisch zu sprechen."], ["Me cuestan las palabras nuevas.", "Neue Wörter fallen mir schwer."]],
    replace: "Tausche den Infinitiv oder das Nomen aus: me cuesta concentrarme; me cuestan los verbos irregulares."
  },
  {
    category: "Alltag & Gewohnheiten",
    pattern: "suelo + infinitivo",
    translation: "Ich pflege / gewöhnlich ... zu tun",
    usage: "Soler + Infinitiv drückt eine wiederkehrende Gewohnheit aus. Soler wird konjugiert, das zweite Verb bleibt im Infinitiv.",
    examples: [["Suelo escuchar pódcast en español.", "Ich höre gewöhnlich Podcasts auf Spanisch."], ["Los fines de semana solemos cocinar juntos.", "Am Wochenende kochen wir gewöhnlich zusammen."]],
    replace: "Konjugiere soler passend zur Person (suelo, sueles, suele, solemos, suelen) und ergänze eine Tätigkeit."
  },
  {
    category: "Alltag & Gewohnheiten",
    pattern: "tener ganas de + infinitivo / nombre",
    translation: "Lust haben, ... zu tun / auf ...",
    usage: "Alltägliches Muster für Wunsch oder Lust. Nach de kann ein Infinitiv oder ein Nomen folgen.",
    examples: [["Tengo ganas de viajar a Colombia.", "Ich habe Lust, nach Kolumbien zu reisen."], ["¿Tienes ganas de un café?", "Hast du Lust auf einen Kaffee?"]],
    replace: "Ändere die Person bei tener: tengo, tienes, tiene, tenemos, tienen."
  },
  {
    category: "Alltag & Gewohnheiten",
    pattern: "acabar de + infinitivo",
    translation: "gerade erst ... getan haben",
    usage: "Im Präsens: acabas de salir = du bist gerade erst gegangen. Acabar wird konjugiert, das Ereignis steht im Infinitiv.",
    examples: [["Acabo de terminar la clase.", "Ich habe gerade den Unterricht beendet."], ["Acabamos de llegar a casa.", "Wir sind gerade zu Hause angekommen."]],
    replace: "Konjugiere acabar und setze danach das Ereignis als Infinitiv: acabo de comer, acaba de llamar."
  },
  {
    category: "Alltag & Gewohnheiten",
    pattern: "llevar + Zeitraum + gerundio",
    translation: "seit ... etwas tun / schon ... lang etwas tun",
    usage: "Betont, wie lange eine Handlung bis jetzt andauert. Das Gerundium bezeichnet die laufende Tätigkeit.",
    examples: [["Llevo dos años estudiando español.", "Ich lerne schon seit zwei Jahren Spanisch."], ["Llevamos una hora esperando.", "Wir warten schon seit einer Stunde."]],
    replace: "Passe llevar an die Person an und tausche Zeitraum und Tätigkeit aus: llevo meses practicando."
  },
  {
    category: "Alltag & Gewohnheiten",
    pattern: "se me da bien / mal + nombre / infinitivo",
    translation: "Ich kann ... gut / schlecht",
    usage: "Um auszudrücken, dass einem etwas leicht oder schwer fällt. Die Sache oder Tätigkeit folgt auf bien/mal.",
    examples: [["Se me da bien cocinar.", "Ich kann gut kochen."], ["Se me dan bien los idiomas.", "Sprachen liegen mir."], ["Se me da mal bailar.", "Ich kann schlecht tanzen."]],
    replace: "Bei einer Tätigkeit im Infinitiv oder einem Nomen im Singular: da; bei Plural: dan."
  },
  {
    category: "Meinung & Gespräch",
    pattern: "me parece que + indicativo",
    translation: "Ich finde / glaube, dass ...",
    usage: "Eine sehr gebräuchliche Form, um eine Einschätzung oder Meinung einzuleiten. Danach folgt oft eine Aussage im Indicativo.",
    examples: [["Me parece que esta ciudad es preciosa.", "Ich finde, dass diese Stadt wunderschön ist."], ["Me parece que tenemos tiempo.", "Ich glaube, wir haben Zeit."]],
    replace: "Behalte me parece que bei und ersetze die Aussage dahinter durch deine Einschätzung."
  },
  {
    category: "Gefühle & Reaktionen",
    pattern: "quedar(se) + adjetivo",
    translation: "bleiben / zurückbleiben oder werden ...",
    usage: "Quedarse + Adjektiv beschreibt häufig einen Zustand oder eine Reaktion als Ergebnis: quedarse sorprendido, tranquilo, solo.",
    examples: [["Me quedé sorprendido con la noticia.", "Ich war von der Nachricht überrascht."], ["Quédate tranquilo; todo está bien.", "Bleib ruhig; alles ist in Ordnung."]],
    replace: "Konjugiere quedarse nach Person und Zeit; passe das Adjektiv an die Person an."
  },
  {
    category: "Planen & Verabreden",
    pattern: "¿te parece si + presente?",
    translation: "Wie wäre es, wenn ...? / Wollen wir ...?",
    usage: "Eine natürliche, höfliche Alltagseinladung oder ein Vorschlag. Das Verb nach si steht hier typischerweise im Präsens.",
    examples: [["¿Te parece si tomamos un café?", "Wie wäre es, wenn wir einen Kaffee trinken?"], ["¿Les parece si empezamos?", "Wollen wir anfangen?"]],
    replace: "Passe das Pronomen an: te (du), le (usted), les (ustedes); setze dann einen gemeinsamen Vorschlag ein."
  },
  {
    category: "Meinung & Gespräch",
    pattern: "la verdad es que + Aussage",
    translation: "Ehrlich gesagt ... / Die Wahrheit ist, dass ...",
    usage: "Leitet eine ehrliche Einschätzung, Erklärung oder Antwort ein. In dieser Wendung wird que ohne Akzent geschrieben.",
    examples: [["La verdad es que no tengo mucho tiempo hoy.", "Ehrlich gesagt habe ich heute nicht viel Zeit."], ["La verdad es que me gustó mucho Bogotá.", "Ehrlich gesagt hat mir Bogotá sehr gefallen."]],
    replace: "Nach que ergänzt du deine eigene Aussage: la verdad es que estoy cansado; la verdad es que no sé."
  },
  {
    category: "Meinung & Gespräch",
    pattern: "depende de + nombre / infinitivo",
    translation: "Das hängt von ... ab",
    usage: "Damit machst du deutlich, dass die Antwort von einer Bedingung abhängt. Alleinstehend ist „depende“ ebenfalls eine vollständige Antwort.",
    examples: [["Depende del precio.", "Das hängt vom Preis ab."], ["Depende de cómo esté el tráfico.", "Das hängt davon ab, wie der Verkehr ist."]],
    replace: "Nach de folgt ein Nomen, ein Infinitiv oder ein indirekter Fragesatz: depende del tiempo; depende de cuándo llegues."
  },
  {
    category: "Meinung & Gespräch",
    pattern: "tiene sentido + infinitivo",
    translation: "Es ergibt Sinn, ... zu ...",
    usage: "Mit dieser Wendung beurteilst du eine Idee oder Handlung als sinnvoll. „Tiene sentido“ kann auch allein als Zustimmung stehen.",
    examples: [["Tiene sentido reservar con tiempo.", "Es ist sinnvoll, rechtzeitig zu reservieren."], ["Sí, tiene sentido.", "Ja, das ergibt Sinn."]],
    replace: "Ergänze nach tiene sentido einen Infinitiv: preguntar, esperar, comparar los precios."
  },
  {
    category: "Meinung & Gespräch",
    pattern: "no estoy seguro/a de + nombre / infinitivo",
    translation: "Ich bin mir bei ... nicht sicher",
    usage: "Drückt Unsicherheit aus. Das Adjektiv seguro/a richtet sich nach der sprechenden Person.",
    examples: [["No estoy seguro del horario.", "Ich bin mir beim Fahrplan nicht sicher."], ["No estoy segura de poder ir.", "Ich bin mir nicht sicher, ob ich kommen kann."]],
    replace: "Nach de kannst du einen passenden Begriff oder Infinitiv verwenden; mit einem ganzen Satz ist z. B. „no estoy seguro de si ...“ möglich."
  },
  {
    category: "Verstehen & Nachfragen",
    pattern: "¿qué significa + palabra / expresión?",
    translation: "Was bedeutet ...?",
    usage: "Frage nach der Bedeutung eines Wortes oder einer Wendung, wenn du etwas nicht kennst.",
    examples: [["¿Qué significa esta palabra?", "Was bedeutet dieses Wort?"], ["¿Qué significa «quedar» aquí?", "Was bedeutet „quedar“ hier?"]],
    replace: "Ersetze palabra oder expresión durch den Ausdruck, den du verstehen möchtest. Qué trägt im Fragesatz einen Akzent."
  },
  {
    category: "Verstehen & Nachfragen",
    pattern: "¿cómo se dice + palabra + en español?",
    translation: "Wie sagt man ... auf Spanisch?",
    usage: "Sehr nützlich, wenn dir ein Wort auf Spanisch fehlt. Mit „se dice“ fragst du allgemein nach der üblichen Formulierung.",
    examples: [["¿Cómo se dice «Verspätung» en español?", "Wie sagt man „Verspätung“ auf Spanisch?"], ["¿Cómo se dice esto en español?", "Wie sagt man das auf Spanisch?"]],
    replace: "Setze das gesuchte Wort oder esto ein. Du kannst español durch eine andere Sprache ersetzen."
  },
  {
    category: "Verstehen & Nachfragen",
    pattern: "¿me puede(s) repetir / explicar + algo?",
    translation: "Kannst du / Können Sie mir ... wiederholen oder erklären?",
    usage: "Höflich nach einer Wiederholung oder Erklärung fragen. In Kolumbien ist usted in vielen Alltagssituationen üblich.",
    examples: [["¿Me puede repetir la dirección, por favor?", "Können Sie mir die Adresse bitte wiederholen?"], ["¿Me puedes explicar esta palabra?", "Kannst du mir dieses Wort erklären?"]],
    replace: "Mit tú: puedes; mit usted: puede. Danach einen Infinitiv wie repetir oder explicar und das Gewünschte ergänzen."
  },
  {
    category: "Verstehen & Nachfragen",
    pattern: "¿quiere(s) decir que + Aussage?",
    translation: "Meinst du / Meinen Sie, dass ...?",
    usage: "Du überprüfst, ob du jemanden richtig verstanden hast, indem du die Aussage mit eigenen Worten wiederholst.",
    examples: [["¿Quieres decir que el vuelo sale mañana?", "Meinst du, dass der Flug morgen abfliegt?"], ["¿Quiere decir que ya está cerrado?", "Meinen Sie, dass es schon geschlossen ist?"]],
    replace: "Mit tú heißt es quieres; mit usted quiere. Nach que folgt die Aussage, die du überprüfen möchtest."
  },
  {
    category: "Unterwegs & Einkaufen",
    pattern: "¿me regala + nombre, por favor?",
    translation: "Kann ich bitte ... bekommen?",
    usage: "In Kolumbien eine verbreitete höfliche Bitte, etwa beim Bestellen. Gemeint ist normalerweise nicht, dass die Ware gratis ist.",
    examples: [["¿Me regala un café, por favor?", "Kann ich bitte einen Kaffee bekommen?"], ["¿Me regala la cuenta, por favor?", "Kann ich bitte die Rechnung bekommen?"]],
    replace: "Ersetze den Gegenstand oder die Bestellung: un café, una botella de agua, la cuenta. In anderen Regionen sind auch „¿me da ...?“ oder „¿me trae ...?“ üblich."
  },
  {
    category: "Unterwegs & Einkaufen",
    pattern: "¿cuánto cuesta(n) + nombre?",
    translation: "Wie viel kostet / kosten ...?",
    usage: "Für Preise von Waren oder Dienstleistungen. Cuesta steht bei Singular, cuestan bei Plural.",
    examples: [["¿Cuánto cuesta este boleto?", "Wie viel kostet dieses Ticket?"], ["¿Cuánto cuestan estas gafas?", "Wie viel kostet diese Brille?"]],
    replace: "Setze den gewünschten Gegenstand ein und passe cuesta/cuestan an seine grammatische Zahl an."
  },
  {
    category: "Unterwegs & Einkaufen",
    pattern: "¿dónde queda + lugar?",
    translation: "Wo liegt / ist ...?",
    usage: "Besonders in Lateinamerika eine natürliche Frage nach dem Standort eines Ortes.",
    examples: [["¿Dónde queda la estación?", "Wo ist der Bahnhof?"], ["¿Dónde queda el baño?", "Wo ist die Toilette?"]],
    replace: "Ersetze den Ort: el supermercado, el hotel, el aeropuerto. Bei mehreren Orten: ¿Dónde quedan ...?"
  },
  {
    category: "Unterwegs & Einkaufen",
    pattern: "¿puedo pagar con + medio de pago?",
    translation: "Kann ich mit ... bezahlen?",
    usage: "Frage vor dem Bezahlen, welche Zahlungsmittel akzeptiert werden.",
    examples: [["¿Puedo pagar con tarjeta?", "Kann ich mit Karte bezahlen?"], ["¿Puedo pagar en efectivo?", "Kann ich bar bezahlen?"]],
    replace: "Mit Zahlungsmitteln oft con: con tarjeta. Für Barzahlung ist en efectivo üblich."
  },
  {
    category: "Unterwegs & Einkaufen",
    pattern: "estoy buscando + nombre",
    translation: "Ich suche ...",
    usage: "Wenn du eine Person, einen Ort oder eine Sache suchst, etwa beim Einkaufen oder unterwegs.",
    examples: [["Estoy buscando una farmacia.", "Ich suche eine Apotheke."], ["Estoy buscando la entrada.", "Ich suche den Eingang."]],
    replace: "Ersetze das Gesuchte: un hotel, la estación, unas gafas. Bei bestimmten Personen steht häufig das persönliche a: busco a mi amiga."
  },
  {
    category: "Planen & Verabreden",
    pattern: "quedar en + lugar / a + hora",
    translation: "sich an einem Ort / zu einer Uhrzeit verabreden",
    usage: "Damit vereinbarst du einen Treffpunkt oder eine Uhrzeit. Je nach Region sind andere Verben wie encontrarse ebenfalls gebräuchlich.",
    examples: [["Quedamos en la estación a las seis.", "Wir treffen uns um sechs am Bahnhof."], ["¿Quedamos mañana para tomar café?", "Treffen wir uns morgen auf einen Kaffee?"]],
    replace: "Tausche Ort oder Uhrzeit aus: en el hotel, en el parque, a las ocho. Quedar wird nach Person und Zeit konjugiert."
  },
  {
    category: "Planen & Verabreden",
    pattern: "¿a qué hora + verbo?",
    translation: "Um wie viel Uhr ...?",
    usage: "Fragt nach einer konkreten Uhrzeit, etwa für einen Termin, eine Abfahrt oder eine Verabredung.",
    examples: [["¿A qué hora sale el vuelo?", "Um wie viel Uhr fliegt der Flug ab?"], ["¿A qué hora nos vemos?", "Um wie viel Uhr sehen wir uns?"]],
    replace: "Ergänze das passende konjugierte Verb und gegebenenfalls das Subjekt: empieza la reunión, abre el restaurante."
  },
  {
    category: "Planen & Verabreden",
    pattern: "¿te / le viene bien + momento?",
    translation: "Passt dir / Ihnen ...?",
    usage: "Frage höflich, ob ein vorgeschlagener Zeitpunkt für die andere Person passt.",
    examples: [["¿Te viene bien mañana?", "Passt dir morgen?"], ["¿Le viene bien a las tres?", "Passt es Ihnen um drei?"]],
    replace: "Mit tú verwendest du te, mit usted le; danach den vorgeschlagenen Zeitpunkt einsetzen."
  },
  {
    category: "Alltag & Gewohnheiten",
    pattern: "se me olvidó + nombre / infinitivo",
    translation: "Ich habe ... vergessen",
    usage: "Alltägliche Wendung, um auszudrücken, dass dir etwas entfallen ist. Bei pluralischem Subjekt steht olvidaron.",
    examples: [["Se me olvidó la llave.", "Ich habe den Schlüssel vergessen."], ["Se me olvidó llamar al hotel.", "Ich habe vergessen, das Hotel anzurufen."]],
    replace: "Tausche die vergessene Sache oder Handlung aus: se me olvidaron las llaves; se me olvidó reservar."
  },
  {
    category: "Alltag & Gewohnheiten",
    pattern: "tengo que + infinitivo",
    translation: "Ich muss ...",
    usage: "Für eine Verpflichtung oder Notwendigkeit im Alltag. Tener wird nach der Person konjugiert.",
    examples: [["Tengo que enviar un correo.", "Ich muss eine E-Mail schicken."], ["Tenemos que salir temprano.", "Wir müssen früh los."]],
    replace: "Setze die notwendige Handlung als Infinitiv ein: trabajar, llamar, comprar. Für tú: tienes que."
  },
  {
    category: "Alltag & Gewohnheiten",
    pattern: "me toca + infinitivo",
    translation: "Ich muss ... / Ich bin dran, ... zu tun",
    usage: "Umgangssprachlich für eine Aufgabe, die einem zufällt oder die man erledigen muss; die genaue Bedeutung hängt vom Kontext ab.",
    examples: [["Hoy me toca trabajar hasta tarde.", "Heute muss ich bis spät arbeiten."], ["Nos toca cocinar esta noche.", "Heute Abend sind wir mit Kochen dran."]],
    replace: "Ergänze die Aufgabe im Infinitiv. Das Pronomen zeigt, wen es betrifft: me, te, le, nos, les."
  }
];

const connectorSections = [
  {
    id: "zeit", title: "Reihenfolge & Zeit", headings: /reihenfolge|orden y tiempo|zeitliche reihenfolge/i,
    rule: "Ordne Handlungen zeitlich. Antes de und después de stehen vor Nomen oder Infinitiv; mientras tanto steht selbstständig für „währenddessen“.",
    rows: [
      ["primero / en primer lugar / para empezar", "zuerst; um anzufangen"],
      ["después / luego / más tarde / a continuación", "danach; später; anschließend"],
      ["antes de / previamente", "vor; zuvor"], ["finalmente / por último / al final", "schließlich; zuletzt"],
      ["mientras tanto", "währenddessen"]
    ],
    example: ["Primero desayuno; después reviso el correo.", "Zuerst frühstücke ich; danach sehe ich die E-Mails durch."]
  },
  {
    id: "ergaenzung", title: "Ergänzung", headings: /informationen erganzen|anadir informacion|erganzung/i,
    rule: "Füge eine weitere Information hinzu. Encima ist umgangssprachlich und kann eine Beschwerde verstärken.",
    rows: [["además / también / asimismo", "außerdem; auch; ebenfalls"], ["aparte / encima", "abgesehen davon; obendrein"], ["incluso", "sogar"], ["por otra parte", "andererseits; auf der anderen Seite"]],
    example: ["Trabajo en Fráncfort y, además, viajo a Londres.", "Ich arbeite in Frankfurt und reise außerdem nach London."]
  },
  {
    id: "ursache", title: "Ursache · Warum?", headings: /ursache|causa/i,
    rule: "Porque, ya que und puesto que verbinden einen Grund mit einem konjugierten Verb. Como steht als Ursache normalerweise am Satzanfang. Debido a, gracias a und a causa de stehen vor einem Nomen; por culpa de weist Schuld zu.",
    rows: [
      ["porque", "weil"], ["como / ya que / puesto que / dado que", "da; weil"],
      ["pues", "denn; weil"], ["debido a / a causa de", "aufgrund von; wegen"],
      ["gracias a", "dank"], ["por culpa de", "wegen; durch die Schuld von"],
      ["visto que / considerando que", "da; angesichts der Tatsache, dass (formell)"]
    ],
    example: ["Llegué tarde porque había tráfico.", "Ich kam zu spät, weil Verkehr war."]
  },
  {
    id: "folge", title: "Folge & Ergebnis", headings: /folge|konsequenz|resultado|consecuencia/i,
    rule: "Leite ein Ergebnis aus dem vorher Gesagten ab. De ahí que steht mit Subjuntivo.",
    rows: [["por eso / así que", "deshalb; also"], ["por lo tanto / por consiguiente / en consecuencia", "folglich; infolgedessen"], ["de ahí que + Subjuntivo", "daher kommt es, dass"]],
    example: ["Había tráfico; por eso llegué tarde.", "Es gab Verkehr; deshalb kam ich zu spät."]
  },
  {
    id: "gegensatz", title: "Gegensatz", headings: /gegensatz|contraste|oposicion/i,
    rule: "Pero verbindet Satzteile direkt. Sin embargo und no obstante stehen oft mit Komma am Anfang eines Satzes oder nach einem Semikolon.",
    rows: [["pero", "aber"], ["sin embargo / no obstante", "jedoch; dennoch"], ["en cambio", "dagegen; hingegen"], ["por el contrario", "im Gegenteil"]],
    example: ["El informe es largo; sin embargo, lo terminé a tiempo.", "Der Bericht ist lang; trotzdem habe ich ihn rechtzeitig fertiggestellt."]
  },
  {
    id: "einraeumung", title: "Einräumung · Trotz allem", headings: /einraumung|concesion/i,
    rule: "Aunque + Indicativo stellt die Information als Tatsache dar; mit Subjuntivo kann sie hypothetisch oder noch offen sein. A pesar de / pese a stehen vor einem Nomen oder Infinitiv; a pesar de que leitet einen Nebensatz ein.",
    rows: [["aunque", "obwohl; auch wenn"], ["a pesar de / pese a", "trotz"], ["a pesar de que", "obwohl"], ["aun así", "trotzdem"]],
    example: ["Aunque llovía, salimos.", "Obwohl es regnete, gingen wir raus."]
  },
  {
    id: "zweck", title: "Zweck · Wozu?", headings: /zweck|finalidad/i,
    rule: "Bei gleichem Subjekt steht meist para + Infinitiv; bei anderem Subjekt typischerweise para que + Subjuntivo.",
    rows: [["para + Infinitiv", "um ... zu"], ["para que + Subjuntivo", "damit"], ["con el fin de / a fin de + Infinitiv", "mit dem Ziel, ... zu"]],
    example: ["Estudio español para hablar con más confianza.", "Ich lerne Spanisch, um sicherer zu sprechen."]
  },
  {
    id: "erklaerung", title: "Beispiel & Erklärung", headings: /beispiel und erklarung|beispiel und erlauterung|ejemplo|aclaracion/i,
    rule: "Por ejemplo führt ein Beispiel ein; es decir und o sea formulieren eine Aussage anders oder erläutern sie. O sea ist besonders umgangssprachlich.",
    rows: [["por ejemplo", "zum Beispiel"], ["es decir / o sea / esto es", "das heißt; also"], ["en otras palabras", "mit anderen Worten"]],
    example: ["Me gustan ciudades como Bogotá y Medellín, por ejemplo.", "Ich mag zum Beispiel Städte wie Bogotá und Medellín."]
  },
  {
    id: "betonung", title: "Betonung & Einordnung", headings: /betonung|enfasis|einordnung/i,
    rule: "De hecho bekräftigt oder ergänzt eine Aussage; en realidad korrigiert häufig eine Annahme. Sobre todo hebt etwas besonders hervor.",
    rows: [["de hecho / en efecto", "tatsächlich; in der Tat"], ["en realidad", "eigentlich; in Wirklichkeit"], ["sobre todo / especialmente", "vor allem; besonders"], ["claro que", "natürlich; klar"]],
    example: ["De hecho, ya fui a Colombia el año pasado.", "Tatsächlich war ich letztes Jahr schon in Kolumbien."]
  },
  {
    id: "bedingung", title: "Bedingung", headings: /bedingung|condicion/i,
    rule: "Für eine reale oder offene Bedingung: si + Präsens; im Hauptsatz kann Präsens oder Futuro simple stehen. A menos que steht mit Subjuntivo.",
    rows: [["si", "wenn; falls"], ["siempre que + Subjuntivo", "vorausgesetzt, dass"], ["a menos que + Subjuntivo", "es sei denn, dass"]],
    example: ["Si tengo tiempo, escucharé un pódcast.", "Wenn ich Zeit habe, werde ich einen Podcast hören."]
  }
];

const connectorVocabulary = [
  ["primero", "zuerst"], ["en primer lugar", "erstens; an erster Stelle"],
  ["para empezar", "um anzufangen"], ["después", "danach"], ["después de", "nach (+ Nomen oder Infinitiv)"],
  ["luego", "danach; später"], ["más tarde", "später"], ["a continuación", "anschließend"],
  ["antes", "vorher; zuvor"], ["antes de", "vor; bevor (+ Nomen oder Infinitiv)"],
  ["previamente", "zuvor"], ["finalmente", "schließlich"], ["por último", "zuletzt"],
  ["al final", "am Ende; schließlich"], ["mientras", "während"], ["mientras tanto", "währenddessen"],
  ["además", "außerdem"], ["también", "auch"], ["asimismo", "ebenfalls"],
  ["aparte", "außerdem; abgesehen davon"],
  ["encima", "obendrein; darüber; obendrauf", "Llueve y encima hace frío.", "Es regnet und obendrein ist es kalt."],
  ["incluso", "sogar"], ["por otra parte", "andererseits; auf der anderen Seite"],
  ["porque", "weil"], ["como", "da; weil (am Satzanfang); wie"],
  ["ya que", "da; weil"], ["puesto que", "da; weil"], ["dado que", "da; angesichts dessen, dass"],
  ["pues", "denn; weil"], ["debido a", "aufgrund von; wegen"], ["a causa de", "wegen; aufgrund von"],
  ["gracias a", "dank"], ["por culpa de", "wegen; durch die Schuld von"],
  ["visto que", "da; angesichts dessen, dass"], ["considerando que", "angesichts der Tatsache, dass"],
  ["por eso", "deshalb"], ["así que", "also; deshalb"], ["por lo tanto", "folglich; daher"],
  ["por consiguiente", "folglich"], ["en consecuencia", "infolgedessen"],
  ["de ahí que", "daher kommt es, dass (+ Subjuntivo)"],
  ["pero", "aber"], ["sin embargo", "jedoch; dennoch"], ["no obstante", "jedoch; dennoch"],
  ["en cambio", "dagegen; hingegen"], ["por el contrario", "im Gegenteil"],
  ["aunque", "obwohl; auch wenn"], ["a pesar de", "trotz"], ["pese a", "trotz"],
  ["a pesar de que", "obwohl"], ["aun así", "trotzdem"],
  ["para", "für; um ... zu"], ["para que", "damit (+ Subjuntivo)"],
  ["con el fin de", "mit dem Ziel, ... zu"], ["a fin de", "um ... zu"],
  ["por ejemplo", "zum Beispiel"], ["es decir", "das heißt"], ["o sea", "das heißt; also"],
  ["esto es", "das heißt"], ["en otras palabras", "mit anderen Worten"],
  ["de hecho", "tatsächlich; genau genommen"], ["en efecto", "in der Tat"],
  ["en realidad", "eigentlich; in Wirklichkeit"], ["sobre todo", "vor allem"],
  ["especialmente", "besonders"], ["claro que", "natürlich; klar"],
  ["si", "wenn; falls"], ["siempre que", "vorausgesetzt, dass (+ Subjuntivo)"],
  ["a menos que", "es sei denn, dass (+ Subjuntivo)"]
].map(([spanish, german, example = "", exampleDe = ""]) => ({ spanish, german, example, exampleDe, topic: "Konnektoren" }));

const grammarTopics = [
  {
    id: "marcadores-tiempo", number: "01", title: "Zeitmarker & zeitliche Einordnung", category: "tenses",
    group: "zeitmarker",
    subtitle: "Zeitwörter helfen bei der Einordnung; allein bestimmen sie nicht immer die Verbform.",
    rule: "Vergangene, gegenwärtige oder zukünftige Zeitangaben geben Kontext. <b>Ayer</b> und <b>anoche</b> stehen oft mit einem abgeschlossenen Ereignis im Indefinido. <b>Desde</b> markiert einen Zeitraum bis zu einem Bezugspunkt und kann je nach Kontext mit Präsens, Perfekt oder einer anderen Form stehen. Entscheidend sind Bedeutung und Perspektive.",
    examples: [["Ayer <u>tomé</u> un café.", "Gestern trank ich einen Kaffee."], ["Desde 2009 no <u>he hablado</u> español.", "Seit 2009 habe ich kein Spanisch gesprochen (mögliche Form; Verwendung regional unterschiedlich)."], ["La semana que viene <u>voy a tener</u> una cita.", "Nächste Woche habe ich einen Termin."]],
    tip: "Zeitmarker sind Hinweise, keine starren Signalwörter: Erst Zeitbezug und Aussageabsicht klären."
  },
  {
    id: "gustos", number: "01", title: "Vorlieben & Gefühle: gustar, encantar und dar", category: "complex",
    group: "gustos",
    subtitle: "Ausdrücken, was dir gefällt oder wie etwas auf dich wirkt.",
    rule: "Bei <b>gustar, encantar, interesar</b> und ähnlichen Verben zeigt me, te, le, nos oder les, wem etwas gefällt. Das Verb richtet sich nach dem, was gefällt: <b>gusta</b> vor Singular oder Infinitiv, <b>gustan</b> vor Plural. Auch bei <b>dar miedo / vergüenza / alegría</b> richtet sich dar nach dem Subjekt.",
    examples: [["Me <u>gusta</u> cocinar.", "Ich koche gern."], ["Me <u>gustan</u> los días de sol.", "Ich mag sonnige Tage."], ["A ustedes les <u>da</u> miedo volar.", "Ihr habt Angst zu fliegen."], ["A ella le <u>dan</u> miedo las arañas.", "Sie hat Angst vor Spinnen."]],
    tip: "Bei usted und ustedes benutzt du le beziehungsweise les: ¿A usted le gusta? ¿A ustedes les gustan?"
  },
  {
    id: "articulos", number: "01", title: "Artikel & grammatisches Geschlecht", category: "complex",
    subtitle: "El / la und un / una – mit Plural und wichtigen Ausnahmen.",
    rule: "Bestimmt: <b>el / la</b>, im Plural <b>los / las</b>. Unbestimmt: <b>un / una</b>, im Plural <b>unos / unas</b>. Wörter auf -o sind häufig männlich, auf -a oder -ción häufig weiblich; Ausnahmen sind zahlreich. Ein feminines Nomen mit betontem anlautendem a erhält im Singular unmittelbar davor meist <b>el</b>, bleibt aber feminin.",
    examples: [["<u>el</u> libro / <u>los</u> libros; <u>la</u> casa / <u>las</u> casas", "das Buch / die Bücher; das Haus / die Häuser"], ["<u>un</u> libro / <u>una</u> casa", "ein Buch / ein Haus"], ["<u>el</u> agua fría / <u>las</u> aguas frías", "das kalte Wasser / die kalten Wasser"]],
    tip: "Lerne Nomen mit Artikel: la gente und la leche sind feminin; el camión ist maskulin."
  },
  {
    id: "kontraktionen", number: "02", title: "Kontraktionen: al & del", category: "connectors",
    subtitle: "Präposition und bestimmter Artikel in einer Form.",
    rule: "<b>a + el = al</b> und <b>de + el = del</b>. Mit la, los und las werden keine solchen Kontraktionen gebildet. Bei Eigennamen mit El im Namen bleibt der Artikel getrennt, etwa a El Cairo.",
    examples: [["Voy <u>al</u> parque.", "Ich gehe in den Park."], ["El nombre <u>del</u> perro.", "Der Name des Hundes."]],
    tip: "Nicht verwechseln: él mit Akzent ist das Pronomen „er“ und wird nicht zu al oder del."
  },
  {
    id: "fragen", number: "03", title: "Fragewörter & Akzente", category: "connectors",
    subtitle: "Qué, quién, dónde und andere Fragewörter.",
    rule: "Interrogative Formen wie <b>qué, quién, dónde, cuál, cómo, por qué</b> und <b>cuánto</b> tragen einen Akzent – auch in indirekten Fragen. Spanische direkte Fragen stehen zwischen ¿ und ?.",
    examples: [["¿<u>A qué</u> hora te levantas?", "Um wie viel Uhr stehst du auf?"], ["¿<u>Para qué</u> sirve?", "Wofür ist das?"], ["No sé <u>dónde</u> está.", "Ich weiß nicht, wo es ist."]],
    tip: "¿Por qué? fragt nach einem Grund; porque ohne Akzent bedeutet meistens „weil“."
  },
  {
    id: "anrede", number: "01", title: "Anrede in Kolumbien: tú, usted & ustedes", category: "complex",
    subtitle: "Ustedes statt vosotros: Anrede im Plural mit der 3. Person Plural.",
    rule: "In Kolumbien verwendet man für mehrere Angesprochene <b>ustedes</b> mit der 3. Person Plural: ustedes hablan, tienen, son. <b>Usted</b> steht mit der 3. Person Singular: usted habla. Im Singular kommen je nach Region, Situation und Beziehung auch <b>tú</b> und <b>vos</b> vor; usted kann ebenfalls unter Vertrauten verwendet werden.",
    examples: [["¿<u>Ustedes tienen</u> tiempo?", "Habt ihr Zeit? / Haben Sie Zeit? (mehrere Personen)"], ["¿<u>Usted tiene</u> tiempo?", "Hast du / Haben Sie Zeit? (eine Person)"], ["¿<u>Tú tienes</u> tiempo?", "Hast du Zeit?"]],
    tip: "Bei ustedes nutzt du auch Formen wie se und su: ¿Ustedes se van? Vos-Formen unterscheiden sich regional."
  },
  {
    id: "presente", number: "01", title: "Presente: die Gegenwart", category: "tenses",
    group: "presente", forms: [conjugationSets.presente],
    subtitle: "Regelmäßige -ar/-er/-ir-Endungen und wichtige unregelmäßige Verben im Überblick.",
    rule: "Das <b>Presente de Indicativo</b> beschreibt Gegenwärtiges und Gewohnheiten. Regelmäßige Verben erhalten je nach Endung -ar, -er oder -ir unterschiedliche Personalendungen. Für mehrere Angesprochene nutzt du in Kolumbien <b>ustedes</b> mit der dritten Person Plural.",
    examples: [["<u>Hablo</u> español todos los días.", "Ich spreche jeden Tag Spanisch."], ["<u>Vivimos</u> en Bogotá.", "Wir leben in Bogotá."], ["¿Ustedes <u>hablan</u> español?", "Sprecht ihr Spanisch?"]],
    tip: "Achte auch auf häufige unregelmäßige Formen wie soy, voy und tengo."
  },
  {
    id: "perfecto", number: "02", title: "Pretérito perfecto compuesto", category: "tenses",
    group: "pasados", forms: [conjugationSets.perfecto],
    subtitle: "Vergangenes mit Bezug zur Gegenwart.",
    rule: "Das <b>Perfekt</b> wird mit der Gegenwartsform von haber und dem Partizip gebildet. Es wird häufig für Vergangenes mit Gegenwartsbezug verwendet; der Gebrauch variiert regional, auch innerhalb Kolumbiens. Frage deine Lehrkraft nach ihren bevorzugten Formen.",
    examples: [["Hoy <u>he estudiado</u> español.", "Heute habe ich Spanisch gelernt."]],
    tip: "Vergleiche bei der Wahl der Vergangenheitsform Zeitbezug und regionale Verwendung."
  },
  {
    id: "pasados", number: "01", title: "Vergangenheit: Indefinido & Imperfecto", category: "tenses",
    group: "pasados", forms: [conjugationSets.indefinido, conjugationSets.imperfecto, conjugationSets.continuo],
    subtitle: "Indefinido, Imperfecto, laufende Vergangenheit & Perfecto im Zusammenhang.",
    rule: "<b>Indefinido</b> stellt ein abgeschlossenes Ereignis als Ganzes dar oder reiht Ereignisse aneinander. <b>Imperfecto</b> beschreibt Gewohnheiten, Alter, Uhrzeit, Zustände oder den Hintergrund. <b>Estaba + Gerundium</b> hebt einen laufenden Vorgang in der Vergangenheit hervor. <b>Perfecto compuesto</b> verbindet Vergangenes häufig mit einem offenen Zeitraum oder Gegenwartsbezug; Gebrauch und Präferenz unterscheiden sich regional, auch in Kolumbien.",
    examples: [["Ayer <u>comí</u> empanadas.", "Gestern aß ich Empanadas (abgeschlossen)."], ["Cuando era niño, <u>vivía</u> en Cali.", "Als ich Kind war, lebte ich in Cali (Hintergrund/Zustand)."], ["<u>Estaba estudiando</u> cuando me llamaste.", "Ich war gerade am Lernen, als du mich anriefst."], ["¿<u>Has viajado</u> alguna vez a Colombia?", "Bist du schon einmal nach Kolumbien gereist? (Perfecto; regionaler Gebrauch beachten.)"]],
    tip: "Kontrast: Estoy cansado beschreibt einen Zustand, estaba cansado einen Zustand im damaligen Hintergrund. „Hoy aprendimos“ kann im kolumbianischen Spanisch passend sein, obwohl hoy den Tag noch nicht beendet.",
    guidance: "Indefinido und Imperfecto unterscheiden sich vor allem im Blickwinkel – abgeschlossenes Ereignis versus Hintergrund, Gewohnheit oder Zustand. Der Perfecto-Gebrauch innerhalb Kolumbiens ist nicht einheitlich; folge für regionale Präferenzen deiner Lehrkraft.",
    roadmap: "Zum Nachholen: erst regelmäßige Präsensformen und Stammwechsel, dann Indefinido und die wichtigsten unregelmäßigen Stämme; anschließend Imperfecto, laufende Vergangenheit mit estaba + Gerundium und zum Schluss der regionale Gebrauch des Perfecto."
  },
  {
    id: "pasado-pluscuamperfecto", number: "03", title: "Pretérito pluscuamperfecto", category: "tenses",
    group: "pasados", forms: [conjugationSets.pluscuamperfecto],
    subtitle: "Ein Ereignis lag vor einem anderen vergangenen Ereignis.",
    rule: "<b>Imperfecto von haber + Partizip</b> ordnet ein Geschehen zeitlich vor einen anderen vergangenen Bezugspunkt ein.",
    examples: [["Cuando llegué, la reunión ya <u>había empezado</u>.", "Als ich ankam, hatte die Besprechung schon begonnen."]],
    tip: "Frage: Was war bereits geschehen, als das spätere Ereignis eintrat?"
  },
  {
    id: "futuro-perifrastico", number: "03", title: "Zukunft: ir a + Infinitiv", category: "tenses",
    group: "futuro", forms: [conjugationSets.futuroPerifrastico],
    subtitle: "Pläne und Absichten ausdrücken.",
    rule: "Präsens von <b>ir</b> + <b>a</b> + Infinitiv. Das Hauptverb bleibt im Infinitiv.",
    examples: [["Mañana <u>voy a estudiar</u>.", "Morgen werde ich lernen."]],
    tip: "Die Form von ir richtet sich nach der Person; das zweite Verb wird nicht konjugiert."
  },
  {
    id: "futuro-simple", number: "04", title: "Futuro simple", category: "tenses",
    group: "futuro", forms: [conjugationSets.futuroSimple],
    subtitle: "Vorhersagen, Vermutungen und Zukunftsaussagen.",
    rule: "Die Endungen kommen an den ganzen Infinitiv. Bei wichtigen Verben verändert sich der Stamm.",
    examples: [["Creo que mañana <u>lloverá</u>.", "Ich glaube, dass es morgen regnen wird."]],
    tip: "Im Gespräch ist ir a + Infinitiv oft ebenfalls passend; die Wahl hängt von Perspektive und Kontext ab."
  },
  {
    id: "presente-futuro", number: "05", title: "Presente con valor futuro", category: "tenses",
    group: "futuro", forms: [conjugationSets.presenteFuturo],
    subtitle: "Präsens für feststehende Termine und vereinbarte Abläufe.",
    rule: "Regla de oro: Präsens + eine klare zukünftige Zeitangabe. Besonders natürlich, wenn ein Termin oder Ablauf bereits feststeht.",
    examples: [["En marzo <u>viajo</u> a Bogotá.", "Im März fliege/reise ich nach Bogotá (steht fest)."], ["El viernes <u>juega</u> Schalke.", "Am Freitag spielt Schalke."]],
    tip: "Das Verb bleibt im Präsens; die zukünftige Zeitangabe und der Kontext zeigen den Bezug. Nicht jeder Zukunftssatz braucht ir a oder Futuro simple."
  },
  {
    id: "futuro-compuesto", number: "06", title: "Futuro compuesto", category: "tenses",
    group: "futuro", forms: [conjugationSets.futuroCompuesto],
    subtitle: "Bis zu einem zukünftigen Zeitpunkt bereits abgeschlossen.",
    rule: "Regla de oro: haber im Futuro simple + Partizip. Die Handlung ist vor einem späteren Zeitpunkt oder Ereignis abgeschlossen.",
    examples: [["Para abril <u>habré reservado</u> el vuelo.", "Bis April werde ich den Flug gebucht haben."], ["Cuando llegues, <u>habré salido</u>.", "Wenn du ankommst, werde ich schon gegangen sein."]],
    tip: "Typische Zeitbezüge: para el viernes, para entonces, antes de marzo, cuando llegues. Das Partizip verändert sich nicht nach Person oder Geschlecht."
  },
  {
    id: "subjuntivo", number: "02", title: "Subjuntivo: Wunsch, Zweifel & Wertung", category: "complex",
    subtitle: "Nicht „Unsicherheit = Subjuntivo“, sondern Perspektive und Auslöser.",
    rule: "Nach vielen Ausdrücken von Wunsch, Gefühl, Einfluss oder Bewertung steht im Nebensatz der <b>Subjuntivo</b>, wenn das Subjekt wechselt. Bei einer als Tatsache präsentierten Aussage steht häufig der <b>Indicativo</b>.",
    examples: [["Espero que <u>vengas</u>.", "Ich hoffe, dass du kommst (Wunsch)."], ["Me alegra que <u>estés</u> aquí.", "Ich freue mich, dass du hier bist (Gefühl)."], ["Sé que <u>estás</u> aquí.", "Ich weiß, dass du hier bist (als Tatsache)."]],
    tip: "Lerne typische Auslöser als bedeutungsvolle Satzmuster, nicht als isolierte Liste."
  },
  {
    id: "subjuntivo-tiempo", number: "03", title: "Zeitliche Nebensätze & Subjuntivo", category: "complex",
    subtitle: "Zukünftiges, noch nicht Eingetretenes vs. Gewohnheit und Tatsache.",
    rule: "Nach <b>cuando, en cuanto, hasta que</b> steht bei einem noch ausstehenden zukünftigen Bezug typischerweise der Subjuntivo. Für wiederholte oder bereits eingetretene Situationen steht der Indicativo.",
    examples: [["Te llamaré cuando <u>llegue</u>.", "Ich rufe dich an, wenn ich ankomme (noch zukünftig)."], ["Siempre te llamo cuando <u>llego</u>.", "Ich rufe dich immer an, wenn ich ankomme (Gewohnheit)."]],
    tip: "Der Zeitbezug entscheidet – nicht das Bindewort allein."
  },
  {
    id: "konditional", number: "04", title: "Konditionalsätze mit si", category: "complex",
    subtitle: "Reale Bedingungen, Hypothesen und irreale Situationen unterscheiden.",
    rule: "Reale/naheliegende Bedingungen: <b>si + Indicativo</b>. Hypothetische Gegenwart: <b>si + Imperfecto de Subjuntivo</b> und danach oft Condicional. Nach si steht in diesen Standardsätzen nicht das Condicional.",
    examples: [["Si <u>tengo</u> tiempo, te <u>ayudo</u>.", "Wenn ich Zeit habe, helfe ich dir."], ["Si <u>tuviera</u> tiempo, te <u>ayudaría</u>.", "Wenn ich Zeit hätte, würde ich dir helfen."]],
    tip: "Merke dir die Form als Paar: si tuviera → ayudaría."
  },
  {
    id: "relative", number: "05", title: "Relativsätze: que, quien & lo que", category: "complex",
    subtitle: "Bezug auf Nomen, Personen oder ganze Aussagen.",
    rule: "<b>Que</b> verbindet häufig mit einem vorangehenden Nomen. <b>Quien(es)</b> bezieht sich auf Personen, oft nach Präpositionen. <b>Lo que</b> meint „das, was“ oder eine ganze vorausgehende Idee.",
    examples: [["La propuesta <u>que</u> presentó es viable.", "Der Vorschlag, den sie vorstellte, ist umsetzbar."], ["La persona con <u>quien</u> hablé es experta.", "Die Person, mit der ich gesprochen habe, ist Expertin."], ["No entiendo <u>lo que</u> quieres decir.", "Ich verstehe nicht, was du meinst."]],
    tip: "Bestimme zuerst, worauf sich der Relativsatz bezieht."
  },
  {
    id: "pronomen", number: "06", title: "Objektpronomen & se", category: "complex",
    subtitle: "Direktes/indirektes Objekt, Kombination und Pronomenfolge.",
    rule: "Objektpronomen stehen meist vor dem konjugierten Verb. Bei zwei Pronomen gilt <b>indirekt vor direkt</b>. Le wird vor lo/la zu <b>se</b>: se lo doy. An Infinitiv und Gerundium können Pronomen angehängt werden.",
    examples: [["<u>Se lo</u> expliqué ayer.", "Ich habe es ihm/ihr gestern erklärt."], ["Voy a <u>contártelo</u>.", "Ich werde es dir erzählen."], ["<u>Se venden</u> pisos.", "Wohnungen zu verkaufen (unpersönliche/passive se-Konstruktion)."]],
    tip: "Kläre jeweils: Wem? Was? Dann ordne die Pronomen."
  },
  {
    id: "konnektoren", number: "07", title: "Konnektoren & Argumentation", category: "connectors",
    subtitle: "Gedanken präzise verknüpfen statt Sätze nur aneinanderreihen.",
    rule: "Ordne Verknüpfungen nach ihrer Funktion: <b>Gegensatz</b> (sin embargo), <b>Folge</b> (por lo tanto), <b>Zugeständnis</b> (aunque), <b>Ergänzung</b> (además). Nach aunque hängt der Modus davon ab, ob etwas als bekannt/tatsächlich oder hypothetisch/neuartig gerahmt wird.",
    examples: [["Es costoso; <u>sin embargo</u>, merece la pena.", "Es ist teuer; dennoch lohnt es sich."], ["<u>Aunque</u> es difícil, lo intentaré.", "Obwohl es schwierig ist, werde ich es versuchen (Tatsache)."], ["<u>Aunque</u> sea difícil, lo intentaré.", "Auch wenn es schwierig sein sollte, werde ich es versuchen (offen/hypothetisch)."]],
    tip: "Eine klare Argumentation entsteht, wenn jede Verknüpfung eine erkennbare logische Aufgabe hat."
  },
  {
    id: "passiv", number: "08", title: "Passiv & unpersönliches se", category: "connectors",
    subtitle: "Handelnde Person betonen, verbergen oder allgemein halten.",
    rule: "Das <b>ser-Passiv</b> betont das Ergebnis/Objekt und kann den Handelnden nennen. <b>Pasiva refleja</b> mit se stimmt mit dem Nomen überein. <b>Se impersonal</b> bleibt in der 3. Person Singular und hat kein grammatisches Subjekt.",
    examples: [["La ley <u>fue aprobada</u> por el Parlamento.", "Das Gesetz wurde vom Parlament verabschiedet."], ["<u>Se venden</u> entradas.", "Karten werden verkauft."], ["<u>Se vive</u> bien aquí.", "Hier lebt es sich gut / Man lebt hier gut."]],
    tip: "Prüfe bei se: Gibt es ein Nomen, mit dem das Verb übereinstimmt?"
  },
  {
    id: "relativzeiten", number: "09", title: "Consecutio temporum", category: "tenses",
    group: "weitere-zeitformen",
    subtitle: "Wie Haupt- und Nebensatz zeitlich zusammenwirken.",
    rule: "Die Zeitform des Hauptsatzes beeinflusst häufig die Wahl in abhängigen Sätzen. Nach einem Vergangenheitsverb der Einflussnahme steht oft der <b>Imperfecto de Subjuntivo</b>; bei zeitgleicher oder vorzeitiger Handlung hilft die Frage nach dem Bezugspunkt.",
    examples: [["Quería que me <u>acompañaras</u>.", "Ich wollte, dass du mich begleitest."], ["Dudaba que lo <u>hubieran terminado</u>.", "Ich bezweifelte, dass sie es fertiggestellt hatten."]],
    tip: "Bestimme zuerst den zeitlichen Bezug im Hauptsatz, dann die Beziehung der Handlungen."
  },
  {
    id: "periphrasen", number: "10", title: "Verbperiphrasen & Nuancen", category: "tenses",
    group: "weitere-zeitformen",
    subtitle: "Verbindungen wie llevar + gerundio und acabar de + Infinitiv.",
    rule: "Verbperiphrasen kombinieren ein Hilfsverb mit Infinitiv, Gerundium oder Partizip und drücken z. B. Verlauf, Beginn, Ende oder Dauer aus. Die Bedeutung ergibt sich aus der gesamten Konstruktion.",
    examples: [["<u>Llevo</u> tres años <u>estudiando</u> español.", "Ich lerne seit drei Jahren Spanisch."], ["<u>Acaba de llegar</u>.", "Er/Sie ist gerade angekommen."], ["<u>Dejó de fumar</u>.", "Er/Sie hörte mit dem Rauchen auf."]],
    tip: "Lerne die Konstruktion mit Zeitbezug und Beispielsatz, nicht als Einzelübersetzung."
  }
];

const contextualVocabulary = [
  {
    pattern: /\b(marcador|marcadores|tiempo|tiempos|desde|hace un tiempo|ayer|anoche|repentino|repentina|sudden|suddenly|de repente)\b/,
    words: [
      { spanish: "ayer", german: "gestern", topic: "Zeitangaben", example: "Ayer estudié español.", exampleDe: "Gestern lernte ich Spanisch." },
      { spanish: "anoche", german: "gestern Abend; letzte Nacht", topic: "Zeitangaben", example: "Anoche vi una película.", exampleDe: "Gestern Abend sah ich einen Film." },
      { spanish: "la semana pasada", german: "letzte Woche", topic: "Zeitangaben", example: "La semana pasada fui al cine.", exampleDe: "Letzte Woche ging ich ins Kino." },
      { spanish: "de repente", german: "plötzlich", topic: "Zeitangaben", example: "De repente sonó el teléfono.", exampleDe: "Plötzlich klingelte das Telefon." },
      { spanish: "desde hace", german: "seit; seit ... (Dauer bis jetzt)", topic: "Zeitangaben", example: "Vivo aquí desde hace dos años.", exampleDe: "Ich lebe seit zwei Jahren hier." }
    ]
  },
  {
    pattern: /\b(verdura|verduras|vegetal|vegetales|gemuse|tomate|tomaten|zanahoria|mohrrube|karotte|pimiento|paprika|pepino|gurke|cebolla|zwiebel|brocoli|brokkoli|berenjena|aubergine)\b/,
    words: [
      { spanish: "la zanahoria", german: "die Karotte", topic: "Gemüse", example: "Corto una zanahoria para la ensalada.", exampleDe: "Ich schneide eine Karotte für den Salat." },
      { spanish: "el pimiento", german: "die Paprika", topic: "Gemüse", example: "El pimiento es rojo.", exampleDe: "Die Paprika ist rot." },
      { spanish: "el pepino", german: "die Gurke", topic: "Gemüse", example: "Añade pepino a la ensalada.", exampleDe: "Füge Gurke zum Salat hinzu." },
      { spanish: "la cebolla", german: "die Zwiebel", topic: "Gemüse", example: "Necesitamos una cebolla.", exampleDe: "Wir brauchen eine Zwiebel." },
      { spanish: "el brócoli", german: "der Brokkoli", topic: "Gemüse", example: "Me gusta el brócoli al vapor.", exampleDe: "Ich mag gedünsteten Brokkoli." },
      { spanish: "la berenjena", german: "die Aubergine", topic: "Gemüse", example: "La berenjena está en el horno.", exampleDe: "Die Aubergine ist im Ofen." }
    ]
  },
  {
    pattern: /\b(fruta|frutas|obst|manzana|apfel|pera|birne|platano|banane|naranja|orange|fresa|erdbeere)\b/,
    words: [
      { spanish: "la manzana", german: "der Apfel", topic: "Obst", example: "La manzana está madura.", exampleDe: "Der Apfel ist reif." },
      { spanish: "la pera", german: "die Birne", topic: "Obst", example: "Compro una pera.", exampleDe: "Ich kaufe eine Birne." },
      { spanish: "el plátano", german: "die Banane", topic: "Obst", example: "Desayuno un plátano.", exampleDe: "Ich esse eine Banane zum Frühstück." },
      { spanish: "la naranja", german: "die Orange", topic: "Obst", example: "La naranja es dulce.", exampleDe: "Die Orange ist süß." },
      { spanish: "la fresa", german: "die Erdbeere", topic: "Obst", example: "Las fresas están frescas.", exampleDe: "Die Erdbeeren sind frisch." }
    ]
  },
  {
    pattern: /\b(viaje|viajar|reisen|reise|aeropuerto|flughafen|estacion|bahnhof|maleta|koffer|vuelo|flug)\b/,
    words: [
      { spanish: "el equipaje", german: "das Gepäck", topic: "Reisen", example: "¿Dónde recojo el equipaje?", exampleDe: "Wo hole ich das Gepäck ab?" },
      { spanish: "el retraso", german: "die Verspätung", topic: "Reisen", example: "El vuelo tiene retraso.", exampleDe: "Der Flug hat Verspätung." },
      { spanish: "la reserva", german: "die Reservierung", topic: "Reisen", example: "Tengo una reserva a mi nombre.", exampleDe: "Ich habe eine Reservierung auf meinen Namen." },
      { spanish: "el alojamiento", german: "die Unterkunft", topic: "Reisen", example: "Buscamos alojamiento cerca del centro.", exampleDe: "Wir suchen eine Unterkunft nahe dem Zentrum." }
    ]
  },
  {
    pattern: /\b(sociedad|sociedades|gesellschaft|social|comunidad|gemeinde|desigualdad|educacion|bildung|familia|familien|participacion|teilhabe)\b/,
    words: [
      { spanish: "la desigualdad", german: "die Ungleichheit", topic: "Gesellschaft", example: "La desigualdad sigue siendo un reto importante.", exampleDe: "Ungleichheit bleibt eine wichtige Herausforderung." },
      { spanish: "la convivencia", german: "das Zusammenleben", topic: "Gesellschaft", example: "La convivencia requiere respeto mutuo.", exampleDe: "Das Zusammenleben erfordert gegenseitigen Respekt." },
      { spanish: "la participación", german: "die Beteiligung; die Teilhabe", topic: "Gesellschaft", example: "La participación ciudadana es fundamental.", exampleDe: "Die Bürgerbeteiligung ist grundlegend." },
      { spanish: "el acceso (a)", german: "der Zugang (zu)", topic: "Gesellschaft", example: "El acceso a la educación debe ser equitativo.", exampleDe: "Der Zugang zu Bildung sollte gerecht sein." }
    ]
  },
  {
    pattern: /\b(medio ambiente|umwelt|clima|klima|sostenibilidad|nachhaltigkeit|contaminacion|verschmutzung|energia|energie|residuo|abfall)\b/,
    words: [
      { spanish: "la huella ecológica", german: "der ökologische Fußabdruck", topic: "Umwelt", example: "Deberíamos reducir nuestra huella ecológica.", exampleDe: "Wir sollten unseren ökologischen Fußabdruck verringern." },
      { spanish: "renovable", german: "erneuerbar", topic: "Umwelt", example: "La energía renovable gana importancia.", exampleDe: "Erneuerbare Energie gewinnt an Bedeutung." },
      { spanish: "la escasez", german: "die Knappheit", topic: "Umwelt", example: "La escasez de agua afecta a muchas regiones.", exampleDe: "Wasserknappheit betrifft viele Regionen." },
      { spanish: "la gestión de residuos", german: "die Abfallwirtschaft", topic: "Umwelt", example: "Una buena gestión de residuos reduce la contaminación.", exampleDe: "Eine gute Abfallwirtschaft verringert die Verschmutzung." }
    ]
  },
  {
    pattern: /\b(trabajo|arbeit|empleo|beruf|profesion|profesión|empresa|unternehmen|salario|gehalt|jornada laboral|arbeitszeit)\b/,
    words: [
      { spanish: "desempeñar", german: "ausüben; übernehmen", topic: "Arbeitswelt", example: "Desempeña un papel clave en el equipo.", exampleDe: "Sie spielt eine entscheidende Rolle im Team." },
      { spanish: "la jornada laboral", german: "der Arbeitstag; die Arbeitszeit", topic: "Arbeitswelt", example: "La jornada laboral se ha reducido.", exampleDe: "Die Arbeitszeit wurde verkürzt." },
      { spanish: "la conciliación", german: "die Vereinbarkeit", topic: "Arbeitswelt", example: "La conciliación familiar es cada vez más importante.", exampleDe: "Die Vereinbarkeit von Beruf und Familie wird immer wichtiger." },
      { spanish: "cualificado/a", german: "qualifiziert", topic: "Arbeitswelt", example: "Buscan personal cualificado.", exampleDe: "Sie suchen qualifiziertes Personal." }
    ]
  },
  {
    pattern: /\b(tecnologia|technologie|digital|internet|redes sociales|soziale medien|datos|daten|privacidad|datenschutz)\b/,
    words: [
      { spanish: "la privacidad", german: "die Privatsphäre; der Datenschutz", topic: "Digitales", example: "Es importante proteger la privacidad en internet.", exampleDe: "Es ist wichtig, die Privatsphäre im Internet zu schützen." },
      { spanish: "la brecha digital", german: "die digitale Kluft", topic: "Digitales", example: "La brecha digital limita el acceso a ciertos servicios.", exampleDe: "Die digitale Kluft schränkt den Zugang zu bestimmten Diensten ein." },
      { spanish: "los datos personales", german: "die personenbezogenen Daten", topic: "Digitales", example: "No compartas tus datos personales.", exampleDe: "Teile deine personenbezogenen Daten nicht." },
      { spanish: "fiable", german: "zuverlässig; vertrauenswürdig", topic: "Digitales", example: "Conviene comprobar si la fuente es fiable.", exampleDe: "Man sollte prüfen, ob die Quelle vertrauenswürdig ist." }
    ]
  },
  {
    pattern: /\b(salud|gesundheit|sanidad|gesundheitsversorgung|enfermedad|krankheit|tratamiento|behandlung|prevencion|prävention)\b/,
    words: [
      { spanish: "la atención sanitaria", german: "die Gesundheitsversorgung", topic: "Gesundheit", example: "La atención sanitaria debería ser accesible para todos.", exampleDe: "Die Gesundheitsversorgung sollte für alle zugänglich sein." },
      { spanish: "prevenir", german: "verhindern; vorbeugen", topic: "Gesundheit", example: "La campaña busca prevenir enfermedades.", exampleDe: "Die Kampagne soll Krankheiten vorbeugen." },
      { spanish: "el tratamiento", german: "die Behandlung", topic: "Gesundheit", example: "El tratamiento depende de cada caso.", exampleDe: "Die Behandlung hängt vom Einzelfall ab." },
      { spanish: "el bienestar emocional", german: "das emotionale Wohlbefinden", topic: "Gesundheit", example: "El bienestar emocional también merece atención.", exampleDe: "Auch das emotionale Wohlbefinden verdient Aufmerksamkeit." }
    ]
  }
];

function makeWord(word, source = "curated") {
  return {
    id: `${source}-${word.spanish.toLocaleLowerCase("es").replace(/[^a-z0-9]+/g, "-")}`,
    spanish: word.spanish.trim(),
    german: word.german.trim(),
    topic: word.topic?.trim() || (source === "canvas" ? "Mein Kurs" : "Alltag"),
    example: word.example?.trim() || "",
    exampleDe: word.exampleDe?.trim() || "",
    source,
    dueAt: 0,
    interval: 0,
    reps: 0,
    lapses: 0,
    level: 0
  };
}

let needsVocabularyReset = false;

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (stored && Array.isArray(stored.words)) {
      needsVocabularyReset = !(stored.learningVersion >= 3);
      const words = (needsVocabularyReset ? [] : stored.words).map((word) => ({
        ...word,
        level: Number.isInteger(word.level) && word.level >= 0 && word.level < LEVEL_INTERVALS.length ? word.level : levelFromInterval(word.interval)
      }));
      return { ...stored, words, learningVersion: 3, reviewedToday: needsVocabularyReset ? 0 : stored.reviewedToday || 0, reviewDate: needsVocabularyReset ? "" : stored.reviewDate || "", grammarNotes: stored.grammarNotes || [], importReports: stored.importReports || [] };
    }
  } catch (error) {
    console.error("Could not read the saved Claro learning state.", error);
  }
  return { words: [], learningVersion: 3, reviewedToday: 0, reviewDate: "", grammarNotes: [], importReports: [] };
}

function levelFromInterval(interval) {
  let level = 0;
  for (let i = 1; i < LEVEL_INTERVALS.length; i += 1) {
    if (interval >= LEVEL_INTERVALS[i]) level = i;
  }
  return level;
}

let state = loadState();
let activeFilter = "all";
let reviewQueue = [];
let reviewIndex = 0;
let reviewReverse = state.reviewReverse === true;
let grammarFilter = "all";
let toastTimer;

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error("Could not save the Claro learning state.", error);
    showToast("Dein Browser konnte den Lernstand nicht speichern.");
    return false;
  }
}

function isDue(word) {
  return !word.dueAt || word.dueAt <= Date.now();
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 3500);
}

function navigate(page) {
  document.querySelectorAll(".page").forEach((section) => section.classList.toggle("active", section.id === `page-${page}`));
  document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.page === page));
  document.querySelector("#page-label").textContent = ({ home: "ÜBERSICHT", vocab: "WORTSCHATZ", grammar: "GRAMMATIK", phrases: "ANCHOR PHRASES" })[page] || "ÜBERSICHT";
  if (page === "vocab") renderVocabulary();
  if (page === "grammar") renderGrammar();
  if (page === "phrases") renderAnchorPhrases();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderStats() {
  const due = state.words.filter(isDue).length;
  const known = state.words.filter((word) => word.level >= 4).length;
  document.querySelector("#stat-due").textContent = due;
  document.querySelector("#stat-known").textContent = known;
  document.querySelector("#stat-added").textContent = state.words.length;
  document.querySelector("#due-count").textContent = due;
  document.querySelector("#filter-all-count").textContent = state.words.length;
  document.querySelector("#filter-due-count").textContent = due;
  document.querySelector("#collection-total").textContent = state.words.length;
  document.querySelector("#hero-title").textContent = due ? `${due} ${due === 1 ? "Wort wartet" : "Wörter warten"} auf dich.` : "Lass uns ins Spanische eintauchen.";
  document.querySelector("#hero-copy").textContent = due
    ? "Hol dir die Wörter aktiv zurück ins Gedächtnis – danach sind sie für eine Weile sicher verstaut."
    : "Kurze, aktive Wiederholungen helfen dir, neue Wörter langfristig zu behalten.";
  document.querySelector("#hero-action").innerHTML = `${due ? "Jetzt wiederholen" : "Wortschatz ansehen"} <span>→</span>`;
  const now = new Date();
  document.querySelector("#today-label").textContent = new Intl.DateTimeFormat("de-DE", { weekday: "short", day: "numeric", month: "long" }).format(now);
}

function wordMatchesFilter(word) {
  if (activeFilter === "due") return isDue(word);
  if (activeFilter === "new") return !word.reps;
  if (activeFilter.startsWith("level:")) return word.level === Number(activeFilter.slice(6));
  return true;
}

function renderLevels() {
  const labels = ["Neu / erneut", "1 Tag", "3 Tage", "7 Tage", "14 Tage", "30 Tage", "90 Tage"];
  document.querySelector("#level-grid").innerHTML = labels.map((label, level) => {
    const words = state.words.filter((word) => word.level === level);
    const due = words.filter(isDue).length;
    return `<button class="level-item ${activeFilter === `level:${level}` ? "active" : ""}" data-level="${level}" aria-pressed="${activeFilter === `level:${level}`}"><span>STUFE ${level}</span><strong>${words.length}</strong><small>${label} · ${due} fällig</small></button>`;
  }).join("");
}

function renderVocabulary() {
  renderStats();
  renderLevels();
  renderReviewDirection();
  const query = document.querySelector("#vocab-search").value.trim().toLocaleLowerCase("de");
  const words = state.words.filter(wordMatchesFilter).filter((word) =>
    [word.spanish, word.german, word.topic, word.example].some((value) => String(value || "").toLocaleLowerCase("de").includes(query))
  );
  const list = document.querySelector("#vocab-list");
  list.innerHTML = words.map((word) => `
    <article class="vocab-row">
      <div class="vocab-word">${escapeHTML(word.spanish)}</div>
      <div class="vocab-translation">${escapeHTML(word.german)}</div>
      <div class="vocab-example">${word.example ? `${escapeHTML(word.example)}<span>${escapeHTML(word.exampleDe || "")}</span>` : "<span>Noch kein Beispielsatz</span>"}</div>
      <div class="vocab-meta"><span class="topic-chip">${escapeHTML(word.topic)}</span><span class="topic-chip">Stufe ${word.level}</span><span class="topic-chip source-chip">${word.source === "canvas" ? "Kurs" : word.source === "grammar" ? "Grammatik" : word.source === "suggested" ? "Themenvorschlag" : "Ergänzung"}</span></div>
    </article>`).join("");
  document.querySelector("#vocab-empty").classList.toggle("hidden", words.length > 0);
  list.classList.toggle("hidden", words.length === 0);
}

function renderReviewDirection() {
  const label = reviewReverse ? "Spanisch → Deutsch" : "Deutsch → Spanisch";
  for (const selector of ["#review-mode", "#review-mode-toolbar"]) {
    const button = document.querySelector(selector);
    button.textContent = `${label} ↻`;
    button.setAttribute("aria-label", `Abfragerichtung ${label}. Richtung wechseln`);
  }
}

function toggleReviewDirection() {
  const previous = reviewReverse;
  reviewReverse = !reviewReverse;
  state.reviewReverse = reviewReverse;
  if (!saveState()) {
    reviewReverse = previous;
    state.reviewReverse = previous;
    return;
  }
  renderReviewDirection();
  if (!document.querySelector("#review-panel").classList.contains("hidden")) renderReviewCard();
}

function renderConjugationTable(table) {
  return `<div class="grammar-table-block"><h5>${escapeHTML(table.title)}</h5><div class="grammar-table-scroll"><table class="grammar-table"><thead><tr>${table.headers.map((header) => `<th scope="col">${escapeHTML(header)}</th>`).join("")}</tr></thead><tbody>${table.rows.map((row) => `<tr>${row.map((cell, index) => `${index === 0 ? "<th scope=\"row\">" : "<td>"}${escapeHTML(cell)}${index === 0 ? "</th>" : "</td>"}`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
}

function tensePracticeCards(form) {
  const cards = [
    { kind: "rules", question: `Wann verwendest du ${form.title}?`, answer: form.usage },
    { kind: "rules", question: `Wie bildest du ${form.title}?`, answer: form.formation },
    { kind: "rules", question: `Nenne einen Beispielsatz für ${form.title}.`, answer: `${form.example}\n${form.translation}` }
  ];
  for (const table of form.tables) {
    if (table.headers[0] === "Person") {
      for (const row of table.rows) {
        for (let index = 1; index < table.headers.length; index += 1) {
          const label = table.headers[index];
          const verb = label.includes(" · ") ? label.split(" · ")[1] : label.startsWith("Beispiel mit ") ? label.slice("Beispiel mit ".length) : label === "Form" ? table.title.split(" im ")[0] : label;
          cards.push({ kind: "forms", question: `${form.title}: ${verb} – ${row[0]}?`, answer: row[index] });
        }
      }
    } else if (table.headers[0] === "Verb") {
      for (const row of table.rows) {
        for (let index = 1; index < table.headers.length; index += 1) {
          cards.push({ kind: "forms", question: `${form.title}: ${row[0]} – ${table.headers[index]}?`, answer: row[index] });
        }
      }
    } else if (table.headers[0] === "Infinitiv") {
      for (const row of table.rows) {
        const columns = table.headers[1] === "Gerundium" || table.headers[1] === "Partizip" ? [1] : table.headers.slice(1).map((_, index) => index + 1);
        for (const index of columns) {
          cards.push({ kind: "forms", question: `${form.title}: ${table.headers[index]} von ${row[0]}?`, answer: row[index] });
        }
      }
    }
  }
  return cards;
}

let tensePracticeIndex = 0;
let tensePracticeRevealed = false;

function renderTensePractice() {
  const form = Object.values(conjugationSets).find((item) => item.id === document.querySelector("#tense-practice-select").value) || conjugationSets.presente;
  const kind = document.querySelector("#tense-practice-kind").value || "all";
  const cards = tensePracticeCards(form).filter((card) => kind === "all" || card.kind === kind);
  tensePracticeIndex = Math.max(0, Math.min(tensePracticeIndex, cards.length - 1));
  const card = cards[tensePracticeIndex];
  document.querySelector("#tense-practice-progress").textContent = `Karte ${tensePracticeIndex + 1} von ${cards.length} · ${card.kind === "rules" ? "Regel & Anwendung" : "Form"}`;
  document.querySelector("#tense-practice-question").textContent = card.question;
  document.querySelector("#tense-practice-answer").textContent = card.answer;
  document.querySelector("#tense-practice-answer").classList.toggle("hidden", !tensePracticeRevealed);
  document.querySelector("#tense-practice-reveal").classList.toggle("hidden", tensePracticeRevealed);
  document.querySelector("#tense-practice-previous").disabled = tensePracticeIndex === 0;
  document.querySelector("#tense-practice-next").disabled = tensePracticeIndex === cards.length - 1;
}

function initTensePractice() {
  document.querySelector("#tense-practice-select").innerHTML = Object.values(conjugationSets).map((form) => `<option value="${escapeHTML(form.id)}">${escapeHTML(form.title)}</option>`).join("");
  renderTensePractice();
}

function resetTensePractice() {
  tensePracticeIndex = 0;
  tensePracticeRevealed = false;
  renderTensePractice();
}

function moveTensePractice(step) {
  tensePracticeIndex += step;
  tensePracticeRevealed = false;
  renderTensePractice();
}

function tenseFormSearchText(form) {
  return `${form.title} ${form.usage} ${form.formation} ${form.example} ${form.translation} ${form.tables.flatMap((table) => [table.title, ...table.headers, ...table.rows.flat()]).join(" ")}`;
}

function renderTenseForm(form, open = false, query = "") {
  return `<details class="tense-form"${open ? " open" : ""}>
    <summary><span>${escapeHTML(form.title)}</span><small>${escapeHTML(form.usage)}</small><span class="grammar-chevron">⌄</span></summary>
    <div class="tense-form-body">
      <p><b>Regla de oro · Wann und warum?</b> ${escapeHTML(form.usage)}</p>
      <p><b>Formel · Bildung:</b> ${escapeHTML(form.formation)}</p>
      ${form.tables.map(renderConjugationTable).join("")}
      ${renderTenseCourseNotes(form.courseNotes, query)}
      <div class="grammar-example"><strong>${escapeHTML(form.example)}</strong><span>${escapeHTML(form.translation)}</span></div>
    </div>
  </details>`;
}

function tenseNoteSection(line) {
  const text = normalizedText(line).replace(/^[#*\s]+|[:.]+$/g, "").trim();
  if (/vergleich der vergange|pasados mas comunes|past tenses/.test(text)) return "overview";
  if (/futuros mas usados|tipos de futuro|vergleich der zukunftsformen/.test(text)) return "future-overview";
  if (/pluscuamperfecto/.test(text)) return "pluscuamperfecto";
  if (/pasado continuo|pasado progresivo|continuo progresivo|gerundio|gerundium|estar.*imperfecto|imperfecto.*estar/.test(text)) return "continuo";
  if (/pasado perfecto|perfecto compuesto|preterito perfecto|haber im prasens|bildung mit haber|unregelmassige partizipien|übungen mit losungen/.test(text)) return "perfecto";
  if (/pasado imperfecto|imperfecto|gewohnheit|beschreibung|zustand/.test(text)) return "imperfecto";
  if (/pasado simple|indefinido|preterito simple/.test(text)) return "indefinido";
  if (/^vergangenheit$/.test(text)) return "indefinido";
  if (/^gegenwart und gewohnheit$/.test(text)) return "presente";
  if (/^zukunft$/.test(text)) return "futuro-perifrastico";
  if (/presente con valor futuro|pr[aä]sens mit zukunftsbedeutung/.test(text)) return "presente-futuro";
  if (/futuro compuesto|futuro perfecto|futuro anterior/.test(text)) return "futuro-compuesto";
  if (/futuro simple/.test(text)) return "futuro-simple";
  if (/perifrastico|futuro cercano|ir a \+ infinitivo/.test(text)) return "futuro-perifrastico";
  return null;
}

function tenseMarkerSection(line, currentSection) {
  const text = normalizedText(line);
  if (/hoy aprendimos|ayer |anoche |anteayer|la semana pasada|el ano pasado|hace (?:dos|cinco|[0-9]+) anos?/.test(text)) return "indefinido";
  if (/desde .* (?:he|has|ha|hemos|han) /.test(text)) return "perfecto";
  if (/todos los dias|cada semana|habitual|costumbre/.test(text)) return "presente";
  if (/voy a |vas a |va a |vamos a |van a |plan(?:es)?|proximo viernes|semana que viene/.test(text)) return "futuro-perifrastico";
  return currentSection;
}

function getTenseCourseNotes() {
  const integratedTopicIds = new Set(["marcadores-tiempo", "pasados", "perfecto", "pasado-pluscuamperfecto", "presente", "regelmaessige-verben", "futuro-simple", "futuro-perifrastico", "presente-futuro", "futuro-compuesto"]);
  const defaultSection = {
    perfecto: "perfecto",
    "pasado-pluscuamperfecto": "pluscuamperfecto",
    presente: "presente",
    "regelmaessige-verben": "presente",
    "futuro-simple": "futuro-simple",
    "futuro-perifrastico": "futuro-perifrastico",
    "presente-futuro": "presente-futuro",
    "futuro-compuesto": "futuro-compuesto"
  };
  const sections = new Map();
  const overview = [];
  const futureOverview = [];
  const seen = new Set();
  for (const note of state.grammarNotes.filter(({ topicId }) => integratedTopicIds.has(topicId))) {
    let currentSection = defaultSection[note.topicId] || null;
    for (const rawLine of note.text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      const isHeading = line.length < 90 && !/[.!?¿¡,;]/.test(line) && !/:\s*\S/.test(line);
      const headingSection = isHeading ? tenseNoteSection(line) : null;
      if (headingSection) {
        currentSection = headingSection;
        continue;
      }
      const section = note.topicId === "marcadores-tiempo"
        ? tenseMarkerSection(line, headingSection || currentSection)
        : headingSection || currentSection || "overview";
      const key = `${section}\n${line.toLocaleLowerCase("es")}`;
      if (seen.has(key)) continue;
      seen.add(key);
      if (section === "overview") overview.push(line);
      else if (section === "future-overview") futureOverview.push(line);
      else sections.set(section, [...(sections.get(section) || []), line]);
    }
  }
  return { sections, overview, futureOverview };
}

function isCourseExample(line) {
  const text = normalizedText(line.replace(/^\d+[.)]\s*/, "").replace(/\s*\([^)]*\)/g, ""));
  if (/\b(?:der|die|das|ein|eine|einer|einem|einen|ist|sind|wird|werden|im|mit|bei|nicht|regel|formel|bildung|verwendung|verbstamm|hauptverb|hilfsverb)\b/.test(text)) return false;
  return /^(?:¿|¡)/.test(line) ||
    /^(?:ejemplo|beispiel)\s*:/.test(text) ||
    /^(?:yo|tu|el|ella|usted|nosotros|nosotras|ellos|ellas|ustedes|me|te|se|nos|no|cuando|mientras|ayer|anoche|hoy|manana|ahora|si|aunque|para|despues|antes|de repente|la|las|los|un|una|estaba|estabas|estabamos|estaban|habia|hice|llegue|comi|sali|sono|voy|vamos|he|has|ha|hemos|han)\s+\S/.test(text);
}

function courseExampleFeatures(line) {
  const text = normalizedText(line);
  const features = new Set(["grundbeispiel"]);
  const cues = [
    ["frage", /[¿?]/],
    ["verneinung", /\b(?:no|nunca|jamas|tampoco|todavia no)\b/],
    ["bedingung", /\bsi\b/],
    ["zeitpunkt", /\b(?:cuando|en cuanto|hasta que)\b/],
    ["gleichzeitigkeit", /\bmientras\b/],
    ["einraumung", /\b(?:aunque|a pesar de|pese a)\b/],
    ["ursache", /\b(?:porque|ya que|puesto que)\b/],
    ["folge", /\b(?:por eso|por lo tanto|asi que)\b/],
    ["gegensatz", /\b(?:pero|sin embargo|en cambio)\b/],
    ["zweck", /\b(?:para que|para)\b/],
    ["vorzeitigkeit", /\b(?:antes de|para entonces|para cuando)\b/],
    ["abschluss", /\b(?:ya|todavia|nunca|alguna vez)\b/],
    ["zeitmarker-vergangenheit", /\b(?:ayer|anoche|anteayer|pasad[oa]s?|hace \w+)\b/],
    ["zeitmarker-gegenwart", /\b(?:hoy|ahora|esta semana|este mes|este ano)\b/],
    ["zeitmarker-zukunft", /\b(?:manana|pasado manana|proxim[oa]s?|el ano que viene|la semana que viene)\b/],
    ["imperfecto", /\b\w+(?:aba|abas|abamos|aban|iamos|iais)\b/],
    ["indefinido-unregelmassig", /\b(?:fui|fue|fueron|hice|hizo|dije|dijo|tuve|tuvo|estuve|estuvo|pude|pudo|vine|vino|puse|puso|traje|trajo)\b/],
    ["reflexiv", /\b(?:me|te|se|nos)\s+(?:despierto|despiertas|despierta|despertamos|pongo|pones|pone|ponemos|quedo|quedas|queda|quedamos)\b/],
    ["progressiv", /\b(?:estaba|estabas|estabamos|estaban|estoy|estas|esta|estamos|estan)\s+\w+(?:ando|iendo|yendo)\b/],
    ["perfekt", /\b(?:he|has|ha|hemos|han)\s+\w+(?:ado|ido|to|so|cho)\b/],
    ["pluscuamperfekt", /\b(?:habia|habias|habiamos|habian)\s+\w+(?:ado|ido|to|so|cho)\b/],
    ["futuro-compuesto", /\b(?:habre|habras|habra|habremos|habran)\s+\w+(?:ado|ido|to|so|cho)\b/],
    ["ir-a", /\b(?:voy|vas|va|vamos|van)\s+a\s+\w+(?:ar|er|ir)\b/],
    ["artikel-maskulin-singular", /^(?:el|un)\s/],
    ["artikel-feminin-singular", /^(?:la|una)\s/],
    ["artikel-maskulin-plural", /^(?:los|unos)\s/],
    ["artikel-feminin-plural", /^(?:las|unas)\s/]
  ];
  for (const [feature, pattern] of cues) if (pattern.test(text)) features.add(feature);
  if (/[a-záéíóúñ]+ía(?:s|n)?(?=$|[\s,.!?¿¡;:])/i.test(line)) features.add("imperfecto");
  if (/\b(?:habl|com|estudi|llegu?|trabaj|viaj|mir|escuch|tom|jug|cerr|envi|reserv|visit|llam|mand|cocin|entren|bail|compr|termin|empez|perd|vend|beb|corr|recib|decid|escrib|abr)(?:é|ó)(?=$|[\s,.!?¿¡;:])/i.test(line)) features.add("indefinido-regular");
  if (/\b(?:[a-z]+(?:ar|er|ir)|tendr|vendr|podr|pondr|saldr|dir|har|habr|querr|sabr)(?:é|ás|á|emos|éis|án)(?=$|[\s,.!?¿¡;:])/i.test(line)) features.add("futuro-simple");
  return features;
}

function selectCourseExamples(examples) {
  const selected = [];
  const additional = [];
  const covered = new Set();
  for (const example of examples) {
    const features = courseExampleFeatures(example);
    const signature = [...features].sort().join("|");
    if (features.size === 1 || !covered.has(signature)) {
      selected.push(example);
      covered.add(signature);
    } else {
      additional.push(example);
    }
  }
  return { selected, additional };
}

function renderStructuredCourseNotes(lines, query = "", sources = []) {
  const unique = [];
  const seen = new Set();
  for (const rawLine of lines) {
    const line = rawLine.trim();
    const key = line.toLocaleLowerCase("es");
    if (!line || seen.has(key)) continue;
    seen.add(key);
    unique.push(line);
  }
  if (!unique.length) return "";
  const rules = [];
  const rows = [];
  const examples = [];
  let exampleMode = false;
  for (const line of unique) {
    const heading = normalizedText(line).replace(/[:.]\s*$/, "");
    if (/^(beispiele(?: aus dem unterricht)?|ejemplos|ubungen(?: mit losungen)?|ejercicios(?: con soluciones)?)$/.test(heading)) {
      exampleMode = true;
      continue;
    }
    if (exampleMode && /^(verwendung|bildung|unregelmassige|regelmassige|regla de oro|formel|typische zeitbezuge|wann wahle ich|vergleich der)/.test(heading)) {
      exampleMode = false;
    }
    const pair = line.match(/^([^=→]{1,60})\s+(?:=|→)\s+([^=→]{1,100})$/) ||
      line.match(/^((?:yo|tú|él|ella|usted|nosotros|nosotras|ellos|ellas|ustedes)(?:\s*\/\s*(?:yo|tú|él|ella|usted|nosotros|nosotras|ellos|ellas|ustedes))*)\s*:\s*([^:]{1,60})$/i);
    if (pair && (!isCourseExample(pair[1]) || pair[1].includes("/") || pair[1].trim().split(/\s+/).length <= 2)) {
      rows.push([pair[1].trim(), pair[2].trim()]);
      continue;
    }
    if (isCourseExample(line) || (exampleMode && !/^(?:regla|formel|bildung|verwendung|hinweis|wichtig|regelmassige|unregelmassige)\b/.test(heading))) {
      examples.push(line);
      continue;
    }
    rules.push(line);
  }
  const { selected, additional } = selectCourseExamples(examples);
  const extraMatchesQuery = query && additional.some((line) => line.toLocaleLowerCase("de").includes(query));
  const table = rows.length ? renderConjugationTable({ title: "Formen und Bedeutung", headers: ["Ausdruck / Form", "Bedeutung / Form"], rows }) : "";
  return `<div class="course-integration">
    ${rules.length ? `<div class="course-rules">${rules.map((line) => `<p>${escapeHTML(line)}</p>`).join("")}</div>` : ""}
    ${table}
    ${selected.length ? `<div class="course-examples"><b>Beispiele</b>${selected.map((line) => `<div class="grammar-example"><strong>${escapeHTML(line)}</strong></div>`).join("")}</div>` : ""}
    ${additional.length ? `<details class="course-extra-examples"${extraMatchesQuery ? " open" : ""}><summary>Weitere Beispiele (${additional.length})</summary>${additional.map((line) => `<div class="grammar-example"><strong>${escapeHTML(line)}</strong></div>`).join("")}</details>` : ""}
    <details class="course-original"><summary>Vollständigen Import zur Kontrolle ansehen</summary>
      ${renderGrammarText(unique)}
      ${sources.length ? `<p>Quellen: ${sources.map(escapeHTML).join(", ")}</p>` : ""}
    </details>
  </div>`;
}

function renderTenseCourseNotes(lines = [], query = "") {
  return renderStructuredCourseNotes(lines, query);
}

function renderAnchorPhrases() {
  const query = normalizedText(document.querySelector("#anchor-phrase-search").value.trim());
  const matches = anchorPhrases.filter((phrase) => {
    const text = `${phrase.category} ${phrase.pattern} ${phrase.translation} ${phrase.usage} ${phrase.replace} ${phrase.examples.flat().join(" ")}`;
    return normalizedText(text).includes(query);
  });
  const categories = [...new Set(anchorPhrases.map((phrase) => phrase.category))].sort((a, b) => a.localeCompare(b, "de"));
  document.querySelector("#anchor-phrase-grid").innerHTML = categories.map((category) => {
    const phrases = matches.filter((phrase) => phrase.category === category);
    if (!phrases.length) return "";
    return `<section class="anchor-phrase-group"><h2>${escapeHTML(category)}</h2><div class="anchor-phrase-grid">${phrases.map((phrase) => `
    <article class="anchor-phrase-card">
      <h3>${escapeHTML(phrase.pattern)}</h3>
      <p class="anchor-phrase-translation">${escapeHTML(phrase.translation)}</p>
      <p>${escapeHTML(phrase.usage)}</p>
      <div class="anchor-phrase-examples">${phrase.examples.map(([example, translation]) => `<div class="grammar-example"><strong>${escapeHTML(example)}</strong><span>${escapeHTML(translation)}</span></div>`).join("")}</div>
      <div class="anchor-phrase-tip"><b>Zum Austauschen</b><p>${escapeHTML(phrase.replace)}</p></div>
    </article>`).join("")}</div></section>`;
  }).join("");
  document.querySelector("#anchor-phrase-empty").classList.toggle("hidden", matches.length > 0);
}

function getConnectorSections(notes = state.grammarNotes) {
  const sections = connectorSections.map((section) => ({ ...section, rows: section.rows.map((row) => [...row]) }));
  const unassigned = [];
  const known = new Set(sections.flatMap((section) => section.rows.flatMap(([terms]) =>
    terms.split(/\s*\/\s*/).map((term) => normalizedText(term.replace(/\s*\+.*/, "").trim()))
  )));
  let currentSection = null;
  let currentFile = null;
  for (const note of notes.filter((item) => item.topicId === "konnektoren")) {
    if (note.fileName !== currentFile) currentSection = null;
    currentFile = note.fileName;
    for (const rawLine of note.text.split(/\r?\n/)) {
      const line = rawLine.trim().replace(/^#{1,6}\s*/, "");
      if (!line) continue;
      const pair = line.match(/^([^=]{1,60})\s+=\s+(.{1,100})$/);
      if (pair) {
        const terms = pair[1].trim();
        const translation = pair[2].trim();
        if (!currentSection || /[.!?¿¡+:]/.test(terms)) {
          unassigned.push(line);
          continue;
        }
        const keys = terms.split(/\s*\/\s*/).map((term) => normalizedText(term.trim()));
        if (keys.some((key) => known.has(key))) continue;
        keys.forEach((key) => known.add(key));
        currentSection.rows.push([terms, translation]);
        continue;
      }
      const heading = normalizedText(line).replace(/\s*[-–—]\s*¿?por que\??:?\s*$/, "");
      const matches = heading.length <= 60 && !/[.!?¿¡=]/.test(heading)
        ? sections.filter((section) => new RegExp(`\\b(?:${section.headings.source})\\b`, "i").test(heading))
        : [];
      const explanatory = /^(?:se (?:usa|utiliza|emplea|refiere)|sirve|sirven|funciona|funcionan|introduce|introducen|indica|indican|expresa|expresan|conecta|conectan|este|esta|estos|estas|es|diese|dieser|damit|sie|man)\b/.test(heading);
      if (!explanatory && matches.length === 1 && heading.search(matches[0].headings) === 0) {
        currentSection = matches[0];
      } else if (!explanatory) {
        const looksLikeHeading = /:$/.test(line) || (line.length <= 60 && !/[.!?¿¡,;]/.test(line) && (heading.split(/\s+/).length <= 4 || matches.length > 1));
        if (looksLikeHeading) currentSection = null;
      }
    }
  }
  return { sections, unassigned: [...new Set(unassigned)] };
}

function renderConnectorSections({ sections, unassigned }, query) {
  return `<div class="connector-overview">${sections.map((section) => {
    const text = `${section.title} ${section.rule} ${section.rows.flat().join(" ")} ${section.example.join(" ")}`.toLocaleLowerCase("de");
    const table = { title: "Spanisch und Bedeutung", headers: ["Spanisch", "Deutsch"], rows: section.rows };
    return `<details class="connector-section"${query && text.includes(query) ? " open" : ""}>
      <summary>${escapeHTML(section.title)}</summary>
      <div class="connector-section-body">
        <p><b>Wann und wie?</b> ${escapeHTML(section.rule)}</p>
        ${renderConjugationTable(table)}
        <div class="grammar-example"><strong>${escapeHTML(section.example[0])}</strong><span>${escapeHTML(section.example[1])}</span></div>
      </div>
    </details>`;
  }).join("")}
    ${unassigned.length ? `<details class="connector-section"${query && unassigned.some((line) => line.toLocaleLowerCase("de").includes(query)) ? " open" : ""}><summary>Nicht eindeutig zugeordnet (${unassigned.length})</summary><div class="connector-section-body"><p>Bitte die Zuordnung anhand des Originalimports prüfen.</p>${unassigned.map((line) => `<p>${escapeHTML(line)}</p>`).join("")}</div></details>` : ""}
  </div>`;
}

function renderGrammar() {
  const query = document.querySelector("#grammar-search").value.trim().toLocaleLowerCase("de");
  const courseTopics = new Set(state.grammarNotes.map((note) => note.topicId));
  const tenseNotes = getTenseCourseNotes();
  const connectors = getConnectorSections();
  const topics = grammarTopics.filter((topic) => {
    const matchesFilter = grammarFilter === "all" || topic.category === grammarFilter;
    const notes = state.grammarNotes.filter((note) => note.topicId === topic.id);
    const forms = (topic.forms || []).map((form) => `${tenseFormSearchText(form)} ${(tenseNotes.sections.get(form.id) || []).join(" ")}`).join(" ");
    const connectorContent = topic.id === "konnektoren" ? connectors.sections.map((section) => `${section.title} ${section.rule} ${section.rows.flat().join(" ")} ${section.example.join(" ")}`).join(" ") : "";
    const content = `${topic.title} ${topic.subtitle} ${topic.rule} ${topic.examples.flat().join(" ")} ${topic.tip} ${topic.guidance || ""} ${topic.roadmap || ""} ${forms} ${connectorContent} ${notes.map((note) => note.text).join(" ")}`.toLocaleLowerCase("de");
    return matchesFilter && content.includes(query);
  });
  const revealResults = Boolean(query) || grammarFilter !== "all";
  const groups = grammarThemes.map((theme) => {
    const groupTopics = topics.filter((topic) => (topic.group || topic.category) === theme.id)
      .sort((a, b) => a.number.localeCompare(b.number, "en", { numeric: true }));
    if (!groupTopics.length) return "";
    const cards = groupTopics.map((topic) => `
      <details class="grammar-card"${revealResults ? " open" : ""}>
        <summary class="grammar-card-head">
          <span class="grammar-number">${topic.number}</span>
          <span class="grammar-card-title"><h3>${escapeHTML(topic.title)}</h3><p>${courseTopics.has(topic.id) ? "Unterrichtsthema" : "Übersicht"} · ${escapeHTML(topic.subtitle)}</p></span>
          <span class="grammar-chevron">⌄</span>
        </summary>
        <div class="grammar-card-body">
          ${topic.rule ? `<div class="grammar-rule">${topic.rule}</div>` : ""}
          ${!topic.forms && !["konnektoren", "marcadores-tiempo"].includes(topic.id) ? renderGrammarNotes(topic.id, false, query) : ""}
          ${(topic.forms || []).map((form) => renderTenseForm(
            { ...form, courseNotes: tenseNotes.sections.get(form.id) || [] },
            Boolean(query) && `${tenseFormSearchText(form)} ${(tenseNotes.sections.get(form.id) || []).join(" ")}`.toLocaleLowerCase("de").includes(query),
            query
          )).join("")}
          ${topic.id === "konnektoren" ? renderConnectorSections(connectors, query) : `<div class="grammar-examples">${topic.examples.map(([example, translation]) => `<div class="grammar-example"><strong>${example}</strong><span>${escapeHTML(translation)}</span></div>`).join("")}</div>`}
          <div class="grammar-tip">${escapeHTML(topic.tip)}</div>
          ${topic.guidance ? `<div class="grammar-guidance"><b>Regionale Einordnung</b><p>${escapeHTML(topic.guidance)}</p></div>` : ""}
          ${topic.roadmap ? `<div class="grammar-roadmap"><b>Reihenfolge zum Nachholen</b><p>${escapeHTML(topic.roadmap)}</p></div>` : ""}
          ${topic.id === "pasados" ? renderTenseCourseNotes(tenseNotes.overview, query) : ""}
          ${topic.id === "futuro-perifrastico" ? renderTenseCourseNotes(tenseNotes.futureOverview, query) : ""}
          ${topic.id === "konnektoren" ? renderGrammarNotes(topic.id, true, query) : ""}
        </div>
      </details>`).join("");
    return `<section class="grammar-theme">
      <details class="grammar-theme-panel"${revealResults ? " open" : ""}>
        <summary class="grammar-theme-head">
          <span class="grammar-theme-mark">${String(grammarThemes.indexOf(theme) + 1).padStart(2, "0")}</span>
          <span class="grammar-theme-title"><h2>${escapeHTML(theme.title)}</h2><p>${escapeHTML(theme.subtitle)}</p></span>
          <span class="grammar-theme-count">${groupTopics.length} ${groupTopics.length === 1 ? "Thema" : "Themen"} <span class="grammar-chevron">⌄</span></span>
        </summary>
        <div class="grammar-theme-body">${cards}</div>
      </details>
    </section>`;
  }).join("");
  document.querySelector("#grammar-grid").innerHTML = groups;
  document.querySelector("#grammar-empty").classList.toggle("hidden", topics.length > 0);
}

function renderGrammarNotes(topicId, originalOnly = false, query = "") {
  const notes = state.grammarNotes.filter((note) => note.topicId === topicId);
  if (!notes.length) return "";
  const lines = notes.flatMap((note) => note.text.split(/\r?\n/)).map((line) => line.trim()).filter(Boolean);
  const sources = [...new Set(notes.map((note) => note.fileName).filter(Boolean))];
  if (!originalOnly) return renderStructuredCourseNotes(lines, query, sources);
  return `<details class="imported-note">
    <summary>${originalOnly ? "Originalimport ansehen (nicht vollständig ausgewertet)" : `Deine Unterrichtsnotizen ansehen (${lines.length})`}</summary>
    <h4>${originalOnly ? "Originalmaterial zur Kontrolle" : "Dein Grammatikblock aus dem Unterricht"}</h4>
    ${renderGrammarText(lines)}
    ${sources.length ? `<details class="note-sources"><summary>Quellen</summary><p>${sources.map(escapeHTML).join(", ")}</p></details>` : ""}
  </details>`;
}

function renderGrammarText(lines) {
  const blocks = [];
  let paragraph = [];
  let list = [];
  const flushParagraph = () => {
    if (paragraph.length) blocks.push(`<p>${paragraph.map((line) => {
      const escaped = escapeHTML(line);
      return escaped.replace(/^([^:]{1,28}:)\s/, "<strong>$1</strong> ");
    }).join("<br>")}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (list.length) blocks.push(`<ul>${list.map((line) => `<li>${escapeHTML(line)}</li>`).join("")}</ul>`);
    list = [];
  };
  for (const line of lines) {
    if (/^(?:[-*•]|\d+[.)])\s+/.test(line)) {
      flushParagraph();
      list.push(line.replace(/^(?:[-*•]|\d+[.)])\s+/, ""));
    } else if (line.length <= 90 && !/[.!?:;]$/.test(line) && !/\s{2,}/.test(line)) {
      flushParagraph();
      flushList();
      blocks.push(`<h5>${escapeHTML(line)}</h5>`);
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();
  return blocks.join("");
}

function startReview() {
  reviewQueue = state.words.filter(isDue);
  reviewIndex = 0;
  if (!reviewQueue.length) {
    showToast("Für heute bist du auf dem Laufenden. ¡Muy bien!");
    return;
  }
  document.querySelector("#vocab-list").classList.add("hidden");
  document.querySelector(".vocab-toolbar").classList.add("hidden");
  document.querySelector(".vocab-summary").classList.add("hidden");
  document.querySelector("#vocab-empty").classList.add("hidden");
  document.querySelector("#review-panel").classList.remove("hidden");
  renderReviewCard();
}

function renderReviewCard() {
  const word = reviewQueue[reviewIndex];
  if (!word) return finishReview();
  document.querySelector("#review-progress").textContent = `WORT ${reviewIndex + 1} VON ${reviewQueue.length}`;
  document.querySelector("#review-topic").textContent = `${word.topic} · Stufe ${word.level}`;
  document.querySelector("#review-direction").textContent = reviewReverse ? "Wie heißt das auf Deutsch?" : "Wie heißt das auf Spanisch?";
  document.querySelector("#review-prompt").textContent = reviewReverse ? word.spanish : word.german;
  document.querySelector("#answer-input").value = "";
  document.querySelector("#answer-input").disabled = false;
  document.querySelector("#answer-input").classList.remove("correct-answer", "incorrect-answer");
  document.querySelector("#answer-reveal").classList.add("hidden");
  document.querySelector("#rating-row").classList.add("hidden");
  document.querySelector("#reveal-answer").classList.remove("hidden");
  const answer = reviewReverse ? word.german : word.spanish;
  document.querySelector("#answer-main").textContent = answer;
  document.querySelector("#answer-example").innerHTML = word.example
    ? `${escapeHTML(word.example)}<span>${escapeHTML(word.exampleDe || "")}</span>`
    : "Kein Beispielsatz hinterlegt.";
}

function revealAnswer() {
  const word = reviewQueue[reviewIndex];
  const input = document.querySelector("#answer-input");
  const typed = input.value.trim().toLocaleLowerCase("es").normalize("NFC");
  const expected = (reviewReverse ? word.german : word.spanish).toLocaleLowerCase("es").normalize("NFC");
  if (typed) {
    const norm = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[¿?¡!.,;:]/g, "").replace(/\s+/g, " ").trim();
    const acceptedAnswers = expected.split(/[;/]/).map(norm);
    input.classList.add(acceptedAnswers.includes(norm(typed)) ? "correct-answer" : "incorrect-answer");
    input.disabled = true;
  }
  document.querySelector("#answer-reveal").classList.remove("hidden");
  document.querySelector("#rating-row").classList.remove("hidden");
  document.querySelector("#reveal-answer").classList.add("hidden");
}

function rateCard(rating) {
  const word = reviewQueue[reviewIndex];
  const previousWord = { ...word };
  const previousReviewedToday = state.reviewedToday;
  const previousReviewDate = state.reviewDate;
  const now = Date.now();
  if (rating === "again") {
    word.lapses = (word.lapses || 0) + 1;
    word.level = 0;
    word.dueAt = now + 10 * 60 * 1000;
    word.interval = 0;
  } else {
    word.reps = (word.reps || 0) + 1;
    if (rating === "good" || rating === "easy") word.level = Math.min(word.level + (rating === "easy" ? 2 : 1), 6);
    word.interval = LEVEL_INTERVALS[word.level] || 1;
    word.dueAt = now + word.interval * DAY;
  }
  state.reviewedToday += 1;
  state.reviewDate = new Date().toISOString().slice(0, 10);
  if (!saveState()) {
    Object.assign(word, previousWord);
    state.reviewedToday = previousReviewedToday;
    state.reviewDate = previousReviewDate;
    return;
  }
  reviewIndex += 1;
  renderStats();
  renderReviewCard();
}

function finishReview() {
  document.querySelector("#review-panel").classList.add("hidden");
  document.querySelector(".vocab-toolbar").classList.remove("hidden");
  document.querySelector(".vocab-summary").classList.remove("hidden");
  renderVocabulary();
  showToast(`Wiederholung geschafft – ${reviewQueue.length} Wörter aktiv abgerufen. ¡Buen trabajo!`);
}

function closeReview() {
  document.querySelector("#review-panel").classList.add("hidden");
  document.querySelector(".vocab-toolbar").classList.remove("hidden");
  document.querySelector(".vocab-summary").classList.remove("hidden");
  renderVocabulary();
}

function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '"' && quoted && text[i + 1] === '"') { field += '"'; i += 1; }
    else if (char === '"') quoted = !quoted;
    else if ((char === "," || char === ";" || char === "\t") && !quoted) { row.push(field.trim()); field = ""; }
    else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[i + 1] === "\n") i += 1;
      row.push(field.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      field = "";
    } else field += char;
  }
  if (field || row.length) { row.push(field.trim()); rows.push(row); }
  if (rows.length < 2) throw new Error("Die CSV-Datei enthält keine Datenzeilen.");
  const headers = rows.shift().map((header) => header.toLocaleLowerCase("de").replace(/^\uFEFF/, "").trim());
  const findColumn = (aliases) => headers.findIndex((header) => aliases.includes(header));
  const esIndex = findColumn(["spanish", "es", "español", "espanol", "spanisch", "vokabel", "wort"]);
  const deIndex = findColumn(["german", "de", "deutsch", "translation", "übersetzung", "uebersetzung", "bedeutung"]);
  if (esIndex < 0 || deIndex < 0) throw new Error("Bitte nutze Spaltenüberschriften wie „spanish“ und „german“.");
  const topicIndex = findColumn(["topic", "thema", "category", "kategorie"]);
  const exampleIndex = findColumn(["example", "beispiel", "sentence", "satz"]);
  const exampleDeIndex = findColumn(["examplede", "beispielde", "übersetzung beispiel", "satzde"]);
  return rows.map((cells) => ({
    spanish: cells[esIndex] || "",
    german: cells[deIndex] || "",
    topic: topicIndex >= 0 ? cells[topicIndex] : "Mein Kurs",
    example: exampleIndex >= 0 ? cells[exampleIndex] : "",
    exampleDe: exampleDeIndex >= 0 ? cells[exampleDeIndex] : ""
  })).filter((word) => word.spanish && word.german);
}

function findContextualSuggestions(importedWords) {
  const searchText = importedWords.map((word) => [word.spanish, word.german, word.topic, word.example, word.exampleDe].join(" ")).join(" ")
    .toLocaleLowerCase("de")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  const existing = new Set(state.words.map((word) => vocabularyKey(word.spanish)));
  importedWords.forEach((word) => existing.add(vocabularyKey(word.spanish)));
  const suggestions = [];
  for (const group of contextualVocabulary) {
    if (!group.pattern.test(searchText)) continue;
    for (const candidate of group.words) {
      const key = vocabularyKey(candidate.spanish);
      if (existing.has(key)) continue;
      existing.add(key);
      suggestions.push(makeWord(candidate, "suggested"));
      if (suggestions.length >= 6) return suggestions;
    }
  }
  return suggestions;
}

const grammarMatchers = [
  ["marcadores-tiempo", /\b(marcadores? de tiempo|zeitmarker|zeitmarkierungen)\b/i],
  ["pasados", /\b(pasados mas comunes|pasados|pasado simple|pasado imperfecto|pasado continuo|pasado perfecto|pretérito simple|pretérito imperfecto)\b/i],
  ["presente-futuro", /\b(presente con valor futuro|prasens mit zukunftsbedeutung)\b/i],
  ["futuro-compuesto", /\b(futuro compuesto|futuro perfecto|futuro anterior)\b/i],
  ["gustos", /\b(gustar|encantar|interesar|gustos y sentimientos|vorlieben und gefuhle|me gusta|dar miedo)\b/i],
  ["articulos", /\b(articulos definidos|articulos indefinidos|articulos|artikel|genus|geschlecht)\b/i],
  ["kontraktionen", /\b(contracciones|kontraktionen|kontraktion)\b/i],
  ["fragen", /\b(formas de preguntas|palabras interrogativas|frageworter|frageworte|preguntas|fragewort)\b/i],
  ["regelmaessige-verben", /\b(verbos regulares|regelmassige verben|regelmassigen verben)\b/i],
  ["anrede", /\b(pronombres de tratamiento|anredeformen|anrede|usted y ustedes|ustedes y usted|voseo|ustedeo|tuteo)\b/i],
  ["relativzeiten", /\b(consecutio temporum|zeitfolge|concordancia de tiempos)\b/i],
  ["subjuntivo-tiempo", /\b(cuando|en cuanto|hasta que)\b.*\b(subjuntivo|futuro|zukunft)\b|\b(subjuntivo)\b.*\b(cuando|en cuanto|hasta que)\b/i],
  ["futuro-perifrastico", /\b(futuros mas usados en colombia|futuro perifrastico|ir a \+ infinitivo)\b/i],
  ["futuro-simple", /\b(futuro simple|futuro|zukunft|ir a \+ infinitivo)\b/i],
  ["subjuntivo", /\b(subjuntivo|conjuntivo)\b/i],
  ["pasado-pluscuamperfecto", /\b(pluscuamperfecto|preterito pluscuamperfecto)\b/i],
  ["perfecto", /\b(perfecto compuesto|preterito perfecto|perfekt)\b/i],
  ["pasados", /\b(indefinido|imperfecto|preterito|pasados mas comunes|pasado simple|pasado imperfecto|pasado continuo|pasado perfecto|vergange(nheit|nheitsformen)|zeitformen|zeiten|tiempos verbales)\b/i],
  ["presente", /\b(presente|prasens|gegenwart)\b/i],
  ["konditional", /\b(condicional|konditional|konditionalsatz|bedingungssatz|oraciones condicionales)\b/i],
  ["relative", /\b(relativsatz|relativsatze|relativos|relativpronomen)\b/i],
  ["pronomen", /\b(objektpronomen|pronombres de objeto|pronombres objeto)\b/i],
  ["konnektoren", /\b(konnektoren|konnektor|conectores|verknupfung|satzverbindungen)\b/i],
  ["passiv", /\b(passiv|pasiva|voz pasiva|se impersonal)\b/i],
  ["periphrasen", /\b(perifrasis|periphrasen|verbperiphrase)\b/i]
];

function normalizedText(text) {
  return text.toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function vocabularyKey(text) {
  return normalizedText(text.trim()).replace(/^(el|la|los|las)\s+/, "").replace(/\s+/g, " ");
}

function parseNotes(text) {
  const words = [];
  const notes = [];
  const unassigned = [];
  let topic = "Mein Kurs";
  let grammarId = null;
  let grammarLines = [];
  function flushGrammar() {
    if (grammarId && grammarLines.length) notes.push({ topicId: grammarId, text: grammarLines.join("\n") });
    grammarLines = [];
  }
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const clean = line.replace(/^#{1,6}\s*/, "").replace(/^[-*]\s+/, "").trim();
    const match = grammarMatchers.find(([, pattern]) => pattern.test(normalizedText(clean)));
    const heading = /^#\s/.test(line);
    const subheading = /^#{2,6}\s/.test(line);
    const pair = clean.match(/^(.{1,100}?)\s+(?:=|→|–|—|-)\s+(.{1,160})$/);
    if (pair && !grammarId && !/^#{1,6}\s/.test(line)) {
      words.push({ spanish: pair[1], german: pair[2], topic });
      continue;
    }
    if (subheading && grammarId) {
      const explicitFutureSimple = match?.[0] !== "futuro-simple" || /\bfuturo simple\b/.test(normalizedText(clean));
      if (match && explicitFutureSimple && ["futuro-perifrastico", "futuro-simple", "presente-futuro", "futuro-compuesto"].includes(match[0])) {
        flushGrammar();
        grammarId = match[0];
        grammarLines.push(clean);
        continue;
      }
      grammarLines.push(clean);
      continue;
    }
    const plainHeading = match && clean.length <= 72 && !/[,.!?;:]/.test(clean) && !/\s{2,}/.test(clean);
    if (match && (heading || !grammarId || plainHeading)) {
      flushGrammar();
      grammarId = match[0];
      grammarLines.push(clean);
      continue;
    }
    if (/^#{1,6}\s/.test(line)) {
      flushGrammar();
      if (/^(?:vocabulario|vokabeln|wortschatz|gramatica|grammatik|unterlagen|erganzungen|erganzung)\b/i.test(normalizedText(clean))) {
        grammarId = null;
        continue;
      }
      topic = clean;
      grammarId = null;
      unassigned.push(clean);
      continue;
    }
    if (grammarId) {
      grammarLines.push(clean);
    } else {
      unassigned.push(clean);
    }
  }
  flushGrammar();
  return { words, notes, unassigned };
}

function parseImport(fileName, text) {
  const extension = fileName.toLocaleLowerCase().split(".").pop();
  if (extension === "csv") return { words: parseCSV(text), notes: [], unassigned: [] };
  if (extension === "txt" || extension === "md") return parseNotes(text);
  if (extension !== "json" && extension !== "canvas") throw new Error("Dateityp nicht unterstützt. Nutze CSV, JSON, .canvas, Markdown oder Text.");
  const data = JSON.parse(text);
  if (Array.isArray(data)) {
    const words = [];
    const unassigned = [];
    data.forEach((item) => {
      if (!item || typeof item !== "object") { unassigned.push(JSON.stringify(item)); return; }
      const spanish = item.spanish || item.es || item.español || item.spanisch;
      const german = item.german || item.de || item.deutsch || item.translation || item.übersetzung;
      if (typeof spanish !== "string" || typeof german !== "string" || !spanish.trim() || !german.trim()) {
        unassigned.push(JSON.stringify(item));
        return;
      }
      words.push({ spanish, german, topic: item.topic || item.thema || item.category, example: item.example || item.beispiel, exampleDe: item.exampleDe || item.beispielDe });
    });
    return { words, notes: [], unassigned };
  }
  if (data && Array.isArray(data.nodes)) {
    const result = { words: [], notes: [], unassigned: [] };
    for (const node of data.nodes) {
      if (typeof node.text !== "string") {
        result.unassigned.push(`Nicht unterstützter Canvas-Knoten: ${node.file || node.url || node.type || "unbekannt"}`);
        continue;
      }
      const parsed = parseNotes(node.text);
      result.words.push(...parsed.words);
      result.notes.push(...parsed.notes);
      result.unassigned.push(...parsed.unassigned);
    }
    return result;
  }
  throw new Error("JSON muss eine Wortliste oder ein Obsidian-Canvas mit nodes enthalten.");
}

function renderImportReports() {
  const count = state.importReports.length;
  const unassigned = state.importReports.reduce((total, report) => total + report.unassigned.length, 0);
  document.querySelector("#import-history").classList.toggle("hidden", count === 0);
  document.querySelector("#import-history-summary").textContent = `Importberichte (${count})${unassigned ? ` · ${unassigned} nicht zugeordnet` : ""}`;
  document.querySelector("#import-results").innerHTML = state.importReports.map((report) => `
    <details class="import-report">
      <summary><b>${escapeHTML(report.fileName)}</b> · ${report.words} neue Kurswörter · ${report.notes} neue Grammatiknotizen · ${report.suggestions} Ergänzungen · ${report.unassigned.length} nicht zugeordnet</summary>
      ${report.unassigned.length ? `<p>Bitte prüfen: Diese Inhalte wurden nicht automatisch zugeordnet.</p><ul>${report.unassigned.map((line) => `<li>${escapeHTML(line)}</li>`).join("")}</ul>` : "<p>Alle erkannten Inhalte wurden einsortiert.</p>"}
    </details>`).join("");
}

function grammarVocabulary(notes, words) {
  const isTerm = (terms) => /^[\p{L}\s'-]+$/u.test(terms) && terms.trim().split(/\s+/).length <= 5;
  const imported = [];
  let vocabularySection = false;
  let lastFile;
  let lastTopic;
  for (const note of notes) {
    if (note.fileName !== lastFile || note.topicId !== lastTopic) vocabularySection = false;
    lastFile = note.fileName;
    lastTopic = note.topicId;
    for (const rawLine of note.text.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line) continue;
      if (/^(?:vocabulario|vokabeln|wortschatz)\s*:?\s*$/i.test(line)) {
        vocabularySection = true;
        continue;
      }
      const pair = line.match(/^([^=→]{1,60})\s+(?:=|→)\s+([^=→]{1,100})$/);
      if (vocabularySection && pair && isTerm(pair[1].trim())) {
        imported.push({ spanish: pair[1].trim(), german: pair[2].trim(), topic: "Grammatik" });
      } else {
        vocabularySection = false;
      }
    }
  }
  if (notes.some((note) => note.topicId === "konnektoren")) {
    const baseline = new Set(connectorSections.flatMap((section) => section.rows.map(([terms]) => terms)));
    imported.push(...getConnectorSections(notes).sections.flatMap((section) => section.rows
      .filter(([terms]) => !baseline.has(terms) && isTerm(terms))
      .map(([spanish, german]) => ({ spanish, german, topic: "Konnektoren" }))));
  }
  const existing = new Set(words.map((word) => vocabularyKey(word.spanish)));
  const curated = notes.some((note) => note.topicId === "konnektoren") ? connectorVocabulary : [];
  return [...imported, ...curated].filter((word) => {
    const key = vocabularyKey(word.spanish);
    if (existing.has(key)) return false;
    existing.add(key);
    return true;
  }).map((word) => makeWord(word, "grammar"));
}

function migrateGrammarVocabulary() {
  if (state.grammarVocabularyVersion >= 1) return;
  const added = grammarVocabulary(state.grammarNotes, state.words);
  const previousState = state;
  state = { ...state, words: [...added, ...state.words], grammarVocabularyVersion: 1 };
  if (!saveState()) state = previousState;
}

async function importWords(file) {
  try {
    const parsed = parseImport(file.name, await file.text());
    if (!document.querySelector("#review-panel").classList.contains("hidden")) closeReview();
    const normalized = parsed.words.map((word) => {
      const newWord = makeWord(word, "canvas");
      if (newWord.topic === "Mein Kurs") {
        const group = contextualVocabulary.find(({ pattern }) => pattern.test(normalizedText([newWord.spanish, newWord.german].join(" "))));
        if (group) newWord.topic = group.words[0].topic;
      }
      return newWord;
    });
    const existing = new Map(state.words.map((word) => [vocabularyKey(word.spanish), word]));
    const upgrades = new Map();
    const unique = normalized.filter((word) => {
      const key = vocabularyKey(word.spanish);
      const prior = existing.get(key);
      if (prior) {
        if (prior.source !== "canvas" && !upgrades.has(key)) {
          upgrades.set(key, { ...prior, spanish: word.spanish, german: word.german, topic: word.topic, example: word.example || prior.example, exampleDe: word.exampleDe || prior.exampleDe, source: "canvas" });
        }
        return false;
      }
      existing.set(key, word);
      return true;
    });
    const knownNotes = new Set(state.grammarNotes.flatMap((note) => note.text.split(/\r?\n/).map((line) => `${note.topicId}\n${line.trim()}`)));
    const newNotes = parsed.notes.flatMap((note) => {
      const lines = note.text.split(/\r?\n/).filter((line) => {
        const key = `${note.topicId}\n${line.trim()}`;
        if (!line.trim() || knownNotes.has(key)) return false;
        knownNotes.add(key);
        return true;
      });
      return lines.length ? [{ ...note, text: lines.join("\n"), fileName: file.name }] : [];
    });
    const suggestions = findContextualSuggestions(normalized);
    const grammarWords = grammarVocabulary(parsed.notes, [...state.words, ...unique, ...suggestions]);
    const previousState = state;
    state = {
      ...state,
      words: [...grammarWords, ...suggestions, ...unique, ...state.words.map((word) => upgrades.get(vocabularyKey(word.spanish)) || word)],
      grammarNotes: [...state.grammarNotes, ...newNotes],
      importReports: [{ fileName: file.name, words: unique.length + grammarWords.length, notes: newNotes.length, suggestions: suggestions.length, unassigned: parsed.unassigned }, ...state.importReports]
    };
    if (!saveState()) {
      state = previousState;
      return;
    }
    renderVocabulary();
    renderGrammar();
    renderImportReports();
    showToast(`${file.name}: ${unique.length + grammarWords.length} Wörter, ${newNotes.length} Grammatiknotizen, ${parsed.unassigned.length} ungeklärt.`);
  } catch (error) {
    console.error("Could not import file.", error);
    showToast(`${file.name}: ${error.message || "Datei konnte nicht gelesen werden."}`);
  }
}

document.querySelectorAll("[data-page]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.page)));
document.querySelectorAll(".filter-tab[data-filter]").forEach((button) => button.addEventListener("click", () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-tab[data-filter]").forEach((tab) => tab.classList.toggle("active", tab === button));
  renderVocabulary();
}));
document.querySelector("#level-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-level]");
  if (!button) return;
  activeFilter = activeFilter === `level:${button.dataset.level}` ? "all" : `level:${button.dataset.level}`;
  document.querySelectorAll(".filter-tab[data-filter]").forEach((tab) => tab.classList.toggle("active", tab.dataset.filter === activeFilter));
  renderVocabulary();
});
document.querySelectorAll(".filter-tab[data-grammar-filter]").forEach((button) => button.addEventListener("click", () => {
  grammarFilter = button.dataset.grammarFilter;
  document.querySelectorAll(".filter-tab[data-grammar-filter]").forEach((tab) => tab.classList.toggle("active", tab === button));
  renderGrammar();
}));
document.querySelector("#vocab-search").addEventListener("input", renderVocabulary);
document.querySelector("#grammar-search").addEventListener("input", renderGrammar);
document.querySelector("#anchor-phrase-search").addEventListener("input", renderAnchorPhrases);
document.querySelector("#tense-practice-select").addEventListener("change", resetTensePractice);
document.querySelector("#tense-practice-kind").addEventListener("change", resetTensePractice);
document.querySelector("#tense-practice-reveal").addEventListener("click", () => { tensePracticeRevealed = true; renderTensePractice(); });
document.querySelector("#tense-practice-previous").addEventListener("click", () => moveTensePractice(-1));
document.querySelector("#tense-practice-next").addEventListener("click", () => moveTensePractice(1));
document.querySelector("#study-button").addEventListener("click", startReview);
document.querySelector("#hero-action").addEventListener("click", () => {
  navigate("vocab");
  if (state.words.some(isDue)) startReview();
});
document.querySelector("#reveal-answer").addEventListener("click", revealAnswer);
document.querySelector("#answer-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !document.querySelector("#reveal-answer").classList.contains("hidden")) revealAnswer();
});
document.querySelectorAll("[data-rating]").forEach((button) => button.addEventListener("click", () => rateCard(button.dataset.rating)));
document.querySelector("#close-review").addEventListener("click", closeReview);
document.querySelector("#review-mode").addEventListener("click", toggleReviewDirection);
document.querySelector("#review-mode-toolbar").addEventListener("click", toggleReviewDirection);
document.querySelector("#import-file").addEventListener("change", async (event) => {
  const files = Array.from(event.target.files);
  event.target.value = "";
  for (const file of files) await importWords(file);
});

migrateGrammarVocabulary();
renderStats();
renderVocabulary();
renderGrammar();
initTensePractice();
renderAnchorPhrases();
renderImportReports();
if (needsVocabularyReset) saveState();
