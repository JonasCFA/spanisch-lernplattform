# Claro — Vom Verstehen zum Sprechen

Eine persönliche, statische Lernhomepage für Wortschatz und Grammatik auf dem Weg von B1 in Richtung B2/C1. Läuft lokal im Browser, ohne Installation oder Backend.

## Start

Öffne `index.html` in einem aktuellen Browser. Dein Lernstand wird in diesem Browser mit `localStorage` gespeichert; er wird nicht auf einen Server hochgeladen.

## Unterrichtsmaterial importieren

Unter **Wortschatz → Unterlagen importieren** kannst du mehrere CSV-, JSON-, Text-, Markdown- und Obsidian-Canvas-Dateien (`.canvas`) laden. Alle Dateien werden ausschließlich im Browser verarbeitet. Die Website liest keine Ordner automatisch aus und synchronisiert nicht zwischen Geräten. PDF, Word-Dateien, Bilder und Canvas-Knoten mit externen Dateien oder Links werden nicht eingelesen.

Die gespeicherten Importberichte sind standardmäßig unter **Importberichte** zugeklappt. Dort kannst du auch später prüfen, welche Inhalte nicht automatisch zugeordnet wurden.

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

Neue Installationen beginnen ohne Wörter und Grammatikthemen. Der Import durchsucht Vokabeln, Übersetzungen, Beispielsätze und Themenangaben nach passenden Bereichen (Gemüse, Obst, Reisen, Gesellschaft/Bildung, Umwelt, Arbeit, Digitales und Gesundheit). Für erkannte Bereiche ergänzt die Sammlung bis zu sechs kuratierte Begriffe mit Beispielen, sofern sie noch nicht vorhanden sind. Beispiel: `tomate - Tomate` ergänzt Gemüsebegriffe. Die Zuordnung ist eine lokale Stichwortheuristik, keine KI-gestützte Bedeutungsanalyse: unbekannte Themen werden nicht automatisch erweitert. Bereits vorgeschlagene Wörter werden beim späteren Kursimport als Kurswörter übernommen, ihr Lernfortschritt bleibt erhalten.

Erkannte Grammatiknotizen werden abschnittsweise dem passenden Themenblock zugeordnet. Die Konnektoren bieten eine kuratierte Übersicht nach Funktion mit Regeln, Tabellen und je einem Beispiel. Zusätzliche Einträge im Format `spanischer Konnektor = deutsche Bedeutung` werden nach einer erkannten Funktionsüberschrift in die passende Tabelle übernommen, auch wenn kurze Erklärungen dazwischenstehen; bekannte Einträge werden nicht wiederholt. Unsicher zugeordnete Einträge stehen separat zur Kontrolle. Bei anderen Themen zeigt die Übersicht erkannte Form-Paare als Tabelle und nach Möglichkeit auch Beispiele ohne eigene Überschrift. Bei Beispielen wählt sie regelbasiert Sätze mit unterschiedlichen erkennbaren Merkmalen wie Frage, Verneinung oder `cuando`/`mientras` aus. Sätze ohne erkennbare Merkmale bleiben sichtbar, weitere Beispiele aufklappbar und über die Suche auffindbar. Die Erkennung kann Bedeutungsunterschiede übersehen; die Auswahl ersetzt keine fachliche Prüfung. Zeitformennotizen werden nach Möglichkeit den passenden Karten zugeordnet. Dies ist eine einfache regelbasierte Aufbereitung, keine zuverlässige Zusammenfassung freier Notizen. Das Original bleibt zur Kontrolle zugänglich. Die Übersicht ist nach groben Themen wie Gegenwart, Vergangenheit und Zukunft sortiert. Zeitformenkarten enthalten eine „Regla de oro“ zur Verwendung, die Bildungsformel, regelmäßige Konjugationen für -ar, -er und -ir sowie wichtige unregelmäßige Formen. Nicht erkannte Inhalte bleiben im Importbericht sichtbar. Hochgeladene Daten bleiben im Browser und werden nicht geräteübergreifend synchronisiert.

Neben Wortschatz und Grammatik gibt es die eigene Übersicht **Anchor Phrases** für wiederverwendbare, natürlich klingende Mini-Sätze wie `me pongo + Adjektiv` oder `la verdad es que + Aussage`. Nach Situationen gruppiert umfasst sie unter anderem Meinungen, Nachfragen, Einkaufen und Verabredungen. Suche nach spanischen oder deutschen Begriffen; die Übersicht zeigt Bedeutung, Verwendung, Beispielsätze und welche Teile sich passend austauschen lassen. Ersetzungen hängen vom jeweiligen Muster ab und sind nicht beliebig.

Im Grammatikbereich lassen sich die vorhandenen Zeitformen mit Karteikarten üben: Zeitform und Kartentyp auswählen, Antwort selbst abrufen und aufdecken. Die Karten nutzen die kuratierten Regeln und Tabellen der Übersicht; zusätzlich helfen eigene gesprochene Sätze beim Anwenden. Diese Karten haben derzeit keinen eigenen gespeicherten Lernstand und keine automatischen Wiederholungsintervalle. Vokabel-Lernstände bleiben davon unberührt.

