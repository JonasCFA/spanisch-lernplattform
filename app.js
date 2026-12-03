"use strict";

const STORAGE_KEY = "claro-spanish-v1";
const DAY = 24 * 60 * 60 * 1000;

const seedWords = [
  { spanish: "plantear", german: "aufwerfen; vorschlagen", topic: "Diskussion", example: "Quisiera plantear una cuestión importante.", exampleDe: "Ich möchte eine wichtige Frage aufwerfen." },
  { spanish: "llevar a cabo", german: "durchführen; umsetzen", topic: "Handeln", example: "El equipo llevó a cabo el proyecto con éxito.", exampleDe: "Das Team setzte das Projekt erfolgreich um." },
  { spanish: "darse cuenta de", german: "bemerken; sich bewusst werden", topic: "Reflexion", example: "Me di cuenta de que tenía razón.", exampleDe: "Mir wurde klar, dass er recht hatte." },
  { spanish: "aprovechar", german: "nutzen; ausnutzen", topic: "Handeln", example: "Hay que aprovechar esta oportunidad.", exampleDe: "Man muss diese Gelegenheit nutzen." },
  { spanish: "a pesar de", german: "trotz", topic: "Verknüpfung", example: "A pesar de las dificultades, seguimos adelante.", exampleDe: "Trotz der Schwierigkeiten machen wir weiter." },
  { spanish: "sin embargo", german: "jedoch; dennoch", topic: "Verknüpfung", example: "Es una solución sencilla; sin embargo, no es barata.", exampleDe: "Es ist eine einfache Lösung, jedoch keine günstige." },
  { spanish: "fomentar", german: "fördern", topic: "Gesellschaft", example: "La iniciativa fomenta el diálogo entre generaciones.", exampleDe: "Die Initiative fördert den Dialog zwischen Generationen." },
  { spanish: "afrontar", german: "bewältigen; sich stellen", topic: "Handeln", example: "Tenemos que afrontar este reto juntos.", exampleDe: "Wir müssen diese Herausforderung gemeinsam angehen." },
  { spanish: "tener en cuenta", german: "berücksichtigen", topic: "Diskussion", example: "Debemos tener en cuenta las consecuencias.", exampleDe: "Wir müssen die Folgen berücksichtigen." },
  { spanish: "por lo tanto", german: "deshalb; folglich", topic: "Verknüpfung", example: "No hay plazas; por lo tanto, tendremos que esperar.", exampleDe: "Es gibt keine Plätze; deshalb müssen wir warten." },
  { spanish: "lograr", german: "erreichen; schaffen", topic: "Handeln", example: "Logró expresar sus ideas con claridad.", exampleDe: "Sie schaffte es, ihre Gedanken klar auszudrücken." },
  { spanish: "destacar", german: "hervorheben; auffallen", topic: "Diskussion", example: "Me gustaría destacar dos aspectos.", exampleDe: "Ich möchte zwei Aspekte hervorheben." },
  { spanish: "imprescindible", german: "unverzichtbar", topic: "Argumentieren", example: "Es imprescindible invertir en educación.", exampleDe: "Es ist unerlässlich, in Bildung zu investieren." },
  { spanish: "en cambio", german: "hingegen; dagegen", topic: "Verknüpfung", example: "Mi hermana prefiere el campo; yo, en cambio, la ciudad.", exampleDe: "Meine Schwester bevorzugt das Land; ich dagegen die Stadt." },
  { spanish: "el bienestar", german: "das Wohlbefinden", topic: "Gesellschaft", example: "El bienestar depende de muchos factores.", exampleDe: "Das Wohlbefinden hängt von vielen Faktoren ab." },
  { spanish: "sostenible", german: "nachhaltig", topic: "Gesellschaft", example: "Buscamos una alternativa más sostenible.", exampleDe: "Wir suchen nach einer nachhaltigeren Alternative." },
  { spanish: "matizar", german: "nuancieren; differenzieren", topic: "Argumentieren", example: "Conviene matizar esta afirmación.", exampleDe: "Diese Aussage sollte man differenzieren." },
  { spanish: "el planteamiento", german: "der Ansatz; die Herangehensweise", topic: "Argumentieren", example: "El planteamiento del problema es fundamental.", exampleDe: "Der Ansatz zur Problemstellung ist entscheidend." },
  { spanish: "conllevar", german: "mit sich bringen", topic: "Argumentieren", example: "La decisión conlleva ciertos riesgos.", exampleDe: "Die Entscheidung bringt gewisse Risiken mit sich." },
  { spanish: "el entorno", german: "das Umfeld; die Umgebung", topic: "Gesellschaft", example: "El entorno influye en nuestro aprendizaje.", exampleDe: "Das Umfeld beeinflusst unser Lernen." }
];

