"use strict";

const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const vm = require("node:vm");
const { test } = require("node:test");

function app(initialState) {
  const elements = new Map();
  const storage = new Map();
  if (initialState) storage.set("claro-spanish-v1", JSON.stringify(initialState));
  const document = {
    querySelector(selector) {
      if (!elements.has(selector)) {
        const classes = new Set(selector === "#review-panel" ? ["hidden"] : []);
        elements.set(selector, {
          value: "", textContent: "", innerHTML: "", setAttribute() {},
          classList: {
            add: (...names) => names.forEach((name) => classes.add(name)),
            remove: (...names) => names.forEach((name) => classes.delete(name)),
            contains: (name) => classes.has(name),
            toggle: (name, force) => force ? classes.add(name) : classes.delete(name)
          }
        });
      }
      return elements.get(selector);
    }
  };
  const localStorage = { getItem: (key) => storage.get(key) || null, setItem: (key, value) => storage.set(key, value) };
  let now = 1_800_000_000_000;
  class Clock extends Date {
    constructor(...args) { super(...(args.length ? args : [now])); }
    static now() { return now; }
  }
  const context = vm.createContext({ document, localStorage, console, setTimeout: () => 1, clearTimeout() {}, Intl, Date: Clock });
  const source = readFileSync(`${__dirname}/app.js`, "utf8");
  vm.runInContext(source.slice(0, source.indexOf('document.querySelectorAll("[data-page]").forEach')), context);
  return {
    context,
    document,
    execute: (code) => vm.runInContext(code, context),
    setTime: (value) => { now = value; }
  };
}

test("starts empty and resets old words once while preserving grammar", () => {
  const fresh = app();
  assert.equal(fresh.execute("state.words.length"), 0);
  fresh.execute("renderGrammar()");
  assert.match(fresh.document.querySelector("#grammar-grid").innerHTML, /Vergangenheit/);
  assert.match(fresh.document.querySelector("#grammar-grid").innerHTML, /Zukunft/);

  const legacy = app({ grammarNotes: [{ topicId: "subjuntivo", text: "Nota", fileName: "kurs.md" }], words: [
    { spanish: "nuevo", source: "curated", reps: 0, interval: 0 },
    { spanish: "practicado", source: "curated", reps: 3, interval: 8, dueAt: 123 },
    { spanish: "curso", source: "canvas", reps: 1, interval: 3, dueAt: 456 }
  ] });
  assert.equal(legacy.execute("state.words.length"), 0);
  assert.equal(legacy.execute("state.grammarNotes.length"), 1);
  const reloaded = app({ learningVersion: 3, words: [{ spanish: "curso", source: "canvas", reps: 1, interval: 3, dueAt: 456, level: 2 }] });
  assert.equal(reloaded.execute("state.words.length"), 1);
  assert.equal(reloaded.execute("state.words[0].level"), 2);
  assert.equal(reloaded.execute("state.words[0].dueAt"), 456);
});

test("keeps import reports in a closed history and highlights unassigned content", async () => {
  const a = app();
  a.execute("renderImportReports()");
  assert.equal(a.document.querySelector("#import-history").classList.contains("hidden"), true);
  await a.context.importWords({ name: "erste.txt", text: async () => "hola = hallo\nNicht erkannt" });
  await a.context.importWords({ name: "zweite.txt", text: async () => "gracias = danke" });
  assert.equal(a.document.querySelector("#import-history").classList.contains("hidden"), false);
  assert.equal(a.document.querySelector("#import-history-summary").textContent, "Importberichte (2) · 1 nicht zugeordnet");
  assert.match(a.document.querySelector("#import-results").innerHTML, /erste\.txt/);
  assert.match(a.document.querySelector("#import-results").innerHTML, /zweite\.txt/);
  assert.match(a.document.querySelector("#import-results").innerHTML, /Nicht erkannt/);
  const page = readFileSync(`${__dirname}/index.html`, "utf8");
  assert.match(page, /<details class="import-history hidden" id="import-history">/);
});

test("switches direction before and during review and remembers the selection", async () => {
  const a = app();
  await a.context.importWords({ name: "kurs.csv", text: async () => "spanish,german\nhola,hallo" });
  a.execute("toggleReviewDirection(); startReview()");
  assert.equal(a.document.querySelector("#review-prompt").textContent, "hola");
  assert.equal(a.document.querySelector("#review-direction").textContent, "Wie heißt das auf Deutsch?");
  assert.equal(a.execute("JSON.parse(localStorage.getItem(STORAGE_KEY)).reviewReverse"), true);
  a.execute("toggleReviewDirection()");
  assert.equal(a.document.querySelector("#review-prompt").textContent, "hallo");
  assert.equal(a.document.querySelector("#review-direction").textContent, "Wie heißt das auf Spanisch?");
});

test("imports tomato, adds vegetables and deduplicates a later course word", async () => {
  const a = app();
  await a.context.importWords({ name: "kurs.md", text: async () => "tomate - Tomate" });
  assert.equal(a.execute("state.words.find(w => w.spanish === 'tomate').topic"), "Gemüse");
  assert.equal(a.execute("state.words.filter(w => w.source === 'suggested').length"), 6);
  assert.equal(a.execute("state.words.some(w => w.spanish === 'la zanahoria')"), true);
  await a.context.importWords({ name: "weiter.md", text: async () => "zanahoria - Möhre" });
  assert.equal(a.execute("state.words.filter(w => vocabularyKey(w.spanish) === 'zanahoria').length"), 1);
  assert.equal(a.execute("state.words.find(w => vocabularyKey(w.spanish) === 'zanahoria').source"), "canvas");
  assert.equal(a.execute("state.words.find(w => vocabularyKey(w.spanish) === 'zanahoria').german"), "Möhre");
});