Wird ein Konnektoren-Grammatikblock importiert oder wurde bereits gespeichert, ergänzt die App einmalig die einzelnen Ausdrücke der kuratierten Konnektorenübersicht als lernbare Vokabeln, zum Beispiel `encima`. Eindeutig zugeordnete eigene Konnektoren im Format `Spanisch = Deutsch` sowie ausdrücklich mit `Vokabeln`, `Vocabulario` oder `Wortschatz` bezeichnete Listen innerhalb anderer Grammatikblöcke werden ebenfalls übernommen. Bestehende Vokabelkarten und Lernstände bleiben unverändert; weitere neue Konnektoren werden bei späteren Importen ergänzt. Andere Wörter aus freien Grammatikerklärungen oder Beispielsätzen werden nicht automatisch übersetzt.

Die Grammatikerklärungen orientieren sich an kolumbianischem Spanisch: Für mehrere Angesprochene wird `ustedes` mit der dritten Person Plural verwendet, nicht `vosotros`. Im Singular sind `tú`, `usted` und regional auch `vos` gebräuchlich; ihre Verwendung variiert nach Region und Beziehung. Vgl. [Voseo, tuteo and ustedeo in Colombian Spanish](https://journals.uni-lj.si/arshumanitas/article/view/7649).

Vergangenheits-Themen werden in einem zusammenhängenden Block mit Indefinido, Imperfecto, laufender Vergangenheit, Pluscuamperfecto und regionaler Einordnung des Perfecto gesammelt. Zukunftsformen für Pläne und Vorhersagen stehen separat. Zeitmarker erhalten einen eigenen Themenblock. Feste Signalwort-Regeln werden vermieden: Beispielsweise entscheidet `hoy` allein nicht über eine bestimmte Vergangenheitsform.

## Wiederholsystem

- Die Abfrage startet standardmäßig mit Deutsch → Spanisch, damit du die Zielsprache aktiv produzierst. Über den Richtungs-Schalter kannst du vor oder während der Übung Spanisch → Deutsch wählen; die Auswahl wird lokal gespeichert.
- Erst selbst erinnern oder das Wort laut sagen, dann die Lösung und den Beispielsatz aufdecken.
- Die Lernstufen zeigen für jede Stufe ihre Wortzahl und wie viele davon aktuell fällig sind. Stufe 0 sind neue oder erneut zu lernende Wörter. Erfolgreiches Abrufen mit **Gut** führt zur nächsten Stufe: 1, 3, 7, 14, 30 und 90 Tage. **Leicht** überspringt eine Stufe; Stufe 6 wird alle 90 Tage wiederholt.
- **Schwer** bleibt in der aktuellen Stufe (bei Stufe 0: 1 Tag); **Noch nicht** setzt auf Stufe 0 und plant eine erneute Begegnung nach zehn Minuten. Die Fälligkeit wird beim Öffnen der App bzw. nach Aktionen überprüft.
- Als **gefestigt** zählen Wörter ab Stufe 4 (mindestens 14 Tage Abstand). Das ist eine praktische Kennzahl, keine Messung oder Garantie des Langzeitgedächtnisses.
- Beim erstmaligen Upgrade auf diese Version wird der bisherige Wortschatz auf Wunsch zurückgesetzt, einschließlich alter Kurswörter und ihrer Lernstände. Grammatiknotizen bleiben erhalten. Anschließend neu importierte Wörter und deren Lernstände bleiben beim erneuten Öffnen erhalten. Das Zurücksetzen geschieht einmalig pro Browser.

Die Intervalle sind eine pragmatische Startkonfiguration, keine für jede Person optimale oder wissenschaftlich validierte Dosierung. Die Forschung stützt verteiltes Üben und Abruf mit Feedback; der beste Abstand hängt unter anderem von gewünschter Behaltensdauer und Lernmaterial ab. Die konkrete Stufenfolge, die Schwelle für „gefestigt“ und die Ratings sind Gestaltungsentscheidungen, keine aus den Studien abgeleiteten individuellen Vorhersagen. Die Evidenz für immer wachsende Abstände gegenüber anderen verteilten Plänen ist gemischt.

## Wissenschaftlicher Hintergrund

- Karatas, N. B., Özemir, O., Lovelett, J. T., Demir, B., Erkol, K., Veríssimo, J., Erçetin, G., & Ullman, M. T. (2025). “Improving second language vocabulary learning and retention by leveraging memory enhancement techniques: A multidomain pedagogical approach.” *Language Teaching Research, 29*(1), 112–149. [DOI](https://doi.org/10.1177/13621688211053525) · [ERIC record](https://eric.ed.gov/?id=EJ1455908). Die Studie vergleicht über 17 Tage verteiltes Abrufen mit Feedback und wachsenden Abständen mit einem eher geballten Wiederholungsplan.
- Rogers, J., Nakata, T., & Chiu, M. M. (2025). “Optimizing distributed practice online: A conceptual replication of Cepeda et al. (2009).” *Studies in Second Language Acquisition, 47*, 417–439. [DOI](https://doi.org/10.1017/S0272263124000706). Der untersuchte L2-Wortschatz profitierte von verteilter Übung gegenüber geballtem Üben; der Vergleich bezieht sich auf ein bestimmtes Lernmaterial und einen Test nach zehn Tagen.

Die Wortauswahl ergänzt importierte Kurswörter mit thematischem B2/C1-Wortschatz. Grammatik ist getrennt nach Themenbereichen organisiert, durchsuchbar und mit Kontrasten, Beispielen und typischen Fallstricken versehen. Die Inhalte sind Lernstützen und ersetzen keine kontextbezogene Erklärung durch deine Lehrkraft.

Pages deployment trigger
