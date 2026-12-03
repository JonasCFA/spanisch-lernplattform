# Claro — Spanisch lernen, das bleibt

Eine persönliche, statische Lernhomepage für Wortschatz und Grammatik auf dem Weg von B1 in Richtung B2/C1. Läuft lokal im Browser, ohne Installation oder Backend.

## Start

Öffne `index.html` in einem aktuellen Browser. Dein Lernstand wird in diesem Browser mit `localStorage` gespeichert; er wird nicht auf einen Server hochgeladen.

## Unterrichtsmaterial importieren

Unter **Wortschatz → Unterlagen importieren** kannst du mehrere CSV-, JSON-, Text-, Markdown- und Obsidian-Canvas-Dateien (`.canvas`) laden. Alle Dateien werden ausschließlich im Browser verarbeitet. Die Website liest keine Ordner automatisch aus und synchronisiert nicht zwischen Geräten. PDF, Word-Dateien, Bilder und Canvas-Knoten mit externen Dateien oder Links werden nicht eingelesen.

Für Text, Markdown oder Textknoten einer Obsidian-Canvas-Datei nutze beispielsweise:

```text
# Umwelt
la contaminación - die Verschmutzung

# Subjuntivo
Espero que vengas.
```

Wortpaare müssen in der Reihenfolge Spanisch – Deutsch stehen. Unterstützte Trennzeichen sind `-`, `–`, `—`, `=` und `→`, jeweils mit Leerzeichen um das Zeichen. Markdown-Überschriften dienen als Thema. Bekannte Grammatik-Stichwörter ordnen die nachfolgenden Zeilen bis zur nächsten Überschrift einem Grammatikthema zu. Zuordnungen sind heuristisch und sollten überprüft werden; andere Inhalte erscheinen im Importbericht als nicht zugeordnet. Aus Canvas werden ausschließlich Textknoten gelesen.

CSV-Spaltenüberschriften können Deutsch oder Englisch sein, zum Beispiel:

```csv
spanish,german,topic,example,exampleDe
plantear,aufwerfen,Diskussion,Quisiera plantear una cuestión.,Ich möchte eine Frage aufwerfen.
```

Mindestens die Spalten `spanish` und `german` (oder `spanisch` und `deutsch`) sind erforderlich. JSON-Dateien enthalten ein Array von Objekten mit `spanish`/`german` oder den entsprechenden Kürzeln `es`/`de`, alternativ ein Obsidian-Canvas-Objekt mit `nodes`. Doppelte spanische Einträge und identische Grammatiknotizen werden beim Import übersprungen.

Der Import durchsucht Vokabeln, Übersetzungen, Beispielsätze und Themenangaben nach passenden Bereichen (u. a. Gesellschaft/Bildung, Umwelt, Arbeit, Digitales und Gesundheit). Für erkannte Bereiche ergänzt die Sammlung bis zu sechs kuratierte B2/C1-Begriffe mit Beispielen, sofern sie noch nicht vorhanden sind. Diese nachvollziehbare Themenzuordnung ist eine kleine lokale Heuristik, keine KI-gestützte Bedeutungsanalyse; ohne erkennbaren Themenbezug werden keine automatischen Vorschläge hinzugefügt.

## Wiederholsystem

- Die Abfrage startet standardmäßig mit Deutsch → Spanisch, damit du die Zielsprache aktiv produzierst; die Richtung lässt sich wechseln.
- Erst selbst erinnern oder das Wort laut sagen, dann die Lösung und den Beispielsatz aufdecken.
- **Noch nicht** plant eine erneute Begegnung nach zehn Minuten; bei erfolgreichem Abruf werden wachsende Tagesabstände genutzt (Start: 1 Tag bei „Schwer“/„Gut“, 3 Tage bei „Leicht“; danach ca. 1,2×/2,2×/3×).
- Die Selbsteinschätzung steuert den Abstand. Ein wiederholter Abruf und anschließendes Feedback sind wichtiger als bloßes Wiederlesen.

Die Intervalle sind eine pragmatische Startkonfiguration, keine für jede Person optimale oder medizinisch/psychologisch validierte Dosierung. Die Forschung stützt verteiltes Üben und Abruf mit Feedback; der beste Abstand hängt unter anderem von gewünschter Behaltensdauer und Lernmaterial ab.

## Wissenschaftlicher Hintergrund

- Karatas, N. B., Özemir, O., Lovelett, J. T., Demir, B., Erkol, K., Veríssimo, J., Erçetin, G., & Ullman, M. T. (2025). “Improving second language vocabulary learning and retention by leveraging memory enhancement techniques: A multidomain pedagogical approach.” *Language Teaching Research, 29*(1), 112–149. [DOI](https://doi.org/10.1177/13621688211053525) · [ERIC record](https://eric.ed.gov/?id=EJ1455908). Die Studie vergleicht über 17 Tage verteiltes Abrufen mit Feedback und wachsenden Abständen mit einem eher geballten Wiederholungsplan.
- “Optimizing distributed practice online.” *Studies in Second Language Acquisition*, Cambridge University Press. [Studienseite](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/optimizing-distributed-practice-online/C833408A4C3BAD939CA39EA734423BB7). Der untersuchte L2-Wortschatz profitierte von verteilter Übung gegenüber geballtem Üben; Abstände sollten zur gewünschten Behaltensdauer passen.

Die Wortauswahl ergänzt importierte Kurswörter mit thematischem B2/C1-Wortschatz. Grammatik ist getrennt nach Themenbereichen organisiert, durchsuchbar und mit Kontrasten, Beispielen und typischen Fallstricken versehen. Die Inhalte sind Lernstützen und ersetzen keine kontextbezogene Erklärung durch deine Lehrkraft.

Pages deployment trigger