test("reviews follow 1, 3, 7, 14 days; failure resets and is due after ten minutes", async () => {
  const a = app();
  await a.context.importWords({ name: "kurs.csv", text: async () => "spanish,german\nhola,hallo" });
  const base = 1_800_000_000_000;
  let now = base;
  for (const [level, days] of [[1, 1], [2, 3], [3, 7], [4, 14]]) {
    a.execute("reviewQueue = [state.words.find(w => w.spanish === 'hola')]; reviewIndex = 0; rateCard('good')");
    assert.equal(a.execute("state.words[0].level"), level);
    assert.equal(a.execute("state.words[0].dueAt"), now + days * 86_400_000);
    now += days * 86_400_000;
    a.setTime(now);
  }
  a.execute("renderStats()");
  assert.equal(a.document.querySelector("#stat-known").textContent, 1);
  a.execute("reviewQueue = [state.words[0]]; reviewIndex = 0; rateCard('again')");
  assert.equal(a.execute("state.words[0].level"), 0);
  assert.equal(a.execute("state.words[0].dueAt"), now + 600_000);
  a.setTime(now + 600_000);
  a.execute("reviewQueue = [state.words[0]]; reviewIndex = 0; rateCard('easy')");
  assert.equal(a.execute("state.words[0].level"), 2);
  assert.equal(a.execute("state.words[0].interval"), 3);
});

test("shows imported grammar in the full topic overview", async () => {
  const a = app();
  await a.context.importWords({ name: "zeiten.md", text: async () => "# Indefinido\nAyer fui al mercado.\n# Andere Notizen\nungeklärt" });
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(html, /Indefinido/);
  assert.match(html, /Presente/);
  assert.match(html, /Pretérito perfecto/);
  assert.match(html, /ustedes/);
  assert.match(html, /3\. Person Plural/);
  assert.match(html, /Übersicht/);
  assert.match(html, /Relativsätze/);
  assert.match(a.document.querySelector("#import-results").innerHTML, /ungeklärt/);
  await a.context.importWords({ name: "zeiten.md", text: async () => "# Indefinido\nAyer fui al mercado." });
  assert.equal(a.execute("state.importReports[0].notes"), 0);
});

test("imports vocabulary and basic grammar into the appropriate blocks", async () => {
  const a = app();
  await a.context.importWords({ name: "vokabeln.csv", text: async () => "spanish,german\nlevantarse,aufstehen\nel destino de vacaciones,das Urlaubsziel" });
  await a.context.importWords({ name: "grammatik.md", text: async () => "# Artículos definidos e indefinidos\nEl libro; la casa.\n# Contracciones\nVoy al parque.\n# Formas de preguntas\n¿A qué hora?\n# Verbos regulares\nUstedes hablan." });
  assert.equal(a.execute("state.words.some(w => w.spanish === 'levantarse')"), true);
  assert.equal(a.execute("state.words.some(w => w.spanish === 'el destino de vacaciones')"), true);
  for (const id of ["articulos", "kontraktionen", "fragen", "regelmaessige-verben"]) {
    assert.equal(a.execute(`state.grammarNotes.some(n => n.topicId === '${id}')`), true, id);
  }
  assert.equal(a.execute("state.importReports[0].unassigned.length"), 0);
});

test("groups existing line-by-line notes without repeating the source or changing stored data", () => {
  const a = app({
    learningVersion: 3, words: [{ spanish: "hola", german: "hallo", level: 2 }],
    grammarNotes: [
      { topicId: "articulos", text: "Artículos definidos", fileName: "vokabel homepage.txt" },
      { topicId: "articulos", text: "El / los → masculino", fileName: "vokabel homepage.txt" },
      { topicId: "articulos", text: "La / las → femenino", fileName: "vokabel homepage.txt" },
      { topicId: "fragen", text: "¿Dónde?", fileName: "andere.txt" }
    ]
  });
  a.execute("renderGrammar()");
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  const articleCard = html.split('<details class="grammar-card">').find((card) => card.includes("Artikel &amp; grammatisches Geschlecht"));
  assert.ok(articleCard);
  assert.equal((articleCard.match(/class="course-integration"/g) || []).length, 1);
  assert.match(articleCard, /Formen und Bedeutung/);
  assert.equal((articleCard.match(/vokabel homepage\.txt/g) || []).length, 1);
  assert.match(articleCard, /El \/ los → masculino/);
  assert.match(articleCard, /La \/ las → femenino/);
  assert.doesNotMatch(articleCard, /¿Dónde\?/);
  assert.equal(a.execute("state.grammarNotes.length"), 4);
  assert.equal(a.execute("state.words[0].level"), 2);
});

test("imports grammar as blocks, keeps section context, and avoids duplicates from legacy notes", async () => {
  const a = app({
    learningVersion: 3, words: [],
    grammarNotes: [
      { topicId: "articulos", text: "Artículos definidos", fileName: "alt.txt" },
      { topicId: "articulos", text: "El / los → masculino", fileName: "alt.txt" }
    ]
  });
  const content = "# Artículos definidos\nEl / los → masculino\nLa / las → femenino\nDer Artikel steht vor dem Nomen.\n# Contracciones\na + el = al\nDer Artikel bleibt hier im Kontraktionsblock.\n# Vokabeln\npedir = bestellen";
  await a.context.importWords({ name: "neu.txt", text: async () => content });
  assert.equal(a.execute("state.words.some(w => w.spanish === 'pedir')"), true);
  assert.equal(a.execute("state.grammarNotes.filter(n => n.topicId === 'articulos').length"), 3);
  assert.equal(a.execute("state.grammarNotes.at(-2).text"), "La / las → femenino\nDer Artikel steht vor dem Nomen.");
  assert.match(a.execute("state.grammarNotes.at(-1).text"), /Der Artikel bleibt hier im Kontraktionsblock/);
  const count = a.execute("state.grammarNotes.length");
  await a.context.importWords({ name: "neu.txt", text: async () => content });
  assert.equal(a.execute("state.grammarNotes.length"), count);
  assert.equal(a.execute("state.importReports[0].notes"), 0);
});

