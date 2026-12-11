"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { ChevronDown } from "lucide-react"
import { ChoiceItem, ConfirmSheet, ExamBar, ExamButton, ExamCopyProvider, ExamShell, ItemFigure, ResultSummary, ScoreRing, useExamTimer } from "@/components/exam"
import { FRAME_ID, KurztestFrame } from "@/components/kurztest/frame"
import { COPY as C } from "@/lib/einbuergerungstest/copy"
import { GENERAL_PER_TEST, LAENDER, LAND_PER_TEST, MINUTES, PASS_MARK, TOTAL, drawTest, score, type Answers, type LandId, type Question } from "@/lib/einbuergerungstest/test"

const STORE = "ebt-land"
const KEYS = ["a", "b", "c", "d"]
const noStore = () => () => {}

// Braces on purpose: scrollIntoView returns a promise in newer browsers, and an effect may only return a clean-up.
const top = () => {
  document.getElementById(FRAME_ID)?.scrollIntoView({ behavior: "instant", block: "start" })
}
const landName = (id: LandId) => LAENDER.find((l) => l.id === id)!.name
const choice = (x: Question, i: number) => ({ n: i + 1, prompt: x.q, options: x.o.map((label, k) => ({ key: KEYS[k], label })) })
const figure = (x: Question, i: number) => (x.img ? <ItemFigure src={x.img.src} width={x.img.w} height={x.img.h} alt={C.run.imageAlt(i + 1)} credit={x.img.credit} /> : null)

/** The catalogue is loaded on start, so the page itself stays light on a phone. */
async function loadTest(land: LandId): Promise<Question[]> {
  const [general, laender] = await Promise.all([import("@/data/einbuergerungstest/general.json"), import("@/data/einbuergerungstest/laender.json")])
  return drawTest(general.default as Question[], (laender.default as Record<LandId, Question[]>)[land])
}

function Intro({ land, onLand, onStart, state }: { land: LandId; onLand: (l: LandId) => void; onStart: () => void; state: "idle" | "loading" | "error" }) {
  return (
    <KurztestFrame scene="intro" label={C.label}>
      <div className="nz-app mx-auto flex w-full max-w-[560px] flex-col gap-6 rounded-[24px] p-5 sm:p-7">
        <div className="flex flex-col gap-2">
          <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.03em]">{C.intro.title}</h2>
          <p className="text-[16px] leading-relaxed text-v-muted">{C.intro.text}</p>
        </div>
        <dl className="grid grid-cols-3 gap-3 border-y border-v-line py-4">
          {C.intro.facts.map((f) => (
            <div key={f.label} className="flex flex-col gap-0.5">
              <dd className="v-num text-[26px] leading-none font-medium">{f.value}</dd>
              <dt className="text-[13.5px] leading-snug text-v-muted">{f.label}</dt>
            </div>
          ))}
        </dl>
        <label className="flex flex-col gap-2 text-[14.5px] font-medium">
          {C.intro.land}
          <span className="relative">
            <select value={land} onChange={(e) => onLand(e.target.value as LandId)} className="h-12 w-full cursor-pointer appearance-none rounded-full border border-v-line bg-v-surface pr-10 pl-4 text-[16px] font-normal text-v-ink focus-visible:ring-2 focus-visible:ring-v-ink focus-visible:outline-none">
              {LAENDER.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-v-muted" aria-hidden="true" />
          </span>
        </label>
        <div className="flex flex-col gap-3">
          <ExamButton onClick={onStart} disabled={state === "loading"} aria-busy={state === "loading"} className="w-full">
            {state === "loading" ? C.intro.loading : C.intro.start}
          </ExamButton>
          {state === "error" ? <p role="alert" className="text-[14.5px] leading-relaxed">{C.intro.error}</p> : <p className="text-[14px] text-v-muted">{C.intro.note}</p>}
        </div>
      </div>
    </KurztestFrame>
  )
}

function Test({ test, land, onFinish, onExit }: { test: Question[]; land: LandId; onFinish: (answers: Answers, secondsLeft: number) => void; onExit: () => void }) {
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [confirmFinish, setConfirmFinish] = useState(false)
  const [confirmExit, setConfirmExit] = useState(false)
  const left = useExamTimer(MINUTES * 60, true)
  const finished = useRef(false)
  const finish = () => {
    if (finished.current) return
    finished.current = true
    onFinish(answers, left)
  }
  useEffect(top, [i])

  const x = test[i]
  const done = (from: number, to: number) => test.slice(from, to).filter((q) => answers[q.id] !== undefined).length
  const open = TOTAL - done(0, TOTAL)
  const last = i === test.length - 1
  const inLand = i >= GENERAL_PER_TEST

  return (
    <KurztestFrame scene="lesen" focus label={C.run.progress}>
      <ExamShell
        sections={[
          { id: "allgemein", label: C.run.general, count: GENERAL_PER_TEST, done: done(0, GENERAL_PER_TEST) },
          { id: "land", label: landName(land), count: LAND_PER_TEST, done: done(GENERAL_PER_TEST, TOTAL) },
        ]}
        progressLabel={C.run.progress}
        seconds={left}
        onExit={() => setConfirmExit(true)}
        overview={{ title: C.run.overview, items: test.map((q, k) => ({ n: k + 1, state: k === i ? "current" : answers[q.id] !== undefined ? "done" : "open" })), onJump: (n) => setI(n - 1) }}
        action={
          <>
            {i > 0 ? <ExamButton kind="soft" onClick={() => setI(i - 1)}>{C.run.back}</ExamButton> : null}
            {last ? <ExamButton onClick={() => (open ? setConfirmFinish(true) : finish())}>{C.run.finish}</ExamButton> : <ExamButton onClick={() => setI(i + 1)}>{C.run.next}</ExamButton>}
          </>
        }
      >
        <div key={x.id} className="flex flex-col gap-4">
          {figure(x, i)}
          <ChoiceItem
            item={choice(x, i)}
            label={inLand ? C.run.landLabel(landName(land)) : undefined}
            value={answers[x.id] === undefined ? null : KEYS[answers[x.id]]}
            onChange={(k) => setAnswers((a) => ({ ...a, [x.id]: KEYS.indexOf(k) }))}
          />
        </div>
      </ExamShell>
      <ConfirmSheet open={confirmExit} onOpenChange={setConfirmExit} {...C.run.exitConfirm} onConfirm={onExit} />
      <ConfirmSheet open={confirmFinish} onOpenChange={setConfirmFinish} {...C.run.finishConfirm} text={C.run.finishConfirm.text(open)} onConfirm={finish} />
      <ConfirmSheet open={left === 0} onOpenChange={(o) => !o && finish()} {...C.run.timeUp} onConfirm={finish} />
    </KurztestFrame>
  )
}

