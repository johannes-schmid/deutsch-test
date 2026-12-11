/**
 * The BAMF catalogue behind /einbuergerungstest (data/einbuergerungstest/*.json, images in public/images/einbuergerungstest).
 * The questions are Anlage 1 of the Einbürgerungstestverordnung; the BAMF publishes no answer key, so ours was made here
 * and was checked against the BAMF Online-Testcenter on 2026-12-11 (460 of 460 match; published by Hannes the same day).
 * Only "reviewed" publishes: set it back to "draft" while a new catalogue version is being checked.
 */
export const CATALOGUE: { stand: string; status: "draft" | "reviewed" } = { stand: "07.05.2025", status: "reviewed" }

/** Drafts render in `next dev` so they can be reviewed, and 404 everywhere else (like blog drafts). */
export const catalogueLive = () => CATALOGUE.status === "reviewed" || process.env.NODE_ENV === "development"