test("places preferences and feelings in their own grammar block", async () => {
  const a = app();
  await a.context.importWords({ name: "lektionen.txt", text: async () => "# Gustar y sentimientos\nMe gustan los días soleados.\nMe da miedo volar.\n# Presente\nEmpezar: empiezo, empieza, empiezan." });
  assert.equal(a.execute("state.grammarNotes.find(n => n.topicId === 'gustos').text"), "Gustar y sentimientos\nMe gustan los días soleados.\nMe da miedo volar.");
  assert.equal(a.execute("state.grammarNotes.some(n => n.topicId === 'presente')"), true);
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(html, /Vorlieben &amp; Gefühle/);
  assert.match(html, /A ustedes les/);
});

test("presents connectors as function-based learning tables with concise examples", () => {
  const a = app();
  a.execute("renderGrammar()");
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  for (const phrase of [
    "Reihenfolge &amp; Zeit", "Ursache · Warum?", "Folge &amp; Ergebnis", "Gegensatz",
    "Einräumung · Trotz allem", "Zweck · Wozu?", "Bedingung", "Spanisch und Bedeutung",
    "debido a / a causa de", "de ahí que + Subjuntivo", "para que + Subjuntivo",
    "Llegué tarde porque había tráfico.", "Aunque llovía, salimos."
  ]) assert.ok(html.includes(phrase), phrase);
  assert.equal((html.match(/class="connector-section"/g) || []).length, 10);
  a.document.querySelector("#grammar-search").value = "de ahí que";
  a.execute("renderGrammar()");
  const search = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(search, /<details class="grammar-theme-panel" open>/);
  assert.match(search, /<details class="connector-section" open>\s*<summary>Folge/);
});

test("integrates explicit imported connectors by category without discarding other notes", async () => {
  const a = app({ learningVersion: 3, words: [], grammarNotes: [
    { topicId: "konnektoren", fileName: "alt.txt", text: "Reihenfolge und Zeit" },
    { topicId: "konnektoren", fileName: "alt.txt", text: "posteriormente = später" },
    { topicId: "konnektoren", fileName: "alt.txt", text: "Weitere persönliche Erklärung bleibt erhalten." }
  ] });
  await a.context.importWords({ name: "kurs.txt", text: async () => "# Conectores\n## Ursache: Causa\nporque = weil\npuesto que = da\nmerced a = dank\n## Folge und Ergebnis\npor eso = deshalb\nasí pues = folglich\n## Gegensatz\nsin embargo = jedoch\n" });
  const sections = a.execute("getConnectorSections().sections");
  const section = (id) => sections.find((item) => item.id === id);
  assert.ok(section("zeit").rows.some((row) => row[0] === "posteriormente"));
  assert.ok(section("ursache").rows.some((row) => row[0] === "merced a"));
  assert.ok(section("folge").rows.some((row) => row[0] === "así pues"));
  assert.equal(section("ursache").rows.filter((row) => row[0] === "porque").length, 1);
  assert.equal(section("gegensatz").rows.filter((row) => row[0] === "sin embargo").length, 0);
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(html, /Originalimport ansehen \(nicht vollständig ausgewertet\)/);
  assert.match(html, /Weitere persönliche Erklärung bleibt erhalten/);
  assert.equal(a.execute("state.grammarNotes.some(note => note.text.includes('Weitere persönliche Erklärung'))"), true);
  a.document.querySelector("#grammar-search").value = "merced a";
  a.execute("renderGrammar()");
  assert.match(a.document.querySelector("#grammar-grid").innerHTML, /<details class="connector-section" open>\s*<summary>Ursache/);
});

test("adds individually translated connector vocabulary without duplicating existing study cards", async () => {
  const a = app({ learningVersion: 3, grammarVocabularyVersion: 1, words: [
    { id: "my-card", spanish: "encima", german: "obendrauf", topic: "Mein Kurs", source: "canvas", level: 3, interval: 7, reps: 4, dueAt: 123 }
  ], grammarNotes: [] });
  await a.context.importWords({ name: "conectores.txt", text: async () => "# Conectores\n## Causa\nmerced a = dank\n## Unbekannte Kategorie\nsupongamos = nehmen wir an\n" });
  const words = a.execute("state.words");
  assert.equal(words.filter((word) => word.spanish === "encima").length, 1);
  assert.equal(words.find((word) => word.spanish === "encima").dueAt, 123);
  assert.equal(words.find((word) => word.spanish === "encima").german, "obendrauf");
  assert.equal(words.find((word) => word.spanish === "merced a").german, "dank");
  assert.equal(words.find((word) => word.spanish === "aparte").german, "außerdem; abgesehen davon");
  assert.equal(words.some((word) => word.spanish === "supongamos"), false);
  const count = words.length;
  await a.context.importWords({ name: "conectores.txt", text: async () => "# Conectores\n## Causa\nmerced a = dank\n" });
  assert.equal(a.execute("state.words.length"), count);
});