function Result({ test, land, answers, secondsLeft, onAgain, onClose }: { test: Question[]; land: LandId; answers: Answers; secondsLeft: number; onAgain: () => void; onClose: () => void }) {
  const result = score(test, answers)
  const R = C.result
  useEffect(top, [])
  return (
    <KurztestFrame scene="ergebnis" focus label={C.label}>
      <div className="nz-screen mx-auto flex w-full max-w-[720px] flex-col gap-4">
        <ExamBar
          sections={[
            { id: "allgemein", label: C.run.general, count: GENERAL_PER_TEST, done: GENERAL_PER_TEST },
            { id: "land", label: landName(land), count: LAND_PER_TEST, done: LAND_PER_TEST },
          ]}
          label={C.run.progress}
          onExit={onClose}
        />
        <ResultSummary
          visual={<ScoreRing correct={result.correct} total={result.total} caption={R.ring} />}
          eyebrow={R.eyebrow(result.correct)}
          headline={result.passed ? R.passed : R.failed}
          lead={
            <>
              {result.passed ? R.passedLead : R.failedLead(PASS_MARK - result.correct)} {R.lid}
            </>
          }
          time={R.time(Math.round((MINUTES * 60 - secondsLeft) / 60))}
          note={R.note}
        />
        <div className="flex flex-col gap-2 sm:flex-row sm:[&>*]:flex-1">
          <ExamButton onClick={onAgain}>{R.again}</ExamButton>
          <ExamButton kind="soft" onClick={onClose}>{R.close}</ExamButton>
        </div>
        <section className="nz-app flex flex-col gap-6 rounded-[24px] p-5 sm:p-7">
          <div className="flex flex-col gap-1">
            <h2 className="text-[21px] leading-tight font-semibold tracking-[-0.02em]">{result.wrong.length ? R.wrongTitle(result.wrong.length) : R.allRight}</h2>
            {result.wrong.length ? <p className="text-[15px] text-v-muted">{R.wrongLead}</p> : null}
          </div>
          {result.wrong.map((x) => {
            const i = test.indexOf(x)
            const given = answers[x.id]
            return (
              <div key={x.id} className="flex flex-col gap-4 border-t border-v-line pt-6">
                {figure(x, i)}
                <ChoiceItem item={choice(x, i)} label={given === undefined ? R.open : undefined} value={given === undefined ? null : KEYS[given]} review={{ correct: KEYS[x.a] }} />
              </div>
            )
          })}
        </section>
      </div>
    </KurztestFrame>
  )
}

/** The Einbürgerungstest as a practice run: pick the Bundesland, 33 questions in 60 minutes, then the result with every wrong answer. */
export function EinbuergerungstestRunner() {
  // The last Bundesland is remembered on this device; the server and the first paint show the default.
  const stored = useSyncExternalStore(noStore, () => localStorage.getItem(STORE), () => null)
  const [picked, setPicked] = useState<LandId | null>(null)
  const land: LandId = picked ?? (LAENDER.find((l) => l.id === stored)?.id ?? "berlin")
  const [state, setState] = useState<"idle" | "loading" | "error">("idle")
  const [test, setTest] = useState<Question[] | null>(null)
  const [done, setDone] = useState<{ answers: Answers; secondsLeft: number } | null>(null)

  const pickLand = (l: LandId) => {
    setPicked(l)
    localStorage.setItem(STORE, l)
  }
  const start = async () => {
    setState("loading")
    try {
      const next = await loadTest(land)
      setDone(null)
      setTest(next)
      setState("idle")
    } catch {
      setState("error")
    }
  }
  const close = () => {
    setTest(null)
    setDone(null)
  }

  return (
    <ExamCopyProvider locale="de">
      {!test ? (
        <Intro land={land} onLand={pickLand} onStart={start} state={state} />
      ) : done ? (
        <Result test={test} land={land} answers={done.answers} secondsLeft={done.secondsLeft} onAgain={start} onClose={close} />
      ) : (
        <Test key={test[0].id + test[1].id} test={test} land={land} onFinish={(answers, secondsLeft) => setDone({ answers, secondsLeft })} onExit={close} />
      )}
    </ExamCopyProvider>
  )
}