const grammarTopics = [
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
    lapses: 0
  };
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (stored && Array.isArray(stored.words)) return { words: stored.words, reviewedToday: stored.reviewedToday || 0, reviewDate: stored.reviewDate || "", grammarNotes: stored.grammarNotes || [], importReports: stored.importReports || [] };
  } catch (error) {
    console.error("Could not read the saved Claro learning state.", error);
  }
  return { words: seedWords.map((word) => makeWord(word)), reviewedToday: 0, reviewDate: "", grammarNotes: [], importReports: [] };
}

let state = loadState();
let activeFilter = "all";
let reviewQueue = [];
let reviewIndex = 0;
let reviewReverse = false;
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
  const known = state.words.filter((word) => word.reps >= 3 && word.interval >= 7).length;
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
  return true;
}

function renderVocabulary() {
  renderStats();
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
      <div class="vocab-meta"><span class="topic-chip">${escapeHTML(word.topic)}</span><span class="topic-chip source-chip">${word.source === "canvas" ? "Kurs" : word.source === "suggested" ? "Themenvorschlag" : "Ergänzung"}</span></div>
    </article>`).join("");
  document.querySelector("#vocab-empty").classList.toggle("hidden", words.length > 0);
  list.classList.toggle("hidden", words.length === 0);
}

function renderGrammar() {
  const query = document.querySelector("#grammar-search").value.trim().toLocaleLowerCase("de");
  const topics = grammarTopics.filter((topic) => {
    const matchesFilter = grammarFilter === "all" || topic.category === grammarFilter;
    const notes = state.grammarNotes.filter((note) => note.topicId === topic.id);
    const content = `${topic.title} ${topic.subtitle} ${topic.rule} ${topic.examples.flat().join(" ")} ${topic.tip} ${notes.map((note) => note.text).join(" ")}`.toLocaleLowerCase("de");
    return matchesFilter && content.includes(query);
  });
  document.querySelector("#grammar-grid").innerHTML = topics.map((topic) => `
    <details class="grammar-card">
      <summary class="grammar-card-head">
        <span class="grammar-number">${topic.number}</span>
        <span class="grammar-card-title"><h3>${escapeHTML(topic.title)}</h3><p>${escapeHTML(topic.subtitle)}</p></span>
        <span class="grammar-chevron">⌄</span>
      </summary>
      <div class="grammar-card-body">
        <div class="grammar-rule">${topic.rule}</div>
        <div class="grammar-examples">${topic.examples.map(([example, translation]) => `<div class="grammar-example"><strong>${example}</strong><span>${escapeHTML(translation)}</span></div>`).join("")}</div>
        <div class="grammar-tip">${escapeHTML(topic.tip)}</div>
        ${state.grammarNotes.filter((note) => note.topicId === topic.id).map((note) => `<div class="imported-note"><b>Aus ${escapeHTML(note.fileName)}</b><p>${escapeHTML(note.text)}</p></div>`).join("")}
      </div>
    </details>`).join("");
  document.querySelector("#grammar-empty").classList.toggle("hidden", topics.length > 0);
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
  document.querySelector("#review-topic").textContent = word.topic;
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
  const now = Date.now();
  const intervals = { again: 0, hard: word.interval ? Math.max(1, Math.round(word.interval * 1.2)) : 1, good: word.interval ? Math.max(1, Math.round(word.interval * 2.2)) : 1, easy: word.interval ? Math.max(2, Math.round(word.interval * 3)) : 3 };
  if (rating === "again") {
    word.lapses = (word.lapses || 0) + 1;
    word.dueAt = now + 10 * 60 * 1000;
    word.interval = 0;
  } else {
    word.reps = (word.reps || 0) + 1;
    word.interval = intervals[rating];
    word.dueAt = now + word.interval * DAY;
  }
  state.reviewedToday += 1;
  state.reviewDate = new Date().toISOString().slice(0, 10);
  saveState();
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
  const existing = new Set(state.words.map((word) => word.spanish.toLocaleLowerCase("es")));
  importedWords.forEach((word) => existing.add(word.spanish.toLocaleLowerCase("es")));
  const suggestions = [];
  for (const group of contextualVocabulary) {
    if (!group.pattern.test(searchText)) continue;
    for (const candidate of group.words) {
      const key = candidate.spanish.toLocaleLowerCase("es");
      if (existing.has(key)) continue;
      existing.add(key);
      suggestions.push(makeWord(candidate, "suggested"));
      if (suggestions.length >= 6) return suggestions;
    }
  }
  return suggestions;
}

const grammarMatchers = [
  ["pasados", /\b(indefinido|imperfecto|preterito|vergange(nheit|nheitsformen))\b/i],
  ["subjuntivo-tiempo", /\b(cuando|en cuanto|hasta que)\b.*\b(subjuntivo|futuro|zukunft)\b|\b(subjuntivo)\b.*\b(cuando|en cuanto|hasta que)\b/i],
  ["subjuntivo", /\b(subjuntivo|conjuntivo)\b/i],
  ["konditional", /\b(condicional|konditional|konditionalsatz|bedingungssatz|oraciones condicionales)\b/i],
  ["relative", /\b(relativsatz|relativsatze|relativos|relativpronomen)\b/i],
  ["pronomen", /\b(objektpronomen|pronombres de objeto|pronombres objeto)\b/i],
  ["konnektoren", /\b(konnektoren|konnektor|conectores|verknupfung|satzverbindungen)\b/i],
  ["passiv", /\b(passiv|pasiva|voz pasiva|se impersonal)\b/i],
  ["relativzeiten", /\b(consecutio temporum|zeitfolge|concordancia de tiempos)\b/i],
  ["periphrasen", /\b(perifrasis|periphrasen|verbperiphrase)\b/i]
];

function normalizedText(text) {
  return text.toLocaleLowerCase("de").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function parseNotes(text) {
  const words = [];
  const notes = [];
  const unassigned = [];
  let topic = "Mein Kurs";
  let grammarId = null;
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const clean = line.replace(/^#{1,6}\s*/, "").replace(/^[-*]\s+/, "").trim();
    const match = grammarMatchers.find(([, pattern]) => pattern.test(normalizedText(clean)));
    if (match) {
      grammarId = match[0];
      notes.push({ topicId: grammarId, text: clean });
      continue;
    }
    if (/^#{1,6}\s/.test(line)) {
      topic = clean;
      grammarId = null;
      unassigned.push(clean);
      continue;
    }
    const pair = clean.match(/^(.{1,100}?)\s+(?:=|→|–|—|-)\s+(.{1,160})$/);
    if (pair && !grammarId) {
      words.push({ spanish: pair[1], german: pair[2], topic });
    } else if (grammarId) {
      notes.push({ topicId: grammarId, text: clean });
    } else {
      unassigned.push(clean);
    }
  }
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
    const normalized = parsed.words.map((word) => makeWord(word, "canvas"));
    const existing = new Set(state.words.map((word) => word.spanish.toLocaleLowerCase("es")));
    const unique = normalized.filter((word) => {
      const key = word.spanish.toLocaleLowerCase("es");
      if (existing.has(key)) return false;
      existing.add(key);
      return true;
    });
    const knownNotes = new Set(state.grammarNotes.map((note) => `${note.topicId}\n${note.text}`));
    const newNotes = parsed.notes.filter((note) => {
      const key = `${note.topicId}\n${note.text}`;
      if (knownNotes.has(key)) return false;
      knownNotes.add(key);
      return true;
    }).map((note) => ({ ...note, fileName: file.name }));
    const suggestions = findContextualSuggestions(normalized);
    const previousState = state;
    state = {
      ...state,
      words: [...suggestions, ...unique, ...state.words],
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
document.querySelector("#review-mode").addEventListener("click", () => {
  reviewReverse = !reviewReverse;
  document.querySelector("#review-mode").innerHTML = `${reviewReverse ? "Spanisch → Deutsch" : "Deutsch → Spanisch"} <span>↻</span>`;
  renderReviewCard();
});
document.querySelector("#import-file").addEventListener("change", async (event) => {
  const files = Array.from(event.target.files);
  event.target.value = "";
  for (const file of files) await importWords(file);
});

renderStats();
renderVocabulary();
renderGrammar();
renderImportReports();