test("migrates existing connector notes once, preserving progress and saving it", () => {
  const a = app({ learningVersion: 3, words: [
    { id: "known", spanish: "aunque", german: "obwohl", source: "canvas", level: 4, reps: 8, interval: 14, dueAt: 999 }
  ], grammarNotes: [{ topicId: "konnektoren", fileName: "alt.txt", text: "Causa\nmerced a = dank" }] });
  a.execute("migrateGrammarVocabulary()");
  const saved = JSON.parse(a.execute("localStorage.getItem(STORAGE_KEY)"));
  assert.equal(saved.grammarVocabularyVersion, 1);
  assert.equal(saved.words.find((word) => word.spanish === "aunque").dueAt, 999);
  assert.equal(saved.words.find((word) => word.spanish === "aunque").reps, 8);
  const encima = saved.words.find((word) => word.spanish === "encima");
  assert.match(encima.german, /obendrein/);
  assert.match(encima.example, /encima/);
  assert.equal(encima.level, 0);
  assert.equal(saved.words.find((word) => word.spanish === "merced a").german, "dank");
  const count = saved.words.length;
  a.execute("migrateGrammarVocabulary()");
  assert.equal(a.execute("state.words.length"), count);
  const reloaded = app(saved);
  reloaded.execute("migrateGrammarVocabulary()");
  assert.equal(reloaded.execute("state.words.length"), count);
});

test("provides each lesson connector as an individually learnable card", () => {
  const a = app();
  a.execute('state.grammarNotes = [{ topicId: "konnektoren", text: "Conectores" }]; migrateGrammarVocabulary()');
  const words = a.execute("state.words");
  for (const term of [
    "primero", "en primer lugar", "para empezar", "después", "después de", "luego", "más tarde",
    "a continuación", "antes", "antes de", "previamente", "finalmente", "por último", "al final",
    "mientras", "mientras tanto", "además", "también", "aparte", "encima", "incluso", "por otra parte",
    "asimismo", "porque", "ya que", "puesto que", "como", "debido a", "gracias a", "por eso",
    "por lo tanto", "así que", "en consecuencia", "de ahí que", "por consiguiente", "pero",
    "sin embargo", "no obstante", "en cambio", "por el contrario", "aunque", "a pesar de",
    "a pesar de que", "aun así", "pese a", "para", "con el fin de", "a fin de",
    "por ejemplo", "es decir", "o sea", "en otras palabras", "esto es", "de hecho",
    "en realidad", "sobre todo", "especialmente", "en efecto", "claro que", "si",
    "siempre que", "a menos que"
  ]) assert.equal(words.filter((word) => word.spanish === term).length, 1, term);
});

test("imports explicitly labelled vocabulary within grammar without turning verb forms into words", async () => {
  const a = app();
  await a.context.importWords({ name: "lektion.txt", text: async () => "# Presente\n## Vokabeln\nel retraso = die Verspätung\nalcanzar = erreichen; schaffen\n## Formen\nyo = ich\ncantar → cantando\n" });
  assert.equal(a.execute('state.words.find(word => word.spanish === "alcanzar").german'), "erreichen; schaffen");
  assert.equal(a.execute('state.words.find(word => word.spanish === "el retraso").german'), "die Verspätung");
  assert.equal(a.execute('state.words.some(word => word.spanish === "yo" || word.spanish === "cantar")'), false);
  assert.match(a.execute('state.grammarNotes[0].text'), /cantar → cantando/);
});

test("imports Colombian tense lesson into coherent marker and past-tense blocks", async () => {
  const a = app();
  const text = readFileSync(`${__dirname}/../clase3-import.txt`, "utf8");
  await a.context.importWords({ name: "clase3.txt", text: async () => text });
  const notes = a.execute("state.grammarNotes");
  assert.equal(notes.filter((note) => note.topicId === "marcadores-tiempo").length, 1, JSON.stringify(notes.filter((note) => note.topicId === "marcadores-tiempo")));
  assert.equal(notes.filter((note) => note.topicId === "pasados").length, 5);
  assert.match(notes.find((note) => note.topicId === "marcadores-tiempo").text, /Hoy aprendimos español/);
  assert.match(notes.filter((note) => note.topicId === "pasados").map((note) => note.text).join("\n"), /vosotros-form/i);
  assert.ok(a.execute("state.words.some(word => word.spanish === 'marcadores de tiempo')"));
  assert.ok(a.execute("state.words.some(word => word.spanish === 'hace un tiempo')"));
  assert.ok(a.execute("state.words.some(word => word.spanish === 'la regla de oro')"));
  assert.ok(a.execute("state.words.some(word => word.spanish === 'la semana pasada')"));
  assert.equal(a.execute("state.importReports[0].unassigned.length"), 0);
  a.execute("renderGrammar()");
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(html, /Zeitmarker &amp; zeitliche Einordnung/);
  assert.match(html, /Vergangenheit: Indefinido &amp; Imperfecto/);
  assert.match(html, /Reihenfolge zum Nachholen/);
  assert.match(html, /hechos en secuencia|Ereignisse in einer Folge/i);
});

test("imports lesson 4 aspect notes and vocabulary into the past-tense block", async () => {
  const a = app();
  const text = readFileSync(`${__dirname}/../clase4-import.txt`, "utf8");
  await a.context.importWords({ name: "clase4.txt", text: async () => text });
  const notes = a.execute("state.grammarNotes.filter(note => note.topicId === 'pasados')");
  assert.equal(notes.length, 3);
  const lesson = notes.map((note) => note.text).join("\n");
  assert.match(lesson, /Imperfecto von estar \+ Gerundium/);
  assert.match(lesson, /estábamos viendo una película/);
  assert.match(lesson, /impreso; imprimido ist ebenfalls gebräuchlich/);
  assert.match(lesson, /¿Probaste ese café ayer\?/);
  assert.ok(a.execute("state.words.some(word => word.spanish === 'cantar')"));
  assert.ok(a.execute("state.words.some(word => word.spanish === 'volver')"));
  assert.ok(a.execute("state.words.some(word => word.spanish === 'el gerundio')"));
  assert.equal(a.execute("state.importReports[0].unassigned.length"), 0);
});

