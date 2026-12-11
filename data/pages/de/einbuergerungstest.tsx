import Link from "next/link"
import { CATALOGUE } from "@/lib/einbuergerungstest/catalogue"
import { GENERAL_PER_TEST, LAND_PER_TEST, MINUTES, PASS_LID, PASS_MARK, TOTAL } from "@/lib/einbuergerungstest/test"
import type { TextPage, ToolPage } from "@/lib/pages/types"

// Owning queries (seo/keyword-strategy.md): /einbuergerungstest owns every practice query ("Einbürgerungstest online üben",
// "Einbürgerungstest bestehen", "310 Fragen", "Leben in Deutschland Test üben"). /leben-in-deutschland only explains that
// test and sends practice here. /blog/einbuergerungstest-ergebnis-wartezeit keeps the waiting-time queries.
// Facts: seo/facts.md › Einbürgerungstest (checked 2026-12-11).
const EINBTESTV = { name: "§ 1 Einbürgerungstestverordnung (EinbTestV)", url: "https://www.gesetze-im-internet.de/einbtestv/BJNR164900008.html" }
const BAMF_EINB = { name: "BAMF: Einbürgerung", url: "https://www.bamf.de/DE/Themen/Integration/ZugewanderteTeilnehmende/Einbuergerung/einbuergerung-node.html" }
const BAMF_KATALOG = { name: `BAMF: Gesamtfragenkatalog (Stand ${CATALOGUE.stand})`, url: "https://www.bamf.de/SharedDocs/Anlagen/DE/Integration/Einbuergerung/gesamtfragenkatalog-lebenindeutschland.pdf?__blob=publicationFile" }
const BAMF_OET = { name: "BAMF: Online-Testcenter", url: "https://www.bamf.de/DE/Themen/Integration/ZugewanderteTeilnehmende/OnlineTestcenter/online-testcenter-node.html" }
const BAMF_LID = { name: "BAMF: Abschlussprüfung im Integrationskurs", url: "https://www.bamf.de/DE/Themen/Integration/ZugewanderteTeilnehmende/Integrationskurse/Abschlusspruefung/abschlusspruefung-node.html" }

export const PATH = "/einbuergerungstest"
export const LID_PATH = "/leben-in-deutschland"

export const page: ToolPage = {
  title: `Einbürgerungstest online üben: ${TOTAL} Fragen wie im Test`,
  description: `Übe den Einbürgerungstest kostenlos: ${TOTAL} Fragen in ${MINUTES} Minuten, mit den Fragen zu deinem Bundesland. Am Ende siehst du, ob du bestanden hast. Ohne Anmeldung.`,
  crumb: "Einbürgerungstest",
  h1: "Einbürgerungstest üben.",
  h1Muted: `${TOTAL} Fragen, wie im echten Test.`,
  lead: `Wähl dein Bundesland und starte. Du bekommst ${TOTAL} Fragen aus dem Fragenkatalog vom BAMF und hast ${MINUTES} Minuten Zeit. Kostenlos und ohne Anmeldung.`,
  body: (
    <>
      <h2>Wie läuft der Einbürgerungstest ab?</h2>
      <p>
        Du bekommst einen Fragebogen mit {TOTAL} Fragen. Zu jeder Frage gibt es vier Antworten. Nur eine Antwort ist richtig. Du
        hast {MINUTES} Minuten Zeit.
      </p>
      <p>
        Du hast bestanden, wenn mindestens {PASS_MARK} Antworten richtig sind. So steht es in{" "}
        <a href={EINBTESTV.url} rel="noopener">§ 1 der Einbürgerungstestverordnung</a>. Unser Test läuft genauso ab.
      </p>

      <h2>Welche Fragen kommen im Test?</h2>
      <p>
        Alle Fragen kommen aus einem festen Katalog. Der Katalog hat 300 allgemeine Fragen. Dazu kommen 10 Fragen für jedes
        Bundesland. Für dich sind also 310 Fragen wichtig.
      </p>
      <table>
        <thead>
          <tr><th>Im Test</th><th>Fragen</th><th>Aus dem Katalog</th></tr>
        </thead>
        <tbody>
          <tr><td>Allgemeine Fragen</td><td>{GENERAL_PER_TEST}</td><td>300</td></tr>
          <tr><td>Fragen zu deinem Bundesland</td><td>{LAND_PER_TEST}</td><td>10</td></tr>
        </tbody>
      </table>
      <p>
        Die allgemeinen Fragen haben drei Themen: Leben in der Demokratie, Geschichte und Verantwortung, Mensch und Gesellschaft.
        Die Fragen auf dieser Seite sind die Fragen aus dem{" "}
        <a href={BAMF_KATALOG.url} rel="noopener">Gesamtfragenkatalog vom BAMF</a> (Stand {CATALOGUE.stand}).
      </p>

      <h2>Was passiert, wenn du nicht bestehst?</h2>
      <p>
        Dann kannst du den Test wiederholen. Das schreibt das <a href={BAMF_EINB.url} rel="noopener">BAMF</a>. Übe vorher die
        Fragen, die falsch waren. Nach jedem Test auf dieser Seite siehst du sie mit der richtigen Antwort.
      </p>
      <p>
        Nach dem echten Test kommt das Ergebnis mit der Post. Wie lange das dauert, liest du in{" "}
        <Link href="/blog/einbuergerungstest-ergebnis-wartezeit">Einbürgerungstest: Wie lange dauert das Ergebnis?</Link>
      </p>

      <h2>Einbürgerungstest oder „Leben in Deutschland“?</h2>
      <p>
        Beide Tests nutzen denselben Fragenkatalog und haben {TOTAL} Fragen. Der Test „Leben in Deutschland“ gehört zum
        Integrationskurs. Dort reichen {PASS_LID} richtige Antworten. Mit {PASS_MARK} richtigen Antworten zählt er auch für die
        Einbürgerung. Mehr dazu steht auf der Seite <Link href={LID_PATH}>Test „Leben in Deutschland“</Link>.
      </p>

      <h2>Was brauchst du noch für die Einbürgerung?</h2>
      <p>
        Der Test ist nur ein Teil. Du brauchst auch Deutsch auf dem Niveau B1. Welche Prüfungen zählen, steht auf der Seite{" "}
        <Link href="/b1-einbuergerung">B1 für die Einbürgerung</Link>.
      </p>
      <p>
        Wir sind nicht das BAMF. Die offizielle Übungsseite ist das <a href={BAMF_OET.url} rel="noopener">Online-Testcenter vom BAMF</a>.
      </p>
    </>
  ),
  byline: { reviewed: "12/2026", sources: [EINBTESTV, BAMF_EINB, BAMF_KATALOG, BAMF_OET] },
  cta: { h2: "Fehlt dir noch B1?", text: "Für die Einbürgerung brauchst du auch Deutsch auf B1. Mach den Gratis-Test und sieh, wo du stehst.", href: "/gratis-test" },
}

