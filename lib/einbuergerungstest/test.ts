/**
 * The Einbürgerungstest as the regulation defines it (EinbTestV § 1 Abs. 2, 3): 33 questions, three of them about the
 * candidate's Bundesland, 60 minutes, passed with 17 right answers. The test "Leben in Deutschland" uses the same
 * catalogue and form and is passed with 15 (BAMF). Sources and check dates: seo/facts.md.
 */
export const TOTAL = 33
export const LAND_PER_TEST = 3
export const GENERAL_PER_TEST = TOTAL - LAND_PER_TEST
export const MINUTES = 60
export const PASS_MARK = 17
export const PASS_LID = 15

export const LAENDER = [
  { id: "baden-wuerttemberg", name: "Baden-Württemberg" },
  { id: "bayern", name: "Bayern" },
  { id: "berlin", name: "Berlin" },
  { id: "brandenburg", name: "Brandenburg" },
  { id: "bremen", name: "Bremen" },
  { id: "hamburg", name: "Hamburg" },
  { id: "hessen", name: "Hessen" },
  { id: "mecklenburg-vorpommern", name: "Mecklenburg-Vorpommern" },
  { id: "niedersachsen", name: "Niedersachsen" },
  { id: "nordrhein-westfalen", name: "Nordrhein-Westfalen" },
  { id: "rheinland-pfalz", name: "Rheinland-Pfalz" },
  { id: "saarland", name: "Saarland" },
  { id: "sachsen", name: "Sachsen" },
  { id: "sachsen-anhalt", name: "Sachsen-Anhalt" },
  { id: "schleswig-holstein", name: "Schleswig-Holstein" },
  { id: "thueringen", name: "Thüringen" },
] as const

export type LandId = (typeof LAENDER)[number]["id"]

/** One catalogue question. `n` is its number in the BAMF catalogue, `a` the index of the right option. */
export type Question = { id: string; n: number; q: string; o: string[]; a: number; img?: { src: string; w: number; h: number; credit?: string } }

export type Answers = Record<string, number>

function pick<T>(from: readonly T[], count: number, random: () => number): T[] {
  if (from.length < count) throw new Error(`Catalogue too small: ${from.length} of ${count}`)
  const pool = [...from]
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(random() * (pool.length - i))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

/** One test sheet: 30 general questions, then the 3 of the Bundesland. */
export function drawTest(general: readonly Question[], land: readonly Question[], random: () => number = Math.random): Question[] {
  return [...pick(general, GENERAL_PER_TEST, random), ...pick(land, LAND_PER_TEST, random)]
}

/** An open question counts as wrong, as on the paper sheet. */
export function score(test: readonly Question[], answers: Answers) {
  const wrong = test.filter((x) => answers[x.id] !== x.a)
  const correct = test.length - wrong.length
  return { correct, total: test.length, passed: correct >= PASS_MARK, wrong }
}