test("integrates lesson notes into the matching tense forms instead of a separate notes block", async () => {
  const a = app();
  for (const [fileName, path] of [["clase3.txt", "clase3-import.txt"], ["clase4.txt", "clase4-import.txt"]]) {
    const text = readFileSync(`${__dirname}/../${path}`, "utf8");
    await a.context.importWords({ name: fileName, text: async () => text });
  }
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  const formContaining = (text) => {
    const titleIndex = html.indexOf(`<summary><span>${text}`);
    const start = html.lastIndexOf('<details class="tense-form"', titleIndex);
    if (start < 0) return "";
    const tags = /<\/?details\b[^>]*>/g;
    tags.lastIndex = start;
    let depth = 0;
    let tag;
    while ((tag = tags.exec(html))) {
      depth += tag[0].startsWith("</") ? -1 : 1;
      if (depth === 0) return html.slice(start, tags.lastIndex);
    }
    return "";
  };
  assert.ok(formContaining("Pretérito indefinido")?.includes("Hoy aprendimos español"));
  assert.ok(formContaining("Pretérito imperfecto")?.includes("Cuando era niño"));
  assert.ok(formContaining("Pasado continuo")?.includes("estábamos viendo una película"));
  assert.ok(formContaining("Pretérito perfecto compuesto")?.includes("ver → visto"));
  assert.doesNotMatch(html, /Deine Unterrichtsnotizen ansehen/);
  assert.doesNotMatch(html, /class="imported-note"/);
  assert.match(html, /class="course-integration"/);
});

test("structures course notes across grammar topics and keeps contrasting articles visible", async () => {
  const a = app();
  await a.context.importWords({ name: "artikel.txt", text: async () => "# Artículos definidos\nDer Artikel steht vor dem Nomen.\nel = maskulin\nla = feminin\n## Beispiele\nEl libro es nuevo.\nLa casa es grande.\nLos perros son pequeños.\n" });
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  const articleCard = html.split('<details class="grammar-card">').find((card) => card.includes("Artikel &amp; grammatisches Geschlecht"));
  assert.ok(articleCard);
  assert.match(articleCard, /Der Artikel steht vor dem Nomen/);
  assert.match(articleCard, /<th scope="row">el<\/th><td>maskulin<\/td>/);
  assert.match(articleCard, /<th scope="row">la<\/th><td>feminin<\/td>/);
  assert.doesNotMatch(articleCard, /Weitere Beispiele/);
  assert.match(articleCard, /Los perros son pequeños/);
  assert.match(articleCard, /Vollständigen Import zur Kontrolle ansehen/);
  a.document.querySelector("#grammar-search").value = "Los perros son pequeños";
  a.execute("renderGrammar()");
  const search = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(search, /<div class="course-examples">[\s\S]*Los perros son pequeños/);
});

test("finds imported tense examples in their actual form", async () => {
  const a = app();
  await a.context.importWords({ name: "kurs.txt", text: async () => "# Pasado continuo\n## Beispiele\nEstaba leyendo.\nEstaba caminando.\nEstaba cocinando en casa.\n" });
  a.document.querySelector("#grammar-search").value = "Estaba cocinando en casa";
  a.execute("renderGrammar()");
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(html, /<details class="tense-form" open>\s*<summary><span>Pasado continuo/);
  assert.match(html, /<details class="course-extra-examples" open>[\s\S]*Estaba cocinando en casa/);
});

test("selects different grammatical contrasts rather than a fixed number of examples", () => {
  const a = app();
  a.context.examples = [
    "Estaba estudiando en casa.",
    "Estaba cocinando en casa.",
    "Estaba leyendo en casa.",
    "Mientras tú dormías, él estaba leyendo.",
    "Cuando llegué, ella estaba trabajando.",
    "No estaba durmiendo.",
    "¿Estabas trabajando?"
  ];
  const { selected, additional } = a.execute("selectCourseExamples(examples)");
  assert.deepEqual(Array.from(selected), [
    "Estaba estudiando en casa.",
    "Mientras tú dormías, él estaba leyendo.",
    "Cuando llegué, ella estaba trabajando.",
    "No estaba durmiendo.",
    "¿Estabas trabajando?"
  ]);
  assert.deepEqual(Array.from(additional), ["Estaba cocinando en casa.", "Estaba leyendo en casa."]);
  const html = a.execute('renderStructuredCourseNotes(["Beispiele", ...examples])');
  assert.match(html, /<summary>Weitere Beispiele \(2\)<\/summary>/);
  assert.match(html, /Estaba leyendo en casa/);
});

test("keeps a new combination of previously seen grammatical contrasts", () => {
  const a = app();
  a.context.examples = [
    "Cuando llegué, estaba trabajando.",
    "No estaba durmiendo.",
    "Cuando llegué, no estaba durmiendo.",
    "Cuando llegué, no estaba cocinando."
  ];
  const { selected, additional } = a.execute("selectCourseExamples(examples)");
  assert.ok(selected.includes("Cuando llegué, no estaba durmiendo."));
  assert.ok(additional.includes("Cuando llegué, no estaba cocinando."));
});

test("does not deduplicate conjugations that differ only by an accent", () => {
  const a = app({ learningVersion: 3, words: [], grammarNotes: [
    { topicId: "presente", fileName: "kurs.txt", text: "Hablo español.\nHabló español." }
  ] });
  a.context.lines = ["Beispiele", "Hablo español.", "Habló español."];
  const html = a.execute("renderStructuredCourseNotes(lines)");
  assert.match(html, /Hablo español/);
  assert.match(html, /Habló español/);
  const notes = a.execute('getTenseCourseNotes().sections.get("presente")');
  assert.ok(notes.includes("Hablo español."));
  assert.ok(notes.includes("Habló español."));
});