export const lid: TextPage = {
  title: "Test „Leben in Deutschland“: Ablauf, Fragen und Punkte",
  description: `Der Test „Leben in Deutschland“ hat ${TOTAL} Fragen in ${MINUTES} Minuten. Mit ${PASS_LID} richtigen Antworten hast du bestanden, mit ${PASS_MARK} zählt er auch für die Einbürgerung.`,
  crumb: "Leben in Deutschland",
  h1: "Test „Leben in Deutschland“.",
  h1Muted: "Ablauf, Fragen und Punkte.",
  lead: `Der Test steht am Ende vom Orientierungskurs. Er hat ${TOTAL} Fragen. Hier steht, wie er abläuft und wie viele Antworten richtig sein müssen.`,
  body: (
    <>
      <h2>Was ist der Test „Leben in Deutschland“?</h2>
      <p>
        Der Integrationskurs hat zwei Teile: den Sprachkurs und den Orientierungskurs. Nach dem Orientierungskurs machst du den
        Test „Leben in Deutschland“. Er hat einen eigenen Termin. Die Fragen gehen zum Beispiel über Politik, Geschichte und das
        Zusammenleben in Deutschland.
      </p>

      <h2>Wie läuft der Test ab?</h2>
      <p>
        Du bekommst einen Fragebogen mit {TOTAL} Fragen. Zu jeder Frage gibt es vier Antworten. Du kreuzt die richtige Antwort an.
        Du hast {MINUTES} Minuten Zeit.
      </p>
      <table>
        <thead>
          <tr><th>Richtige Antworten</th><th>Was das bedeutet</th></tr>
        </thead>
        <tbody>
          <tr><td>{PASS_LID} oder mehr</td><td>Test „Leben in Deutschland“ bestanden</td></tr>
          <tr><td>{PASS_MARK} oder mehr</td><td>Der Test zählt auch als Nachweis für die Einbürgerung</td></tr>
        </tbody>
      </table>
      <p>
        Quelle: <a href={BAMF_LID.url} rel="noopener">BAMF, Abschlussprüfung im Integrationskurs</a>. Stand 12/2026.
      </p>

      <h2>Ist das derselbe Test wie der Einbürgerungstest?</h2>
      <p>
        Fast. Beide Tests nutzen denselben Fragenkatalog vom BAMF: 300 allgemeine Fragen und 10 Fragen für dein Bundesland. Beide
        haben {TOTAL} Fragen und dauern {MINUTES} Minuten.
      </p>
      <p>
        Der Unterschied ist die Zahl der richtigen Antworten. Für den Einbürgerungstest brauchst du {PASS_MARK}. Hast du im Test
        „Leben in Deutschland“ {PASS_MARK} oder mehr richtig, dann zählt er auch für die Einbürgerung.
      </p>

      <h2>Wofür brauchst du den Test?</h2>
      <p>
        Für das „Zertifikat Integrationskurs“ brauchst du zwei Dinge: das Gesamtergebnis B1 im Deutsch-Test für Zuwanderer (DTZ)
        und den bestandenen Test „Leben in Deutschland“. Wie du im DTZ B1 erreichst, steht in{" "}
        <Link href="/blog/dtz-bestehen">DTZ bestehen: Punkte und Ergebnis</Link>.
      </p>

      <h2>Wie kannst du üben?</h2>
      <p>
        Übe mit den echten Fragen aus dem Katalog. Auf der Seite <Link href={PATH}>Einbürgerungstest üben</Link> bekommst du{" "}
        {TOTAL} Fragen wie im Test, mit den Fragen zu deinem Bundesland. Das passt für beide Tests. Am Ende siehst du deine Fehler
        mit der richtigen Antwort.
      </p>
    </>
  ),
  byline: { reviewed: "12/2026", sources: [BAMF_LID, EINBTESTV, BAMF_KATALOG] },
  cta: { h2: "Und dein Deutsch?", text: "Für das Zertifikat brauchst du auch B1 im DTZ. Mach den Gratis-Test und sieh, wo du stehst." },
}
