"use strict";

const STORAGE_KEY = "claro-spanish-v1";
const DAY = 24 * 60 * 60 * 1000;

const LEVEL_INTERVALS = [0, 1, 3, 7, 14, 30, 90];

const grammarTopics = [
  {
    id: "gustos", number: "01", title: "Vorlieben & Gefühle: gustar, encantar und dar", category: "complex",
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
    id: "regelmaessige-verben", number: "04", title: "Regelmäßige Verben auf -ar, -er und -ir", category: "tenses",
    subtitle: "Drei Konjugationsgruppen im Präsens.",
    rule: "Bei regelmäßigen Verben ersetzt du die Infinitivendung durch die passende Personalendung. Beispiele in der 1. Person Singular: habl<b>o</b>, com<b>o</b>, viv<b>o</b>. In Kolumbien verwendet man für mehrere Angesprochene <b>ustedes</b> mit der 3. Person Plural.",
    examples: [["Yo habl<u>o</u>; tú habl<u>as</u>; usted habl<u>a</u>; ustedes habl<u>an</u>.", "Ich spreche; du sprichst; Sie sprechen; ihr / Sie sprechen."], ["Ustedes com<u>en</u> y viv<u>en</u> aquí.", "Ihr esst und lebt hier."]],
    tip: "Reflexive Verben wie levantarse benötigen zusätzlich das passende Pronomen: me levanto, ustedes se levantan."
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
    subtitle: "Grundlage für Gegenwart, Gewohnheiten und Verbformen.",
    rule: "Das <b>Presente de Indicativo</b> beschreibt Gegenwärtiges und Gewohnheiten. Regelmäßige Verben erhalten je nach Endung -ar, -er oder -ir unterschiedliche Personalendungen. Für mehrere Angesprochene nutzt du in Kolumbien <b>ustedes</b> mit der dritten Person Plural.",
    examples: [["<u>Hablo</u> español todos los días.", "Ich spreche jeden Tag Spanisch."], ["<u>Vivimos</u> en Bogotá.", "Wir leben in Bogotá."], ["¿Ustedes <u>hablan</u> español?", "Sprecht ihr Spanisch?"]],
    tip: "Achte auch auf häufige unregelmäßige Formen wie soy, voy und tengo."
  },
  {
    id: "perfecto", number: "02", title: "Pretérito perfecto compuesto", category: "tenses",
    subtitle: "Vergangenes mit Bezug zur Gegenwart.",
    rule: "Das <b>Perfekt</b> wird mit der Gegenwartsform von haber und dem Partizip gebildet. Es wird häufig für Vergangenes mit Gegenwartsbezug verwendet; der Gebrauch variiert regional, auch innerhalb Kolumbiens. Frage deine Lehrkraft nach ihren bevorzugten Formen.",
    examples: [["Hoy <u>he estudiado</u> español.", "Heute habe ich Spanisch gelernt."]],
    tip: "Vergleiche bei der Wahl der Vergangenheitsform Zeitbezug und regionale Verwendung."
  },
  {
    id: "pasados", number: "01", title: "Vergangenheit: Indefinido & Imperfecto", category: "tenses",
    subtitle: "Abgeschlossene Ereignisse und Beschreibungen im Kontrast.",
    rule: "<b>Indefinido</b> erzählt ein begrenztes, abgeschlossenes Ereignis. <b>Imperfecto</b> rahmt, beschreibt Gewohnheiten oder setzt den Hintergrund. Entscheidend ist oft der Blickwinkel, nicht nur das Zeitwort.",
    examples: [["Ayer <u>llegó</u> tarde.", "Gestern kam er spät (ein abgeschlossenes Ereignis)."], ["De niño, <u>jugaba</u> aquí.", "Als Kind spielte ich hier (Gewohnheit)."], ["<u>Hablábamos</u> cuando <u>sonó</u> el teléfono.", "Wir redeten, als das Telefon klingelte (Hintergrund + Ereignis)."]],
    tip: "Frage dich: Erzähle ich, was geschah, oder beschreibe ich die Situation?"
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
    subtitle: "Wie Haupt- und Nebensatz zeitlich zusammenwirken.",
    rule: "Die Zeitform des Hauptsatzes beeinflusst häufig die Wahl in abhängigen Sätzen. Nach einem Vergangenheitsverb der Einflussnahme steht oft der <b>Imperfecto de Subjuntivo</b>; bei zeitgleicher oder vorzeitiger Handlung hilft die Frage nach dem Bezugspunkt.",
    examples: [["Quería que me <u>acompañaras</u>.", "Ich wollte, dass du mich begleitest."], ["Dudaba que lo <u>hubieran terminado</u>.", "Ich bezweifelte, dass sie es fertiggestellt hatten."]],
    tip: "Bestimme zuerst den zeitlichen Bezug im Hauptsatz, dann die Beziehung der Handlungen."
  },
  {
    id: "periphrasen", number: "10", title: "Verbperiphrasen & Nuancen", category: "tenses",
    subtitle: "Verbindungen wie llevar + gerundio und acabar de + Infinitiv.",
    rule: "Verbperiphrasen kombinieren ein Hilfsverb mit Infinitiv, Gerundium oder Partizip und drücken z. B. Verlauf, Beginn, Ende oder Dauer aus. Die Bedeutung ergibt sich aus der gesamten Konstruktion.",
    examples: [["<u>Llevo</u> tres años <u>estudiando</u> español.", "Ich lerne seit drei Jahren Spanisch."], ["<u>Acaba de llegar</u>.", "Er/Sie ist gerade angekommen."], ["<u>Dejó de fumar</u>.", "Er/Sie hörte mit dem Rauchen auf."]],
    tip: "Lerne die Konstruktion mit Zeitbezug und Beispielsatz, nicht als Einzelübersetzung."
  }
];