test("keeps examples without an identifiable contrast and distinguishes common past and future forms", () => {
  const a = app();
  a.context.examples = [
    "Trabajo con café.",
    "Vivo en Bogotá.",
    "Tomé café.",
    "Llegué a casa.",
    "Trabajaba en Londres.",
    "Enviaré el informe.",
    "Para abril habré reservado el vuelo."
  ];
  const { selected, additional } = a.execute("selectCourseExamples(examples)");
  assert.ok(selected.includes("Trabajo con café."));
  assert.ok(selected.includes("Vivo en Bogotá."));
  assert.ok(selected.includes("Tomé café."));
  assert.ok(additional.includes("Llegué a casa."));
  assert.ok(selected.includes("Trabajaba en Londres."));
  assert.ok(selected.includes("Enviaré el informe."));
  assert.ok(selected.includes("Para abril habré reservado el vuelo."));
});

test("recognizes unheaded examples without hiding contrasting uses or treating rules as sentences", () => {
  const a = app();
  a.context.lines = [
    "Regla de oro: imperfecto von estar + Gerundium.",
    "Die Verlaufsform beschreibt einen Vorgang in der Vergangenheit.",
    "Estaba estudiando cuando me llamaste.",
    "Mientras tú dormías, él estaba leyendo un libro.",
    "Anoche a las ocho, estábamos viendo una película.",
    "¿Estabas trabajando?",
    "No estaba durmiendo.",
    "Estaba estudiando cuando me llamaste."
  ];
  const html = a.execute("renderStructuredCourseNotes(lines)");
  const rules = html.split('<div class="course-rules">')[1].split("</div>")[0];
  const examples = html.split('<div class="course-examples">')[1].split('<details class="course-original">')[0];
  assert.match(rules, /Die Verlaufsform beschreibt/);
  assert.doesNotMatch(rules, /Estaba estudiando/);
  for (const phrase of ["Estaba estudiando cuando", "Mientras tú dormías", "Anoche a las ocho", "¿Estabas trabajando?", "No estaba durmiendo"]) {
    assert.ok(examples.includes(phrase), phrase);
  }
  assert.equal((examples.match(/Estaba estudiando cuando/g) || []).length, 1);
});

test("keeps the continuous-past lesson together despite mentions of other tenses", async () => {
  const a = app();
  const lesson = readFileSync(`${__dirname}/../clase4-import.txt`, "utf8");
  await a.context.importWords({ name: "clase4.txt", text: async () => lesson });
  const lines = Array.from(a.execute('getTenseCourseNotes().sections.get("continuo") || []'));
  assert.ok(lines.some((line) => line.includes("Indefinido unterbrochen")), lines.join("\n"));
  assert.ok(lines.some((line) => line.includes("Mientras tú dormías")), lines.join("\n"));
  assert.ok(lines.some((line) => line.includes("Anoche a las ocho")), lines.join("\n"));
  a.context.lines = lines;
  const html = a.execute("renderStructuredCourseNotes(lines)");
  const examples = html.split('<div class="course-examples">')[1].split('<details class="course-original">')[0];
  assert.match(examples, /Mientras tú dormías/);
  assert.match(examples, /Anoche a las ocho/);
});

test("does not assign connectors after an unknown heading and preserves legacy notes", () => {
  const a = app({ learningVersion: 3, words: [], grammarNotes: [
    { topicId: "konnektoren", fileName: "alt.txt", text: "Causa" },
    { topicId: "konnektoren", fileName: "alt.txt", text: "merced a = dank" },
    { topicId: "konnektoren", fileName: "alt.txt", text: "Unbekannte Kategorie:" },
    { topicId: "konnektoren", fileName: "alt.txt", text: "supongamos = nehmen wir an" },
    { topicId: "konnektoren", fileName: "alt.txt", text: "Causa y consecuencia" },
    { topicId: "konnektoren", fileName: "alt.txt", text: "otro = ein anderer" },
    { topicId: "konnektoren", fileName: "alt.txt", text: "Gegensatz" },
    { topicId: "konnektoren", fileName: "alt.txt", text: "contrariamente = gegenteilig" }
  ] });
  const { sections, unassigned } = a.execute("getConnectorSections()");
  assert.ok(sections.find((section) => section.id === "ursache").rows.some((row) => row[0] === "merced a"));
  assert.ok(sections.find((section) => section.id === "gegensatz").rows.some((row) => row[0] === "contrariamente"));
  assert.ok(!sections.some((section) => section.rows.some((row) => row[0] === "supongamos")));
  assert.ok(unassigned.includes("supongamos = nehmen wir an"));
  assert.ok(unassigned.includes("otro = ein anderer"));
  assert.ok(!sections.some((section) => section.rows.some((row) => row[0] === "otro")));
  a.execute("renderGrammar()");
  assert.match(a.document.querySelector("#grammar-grid").innerHTML, /Nicht eindeutig zugeordnet \(2\)/);
  a.document.querySelector("#grammar-search").value = "supongamos";
  a.execute("renderGrammar()");
  assert.match(a.document.querySelector("#grammar-grid").innerHTML, /<details class="connector-section" open><summary>Nicht eindeutig zugeordnet/);
});

