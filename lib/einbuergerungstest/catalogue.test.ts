import { existsSync } from "node:fs"
import { describe, expect, it } from "vitest"
import general from "@/data/einbuergerungstest/general.json"
import laender from "@/data/einbuergerungstest/laender.json"
import { LAENDER, type Question } from "./test"

const lands = laender as Record<string, Question[]>
const all = [...(general as Question[]), ...Object.values(lands).flat()]

describe("the BAMF catalogue", () => {
  it("has 300 general questions and 10 for each of the 16 Bundesländer", () => {
    expect(general.map((x) => x.n)).toEqual(Array.from({ length: 300 }, (_, i) => i + 1))
    expect(Object.keys(lands).sort()).toEqual(LAENDER.map((l) => l.id).sort())
    for (const l of LAENDER) expect(lands[l.id].map((x) => x.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
  })

  it("gives every question a unique id, a text, four options and one right answer", () => {
    expect(new Set(all.map((x) => x.id)).size).toBe(460)
    for (const x of all) {
      expect(x.q.length, x.id).toBeGreaterThan(10)
      expect(x.o, x.id).toHaveLength(4)
      expect(x.o.every((o) => o.length > 0), x.id).toBe(true)
      expect([0, 1, 2, 3], x.id).toContain(x.a)
    }
  })

  it("has the image of all 43 image questions in public/", () => {
    const withImage = all.filter((x) => x.img)
    expect(withImage).toHaveLength(43)
    for (const x of withImage) expect(existsSync(`public${x.img!.src}`), x.id).toBe(true)
  })
})
