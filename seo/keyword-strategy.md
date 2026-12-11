# Keyword strategy: homepage and exam pages

> **Update 2026-10-16:** guides live under `/blog` (Hannes's call), not `/ratgeber`. Three drafts written, see the table below.

> **Update 2026-10-12 (later):** German is the default again: `/` is German, `/en` is English, `/de` 308s to `/`.
> The notes below about "/" (English) now apply to `/en`, and those about `/de` to `/`.
>
> **Update 2026-10-12:** `/` is now English and `/de` is German, linked with hreflang. Both lead
> with "Pass Goethe, telc, DTZ & ÖSD" (Hannes's call, following TestGerman). The English
> homepage targets "pass Goethe / telc / DTZ / ÖSD", "German exam practice online" and
> "German mock exam". `/de` targets "Goethe telc DTZ ÖSD bestehen" and "Deutschprüfung online
> üben", with "DTZ online üben" as secondary. Titles and meta descriptions live in
> `lib/i18n/landing.ts`. **TODO(hannes):** the hero claims Goethe, telc and ÖSD, but
> `research/` only covers the DTZ. Write blueprints for those exams before shipping the claim.
> The sections below are the earlier DTZ-only plan.

Stand: 10/2026. Built on the qualitative competitor research from 2026-10-12 (US-based search,
no volumes). **TODO(hannes):** confirm volumes in Keyword Planner, GSC or DataForSEO before
building pages.

## Positioning

Lead with **exam preparation and the result**, the way TestGerman does ("Pass Goethe, telc, DTZ &
ÖSD"). Don't lead with *when* people study (evenings, after work). That angle is dropped.

What we can say, and what we can't:

| TestGerman says | We say instead | Why |
|---|---|---|
| "9000+ Active users" | nothing until we have real numbers | no invented social proof |
| "Pass … DTZ" | "B1 schaffen" / "bereit für den DTZ" | DTZ has no pass/fail, only B1 / A2 / unter A2 |
| "with AI feedback" | "Feedback nach den DTZ-Kriterien" | never position the product as AI |
| "in your language" | "Erklärungen in deiner Sprache" | same promise, true for 6 languages |
| "No credit card" | "Ohne Anmeldung" | the free test needs no account at all |
| "Goethe, telc, ÖSD" | Free tests for all three on A1–B1 under `/gratis-test` (decided 2026-10-12) | |

"Bestehen" is fine for the **Einbürgerungstest** (17 of 33 correct). For the DTZ, use it only to
match search phrasing in a guide that explains the result levels.

## Page ownership (one query, one page)

> **Gratis-Tests (2026-10-12):** `/gratis-test` owns "Deutschprüfung gratis üben" (A1/A2/B1, Goethe ·
> telc · ÖSD · DTZ); each `/gratis-test/{exam}` owns "[Prüfung] gratis üben/Modelltest online", e.g.
> "telc B1 Prüfung online üben". Brand names are used in titles (Hannes, 2026-10-12), always with
> the "nicht verbunden" note.
> `/gratis-test/dtz` owns "DTZ gratis testen"; `/gratis-test/dtz/{skill}` owns
> "DTZ [Teil] gratis üben", the same split inburgering uses (`/oefenen/{skill}` taster vs.
> `/oefenexamen/...`). **TODO(hannes):** when `/dtz/{skill}` is built, keep its title on
> "DTZ [Teil] üben / Prüfung" and link to the free test, so the two pages don't compete.


| Page | Primary | Secondary |
|---|---|---|
| `/` | DTZ online üben | DTZ Modelltest online · DTZ Prüfung vorbereiten · Deutsch-Test für Zuwanderer üben (also "Deutschtest") · DTZ B1 üben · DTZ Prüfungssimulation A2–B1 |
| `/dtz` | DTZ Prüfung | DTZ Aufbau · DTZ B1 Prüfung · DTZ Ablauf · DTZ Bewertung |
| `/dtz/{hoeren,lesen,schreiben,sprechen}` | DTZ [Teil] üben | DTZ Schreiben Brief · DTZ Sprechen gemeinsam etwas planen · DTZ Hören Teil 1–4 |
| `/dtz/modelltest` | DTZ Modelltest online | DTZ B1 Prüfung Online-Test · DTZ Prüfungssimulation online · DTZ Modelltest mit Lösung (bottom-of-funnel product page, built 2026-11-06; SERP: only PDFs, books and exercise sites rank) |
| `/dtz/modelltest/[n]` | DTZ Modelltest [n] | DTZ Übungstest |
| `/a2-zu-b1` | DTZ nur A2 | DTZ wiederholen · DTZ wiederholen Kosten · 300 Stunden Wiederholung Integrationskurs · von A2 zu B1 (extended 2026-11-23) |
| `/b1-einbuergerung` | B1 für Einbürgerung | Sprachnachweis Einbürgerung B1 |
| `/einbuergerungstest` | Einbürgerungstest online üben | Einbürgerungstest bestehen · 310 Fragen · Leben in Deutschland Test üben (owns every practice query; Hannes 2026-12-11) |
| `/leben-in-deutschland` | Test Leben in Deutschland | Leben in Deutschland Test Ablauf · wie viele Fragen · wie viele Punkte (explainer only; practice goes to `/einbuergerungstest`) |
| `/blog/einbuergerungstest-ergebnis-wartezeit` | Einbürgerungstest Ergebnis wie lange | Einbürgerungstest Bescheinigung · Einbürgerungstest Ergebnis Wartezeit · BAMF Bearbeitungsstand Einbürgerungstest (added 2026-11-06 from the community scan; the practice page keeps "üben/bestehen") |
| `/dtz/ergebnis-rechner` | DTZ Ergebnis berechnen | DTZ Rechner · DTZ wie viele Punkte für B1 · DTZ Gesamtergebnis (tool, added 2026-11-23; the explanation stays with `/blog/dtz-bestehen`) |
| `/telc-b1/punkte-rechner` | telc B1 Punkte Rechner | telc B1 bestanden ab wie viel Punkte · telc B1 Note · telc B1 Teil wiederholen (tool, added 2026-11-23) |
| `/blog/dtz-neue-regel-b1` | DTZ neue Regel November 2026 | DTZ strenger · DTZ B1 neue Anforderungen · DTZ Schreiben A2 (added 2026-11-23) |
| `/blog/dtz-ergebnis-wartezeit` | DTZ Ergebnis wie lange | DTZ Zertifikat wann · DTZ Ergebnis online · DTZ Einsicht Einspruch (added 2026-11-23) |
| `/blog/telc-b1-ergebnis-wartezeit` | telc B1 Ergebnis wie lange | telc Ergebnis Wartezeit · telc Zertifikat digital · telc Ergebnisüberprüfung · telc Zertifikat verloren (added 2026-11-23) |
| `/blog/dtz-bestehen` | DTZ bestehen | DTZ Ergebnis · DTZ Punkte · DTZ Bewertung · "Was heißt beim DTZ bestanden?" (not "DTZ Prüfung B1": `/dtz` owns it) |
| `/blog/b1-pruefung` | B1 Prüfung | B1 Deutsch Prüfung · welche B1 Prüfung · DTZ oder telc B1 · B1 Prüfung Einbürgerung |
| `/blog/b1-brief-schreiben` | B1 Prüfung Schreiben Tipps | telc B1 Prüfung Schreiben Tipps · B1 Brief schreiben Beispiel · Redemittel. `/dtz/schreiben` (not built) keeps "DTZ Schreiben üben" |

Leave off every page: "pdf" queries (download intent; we can't host official material).

## Homepage on-page

- **Title (≤60):** `DTZ online üben: Modelltests A2–B1 | deutschtest üben`
- **Meta description (≤155):** `Bereite dich auf den DTZ vor: realistische Modelltests für Hören, Lesen,
  Schreiben und Sprechen. Ergebnis wie in der Prüfung. Erster Test gratis.`
- **H1:** `DTZ online üben und B1 schaffen.`
- **Lead:** `Realistische Modelltests für den Deutsch-Test für Zuwanderer. Hören, Lesen, Schreiben und
  Sprechen, wie in der Prüfung. Mit Erklärungen in deiner Sprache.`
- **CTA:** "Gratis Test starten" (primary) · "Preise ansehen" (secondary)
- **Proof row:** Ohne Anmeldung · Einbürgerungstest gratis · Unter A2 → A2 → B1
- **H2s carry the secondary terms:** "Dein DTZ-Modelltest, online" · "So bereitest du dich vor" ·
  FAQ "Kann ich den DTZ online üben?" / "Was mache ich, wenn ich nur A2 hatte?"

## Biggest openings (from the research)

1. **DTZ Modelltest online / Prüfungssimulation.** The results are mostly PDFs and books. No full,
   timed mock with exam-like audio and pair Sprechen ranks.
2. **Sourced, dated format guides.** Ranking guides contradict each other on timings and parts.
3. **DTZ nur A2 / wiederholen.** Coverage is thin and comes from low-trust sites. This is audience #1.
4. **German-language skill pages.** TestGerman's DTZ guides are in English.