test("keeps connector category across lesson explanations and stops at another heading", async () => {
  const a = app();
  const lesson = `# Conectores
## Causa - ¿por qué?
Funcionan para unir ideas y explicar la causa.
Se usa para introducir una causa:
merced a = dank
## Consecuencia / resultado
Su función es expresar el resultado.
así pues = folglich
## Otros conectores:
supongamos = nehmen wir an
## Contraste / oposición
Introducen una idea diferente.
contrariamente = gegenteilig`;
  await a.context.importWords({ name: "conectores.txt", text: async () => lesson });
  const { sections, unassigned } = a.execute("getConnectorSections()");
  const section = (id) => sections.find((item) => item.id === id);
  assert.ok(section("ursache").rows.some((row) => row[0] === "merced a"));
  assert.ok(section("folge").rows.some((row) => row[0] === "así pues"));
  assert.ok(section("gegensatz").rows.some((row) => row[0] === "contrariamente"));
  assert.ok(unassigned.includes("supongamos = nehmen wir an"));
  assert.ok(!sections.some((item) => item.rows.some((row) => row[0] === "supongamos")));
});

test("shows forms as theme cards with regular tables, irregular forms, and usage guidance", () => {
  const a = app();
  a.execute("renderGrammar()");
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  for (const phrase of [
    "Gegenwart", "Vergangenheit", "Zukunft", "Indefinido", "Imperfecto",
    "Pasado continuo", "Pretérito perfecto compuesto", "Pretérito pluscuamperfecto",
    "ir a + Infinitiv", "Futuro simple", "Wann und warum?", "hablaron",
    "comíamos", "tendré", "hecho", "leyendo"
  ]) assert.match(html, new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), phrase);
  assert.equal((html.match(/class="grammar-theme-panel"/g) || []).length, 8);
  assert.match(html, /class="tense-form"/);
  assert.match(html, /class="grammar-table"/);
});

test("generates rule, example, regular, irregular and compound-form cards for each tense", () => {
  const a = app();
  const sets = a.execute("Object.values(conjugationSets)");
  for (const form of sets) {
    a.context.form = form;
    const cards = a.execute("tensePracticeCards(form)");
    assert.ok(cards.some((card) => card.kind === "rules" && card.answer === form.usage), form.id);
    assert.ok(cards.some((card) => card.kind === "rules" && card.answer === form.formation), form.id);
    assert.ok(cards.some((card) => card.answer.includes(form.example)), form.id);
    assert.ok(cards.some((card) => card.kind === "forms"), form.id);
    assert.ok(cards.every((card) => card.question && card.answer), form.id);
  }
  const check = (set, question, answer) => {
    const cards = a.execute(`tensePracticeCards(conjugationSets.${set})`);
    assert.ok(cards.some((card) => card.question.includes(question) && card.answer === answer), `${set}: ${question}`);
  };
  check("presente", "hablar – tú", "hablas");
  check("presente", "tener – yo", "tengo");
  check("continuo", "estar – nosotros/as", "estábamos");
  check("continuo", "Gerundium von leer", "leyendo");
  check("perfecto", "Partizip von hacer", "hecho");
  check("futuroCompuesto", "reservar – tú", "habrás reservado");
  check("futuroSimple", "Stamm von tener", "tendr-");
});

test("practises and filters tense cards without altering vocabulary progress", () => {
  const a = app({ learningVersion: 3, grammarVocabularyVersion: 1, words: [
    { spanish: "hola", german: "hallo", level: 2, interval: 3, reps: 2, dueAt: 123, source: "canvas" }
  ], grammarNotes: [] });
  const before = a.execute("JSON.stringify(state)");
  a.execute("initTensePractice()");
  assert.match(a.document.querySelector("#tense-practice-select").innerHTML, /Futuro compuesto/);
  assert.match(a.document.querySelector("#tense-practice-question").textContent, /Wann verwendest du/);
  assert.equal(a.document.querySelector("#tense-practice-answer").classList.contains("hidden"), true);
  a.execute("tensePracticeRevealed = true; renderTensePractice()");
  assert.equal(a.document.querySelector("#tense-practice-answer").classList.contains("hidden"), false);
  a.execute("moveTensePractice(1)");
  assert.match(a.document.querySelector("#tense-practice-question").textContent, /Wie bildest du/);
  assert.equal(a.document.querySelector("#tense-practice-answer").classList.contains("hidden"), true);
  a.document.querySelector("#tense-practice-select").value = "futuro-compuesto";
  a.document.querySelector("#tense-practice-kind").value = "forms";
  a.execute("resetTensePractice()");
  assert.match(a.document.querySelector("#tense-practice-question").textContent, /Futuro compuesto: haber – yo/);
  assert.equal(a.document.querySelector("#tense-practice-answer").textContent, "habré");
  a.execute("moveTensePractice(-1)");
  assert.equal(a.document.querySelector("#tense-practice-previous").disabled, true);
  assert.equal(a.execute("JSON.stringify(state)"), before);
});

test("groups regular and irregular present-tense forms in one overview", () => {
  const a = app();
  a.execute("renderGrammar()");
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  const titleIndex = html.indexOf("<h3>Presente: die Gegenwart</h3>");
  const cardStart = html.lastIndexOf('<details class="grammar-card"', titleIndex);
  const tags = /<\/?details\b[^>]*>/g;
  tags.lastIndex = cardStart;
  let depth = 0;
  let card = "";
  let tag;
  while ((tag = tags.exec(html))) {
    depth += tag[0].startsWith("</") ? -1 : 1;
    if (depth === 0) {
      card = html.slice(cardStart, tags.lastIndex);
      break;
    }
  }
  assert.ok(card.includes("Regelmäßige Konjugation"));
  assert.ok(card.includes("Wichtige unregelmäßige Verben"));
  assert.ok(card.includes("hablo") && card.includes("vivo") && card.includes("tengo"));
  assert.doesNotMatch(html, /Regelmäßige Verben auf -ar, -er und -ir/);
});

