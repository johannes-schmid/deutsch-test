import { describe, expect, it } from "vitest"
import { GENERAL_PER_TEST, LAENDER, LAND_PER_TEST, PASS_LID, PASS_MARK, TOTAL, drawTest, score, type Question } from "./test"

const q = (id: string, a = 0): Question => ({ id, n: Number(id.split("-")[1]), q: id, o: ["a", "b", "c", "d"], a })
const general = Array.from({ length: 300 }, (_, i) => q(`a-${i + 1}`))
const land = Array.from({ length: 10 }, (_, i) => q(`be-${i + 1}`))

/** A small deterministic generator, so a draw can be repeated. */
const seeded = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296
  return seed / 4294967296
}

describe("the official numbers", () => {
  it("is 33 questions, 3 of them about the Bundesland, passed with 17 (EinbTestV § 1)", () => {
    expect([TOTAL, GENERAL_PER_TEST, LAND_PER_TEST, PASS_MARK, PASS_LID]).toEqual([33, 30, 3, 17, 15])
    expect(GENERAL_PER_TEST + LAND_PER_TEST).toBe(TOTAL)
  })

  it("knows all 16 Bundesländer with unique ids", () => {
    expect(LAENDER).toHaveLength(16)
    expect(new Set(LAENDER.map((l) => l.id)).size).toBe(16)
  })
})

describe("drawTest", () => {
  it("draws 30 general questions, then 3 of the Bundesland, none twice", () => {
    const test = drawTest(general, land, seeded(7))
    expect(test).toHaveLength(33)
    expect(new Set(test.map((x) => x.id)).size).toBe(33)
    expect(test.slice(0, 30).every((x) => x.id.startsWith("a-"))).toBe(true)
    expect(test.slice(30).every((x) => x.id.startsWith("be-"))).toBe(true)
  })

  it("gives the same test for the same random source and another one for another", () => {
    const ids = (seed: number) => drawTest(general, land, seeded(seed)).map((x) => x.id)
    expect(ids(1)).toEqual(ids(1))
    expect(ids(1)).not.toEqual(ids(2))
  })

  it("leaves the catalogue as it was", () => {
    drawTest(general, land, seeded(3))
    expect(general.map((x) => x.n)).toEqual(Array.from({ length: 300 }, (_, i) => i + 1))
  })

  it("refuses a catalogue that is too small", () => {
    expect(() => drawTest(general.slice(0, 29), land)).toThrow()
    expect(() => drawTest(general, land.slice(0, 2))).toThrow()
  })
})

describe("score", () => {
  const test = Array.from({ length: 33 }, (_, i) => q(`a-${i + 1}`, i % 4))
  const answers = (right: number) => Object.fromEntries(test.map((x, i) => [x.id, i < right ? x.a : (x.a + 1) % 4]))

  it("counts right answers and passes from 17", () => {
    expect(score(test, answers(17))).toMatchObject({ correct: 17, total: 33, passed: true })
    expect(score(test, answers(16))).toMatchObject({ correct: 16, total: 33, passed: false })
    expect(score(test, answers(33)).correct).toBe(33)
  })

  it("counts an open question as wrong and lists it", () => {
    const some = answers(20)
    delete some["a-1"]
    const result = score(test, some)
    expect(result.correct).toBe(19)
    expect(result.wrong.map((x) => x.id)).toContain("a-1")
    expect(result.wrong).toHaveLength(14)
  })
})