const contextualVocabulary = [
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
  document.querySelector("#page-label").textContent = ({ home: "ÜBERSICHT", vocab: "WORTSCHATZ", grammar: "GRAMMATIK" })[page] || "ÜBERSICHT";
  if (page === "vocab") renderVocabulary();
  if (page === "grammar") renderGrammar();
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
      <div class="vocab-meta"><span class="topic-chip">${escapeHTML(word.topic)}</span><span class="topic-chip">Stufe ${word.level}</span><span class="topic-chip source-chip">${word.source === "canvas" ? "Kurs" : word.source === "suggested" ? "Themenvorschlag" : "Ergänzung"}</span></div>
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

function renderGrammar() {
  const query = document.querySelector("#grammar-search").value.trim().toLocaleLowerCase("de");
  const courseTopics = new Set(state.grammarNotes.map((note) => note.topicId));
  const visibleTopics = new Set(courseTopics);
  const prerequisites = {
    "regelmaessige-verben": ["anrede", "presente"], kontraktionen: ["articulos"],
    presente: ["anrede"], perfecto: ["anrede", "presente"], pasados: ["anrede", "presente", "perfecto"], subjuntivo: ["anrede", "presente"],
    "subjuntivo-tiempo": ["anrede", "presente", "subjuntivo"], konditional: ["anrede", "presente", "subjuntivo"],
    relativzeiten: ["anrede", "presente", "pasados", "subjuntivo"], periphrasen: ["anrede", "presente"]
  };
  for (const id of courseTopics) for (const related of prerequisites[id] || []) visibleTopics.add(related);
  const topics = grammarTopics.filter((topic) => {
    const matchesFilter = grammarFilter === "all" || topic.category === grammarFilter;
    const notes = state.grammarNotes.filter((note) => note.topicId === topic.id);
    const content = `${topic.title} ${topic.subtitle} ${topic.rule} ${topic.examples.flat().join(" ")} ${topic.tip} ${notes.map((note) => note.text).join(" ")}`.toLocaleLowerCase("de");
    return visibleTopics.has(topic.id) && matchesFilter && content.includes(query);
  });
  document.querySelector("#grammar-grid").innerHTML = topics.map((topic) => `
    <details class="grammar-card">
      <summary class="grammar-card-head">
        <span class="grammar-number">${topic.number}</span>
        <span class="grammar-card-title"><h3>${escapeHTML(topic.title)}</h3><p>${courseTopics.has(topic.id) ? "Aus deinen Unterlagen" : "Ergänzung: passende Grundlage"} · ${escapeHTML(topic.subtitle)}</p></span>
        <span class="grammar-chevron">⌄</span>
      </summary>
      <div class="grammar-card-body">
        <div class="grammar-rule">${topic.rule}</div>
        <div class="grammar-examples">${topic.examples.map(([example, translation]) => `<div class="grammar-example"><strong>${example}</strong><span>${escapeHTML(translation)}</span></div>`).join("")}</div>
        <div class="grammar-tip">${escapeHTML(topic.tip)}</div>
        ${renderGrammarNotes(topic.id)}
      </div>
    </details>`).join("");
  document.querySelector("#grammar-empty").classList.toggle("hidden", topics.length > 0);
}

function renderGrammarNotes(topicId) {
  const notes = state.grammarNotes.filter((note) => note.topicId === topicId);
  if (!notes.length) return "";
  const lines = notes.flatMap((note) => note.text.split(/\r?\n/)).map((line) => line.trim()).filter(Boolean);
  const sources = [...new Set(notes.map((note) => note.fileName).filter(Boolean))];
  return `<section class="imported-note">
    <h4>Deine Unterrichtsnotizen</h4>
    ${lines.map((line) => `<p>${escapeHTML(line)}</p>`).join("")}
    ${sources.length ? `<details class="note-sources"><summary>Quellen</summary><p>${sources.map(escapeHTML).join(", ")}</p></details>` : ""}
  </section>`;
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
  ["gustos", /\b(gustar|encantar|interesar|gustos y sentimientos|vorlieben und gefuhle|me gusta|dar miedo)\b/i],
  ["articulos", /\b(articulos definidos|articulos indefinidos|articulos|artikel|genus|geschlecht)\b/i],
  ["kontraktionen", /\b(contracciones|kontraktionen|kontraktion)\b/i],
  ["fragen", /\b(formas de preguntas|palabras interrogativas|frageworter|frageworte|preguntas|fragewort)\b/i],
  ["regelmaessige-verben", /\b(verbos regulares|regelmassige verben|regelmassigen verben)\b/i],
  ["anrede", /\b(pronombres de tratamiento|anredeformen|anrede|usted y ustedes|ustedes y usted|voseo|ustedeo|tuteo)\b/i],
  ["relativzeiten", /\b(consecutio temporum|zeitfolge|concordancia de tiempos)\b/i],
  ["subjuntivo-tiempo", /\b(cuando|en cuanto|hasta que)\b.*\b(subjuntivo|futuro|zukunft)\b|\b(subjuntivo)\b.*\b(cuando|en cuanto|hasta que)\b/i],
  ["subjuntivo", /\b(subjuntivo|conjuntivo)\b/i],
  ["perfecto", /\b(perfecto compuesto|preterito perfecto|perfekt)\b/i],
  ["pasados", /\b(indefinido|imperfecto|preterito|vergange(nheit|nheitsformen)|zeitformen|zeiten|tiempos verbales)\b/i],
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
    const heading = /^#{1,6}\s/.test(line);
    const plainHeading = match && normalizedText(clean).replace(/[:.]\s*$/, "") === normalizedText(clean).match(match[1])?.[0];
    if (match && (heading || !grammarId || plainHeading)) {
      flushGrammar();
      grammarId = match[0];
      grammarLines.push(clean);
      continue;
    }
    if (heading) {
      flushGrammar();
      topic = clean;
      grammarId = null;
      unassigned.push(clean);
      continue;
    }
    const pair = clean.match(/^(.{1,100}?)\s+(?:=|→|–|—|-)\s+(.{1,160})$/);
    if (pair && !grammarId) {
      words.push({ spanish: pair[1], german: pair[2], topic });
    } else if (grammarId) {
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
  document.querySelector("#import-results").innerHTML = state.importReports.map((report) => `
    <details class="import-report">
      <summary><b>${escapeHTML(report.fileName)}</b> · ${report.words} neue Kurswörter · ${report.notes} neue Grammatiknotizen · ${report.suggestions} Ergänzungen · ${report.unassigned.length} nicht zugeordnet</summary>
      ${report.unassigned.length ? `<p>Bitte prüfen: Diese Inhalte wurden nicht automatisch zugeordnet.</p><ul>${report.unassigned.map((line) => `<li>${escapeHTML(line)}</li>`).join("")}</ul>` : "<p>Alle erkannten Inhalte wurden einsortiert.</p>"}
    </details>`).join("");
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
    const previousState = state;
    state = {
      ...state,
      words: [...suggestions, ...unique, ...state.words.map((word) => upgrades.get(vocabularyKey(word.spanish)) || word)],
      grammarNotes: [...state.grammarNotes, ...newNotes],
      importReports: [{ fileName: file.name, words: unique.length, notes: newNotes.length, suggestions: suggestions.length, unassigned: parsed.unassigned }, ...state.importReports]
    };
    if (!saveState()) {
      state = previousState;
      return;
    }
    renderVocabulary();
    renderGrammar();
    renderImportReports();
    showToast(`${file.name}: ${unique.length} Wörter, ${newNotes.length} Grammatiknotizen, ${parsed.unassigned.length} ungeklärt.`);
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

renderStats();
renderVocabulary();
renderGrammar();
renderImportReports();
if (needsVocabularyReset) saveState();