test("shows all future forms with golden rules, formulas, and conjugation tables", () => {
  const a = app();
  a.execute("renderGrammar()");
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  for (const phrase of [
    "Zukunft: ir a + Infinitiv", "Futuro simple", "Presente con valor futuro", "Futuro compuesto",
    "Regla de oro", "Formel · Bildung", "voy a estudiar", "hablaré", "habré reservado",
    "hablaron", "hablarás", "hablaremos", "habrán"
  ]) assert.ok(html.includes(phrase), phrase);
  assert.match(html, /Regelmäßige Konjugation/);
  assert.match(html, /Wichtige unregelmäßige Stämme/);
  assert.match(html, /haber im Futuro simple/);
});

test("imports lesson 5 future forms into the matching form cards", async () => {
  const a = app();
  const parsedOverview = a.execute(`parseNotes("# Futuros más usados en Colombia\\n## Tipos de futuro\\n## Presente con valor futuro\\nMañana entreno.")`);
  assert.deepEqual(Array.from(parsedOverview.notes, (note) => note.topicId), ["futuro-perifrastico", "presente-futuro"]);
  assert.equal(parsedOverview.unassigned.length, 0);
  const text = readFileSync(`${__dirname}/../clase5-clase6-import.txt`, "utf8");
  await a.context.importWords({ name: "clase5-clase6.txt", text: async () => text });
  assert.equal(a.execute("state.words.filter(word => word.source === 'canvas').length"), 13);
  assert.equal(a.execute("state.importReports[0].unassigned.length"), 0);
  assert.ok(a.execute("state.grammarNotes.some(note => note.topicId === 'futuro-perifrastico')"));
  assert.ok(a.execute("state.grammarNotes.some(note => note.topicId === 'futuro-simple')"));
  assert.ok(a.execute("state.grammarNotes.some(note => note.topicId === 'presente-futuro')"));
  assert.ok(a.execute("state.grammarNotes.some(note => note.topicId === 'futuro-compuesto')"));
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(html, /Mañana yo voy a visitar el barrio Laureles/);
  assert.match(html, /En marzo viajo a Bogotá/);
  assert.match(html, /Yo enviaré el informe mañana/);
  assert.match(html, /Para el viernes yo habré terminado el proyecto/);
  assert.doesNotMatch(html, /Deine Unterrichtsnotizen ansehen/);
  assert.doesNotMatch(html, /class="imported-note"/);
});

test("keeps reusable native-like expression patterns separate from grammar and vocabulary", () => {
  const a = app();
  a.execute("renderAnchorPhrases()");
  let html = a.document.querySelector("#anchor-phrase-grid").innerHTML;
  assert.match(html, /me pongo \+ adjetivo/);
  assert.match(html, /nervioso antes de hablar/);
  assert.match(html, /Tausche das Adjektiv gegen ein passendes Gefühl/);
  assert.match(html, /me da \+ sustantivo/);
  assert.match(html, /se me da bien/);
  a.document.querySelector("#anchor-phrase-search").value = "Angst";
  a.execute("renderAnchorPhrases()");
  html = a.document.querySelector("#anchor-phrase-grid").innerHTML;
  assert.match(html, /Me da miedo volar/);
  assert.doesNotMatch(html, /acabo de \+ infinitivo/);
});

test("groups everyday Anchor Phrases and finds examples without Spanish accents", () => {
  const a = app();
  a.execute("renderAnchorPhrases()");
  const html = a.document.querySelector("#anchor-phrase-grid").innerHTML;
  for (const text of [
    "Meinung &amp; Gespräch", "Verstehen &amp; Nachfragen", "Unterwegs &amp; Einkaufen",
    "Planen &amp; Verabreden", "la verdad es que + Aussage", "¿me regala + nombre, por favor?",
    "¿dónde queda + lugar?", "¿te / le viene bien + momento?"
  ]) assert.ok(html.includes(text), text);
  assert.match(html, /que ohne Akzent/);
  assert.match(html, /nicht, dass die Ware gratis ist/);
  a.document.querySelector("#anchor-phrase-search").value = "que significa";
  a.execute("renderAnchorPhrases()");
  const result = a.document.querySelector("#anchor-phrase-grid").innerHTML;
  assert.match(result, /¿qué significa \+ palabra/);
  assert.doesNotMatch(result, /¿cuánto cuesta/);
  a.document.querySelector("#anchor-phrase-search").value = "nicht vorhanden 123";
  a.execute("renderAnchorPhrases()");
  assert.equal(a.document.querySelector("#anchor-phrase-empty").classList.contains("hidden"), false);
  assert.equal(a.document.querySelector("#anchor-phrase-grid").innerHTML, "");
  const page = readFileSync(`${__dirname}/index.html`, "utf8");
  assert.match(page, /data-page="phrases"[^>]*>[\s\S]*?Anchor Phrases/);
  assert.doesNotMatch(page, /Redemuster/);
});

test("imports future and pluscuamperfecto lesson headings into their themes", async () => {
  const a = app();
  await a.context.importWords({ name: "zukunft.md", text: async () => "# Futuro simple\nMañana hablaré con mi profesora." });
  await a.context.importWords({ name: "past.md", text: async () => "# Pretérito pluscuamperfecto\nCuando llegué, ya habían salido." });
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(html, /Zukunft/);
  assert.match(html, /futuro simple/i);
  assert.match(html, /Pretérito pluscuamperfecto/);
  assert.match(html, /habían/);
});

test("search opens the matching form and its theme", () => {
  const a = app();
  a.document.querySelector("#grammar-search").value = "tendré";
  a.execute("renderGrammar()");
  const html = a.document.querySelector("#grammar-grid").innerHTML;
  assert.match(html, /<details class="grammar-theme-panel" open>/);
  assert.match(html, /Futuro simple/);
  assert.match(html, /<details class="grammar-card" open>/);
  assert.match(html, /<details class="tense-form" open>/);
  assert.doesNotMatch(html, /Pretérito indefinido/);
});
