import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { TextPageView } from "@/components/pages/text-page"
import { LID_PATH, lid } from "@/data/pages/de/einbuergerungstest"
import { CATALOGUE, catalogueLive } from "@/lib/einbuergerungstest/catalogue"
import { openGraph } from "@/lib/seo"

// German only, so the canonical stands alone (like the calculators). Goes live together with /einbuergerungstest, which it links to.
export const metadata: Metadata = {
  title: `${lid.title} | deutschtest üben`,
  description: lid.description,
  alternates: { canonical: LID_PATH },
  openGraph: openGraph(LID_PATH, lid.title, lid.description, "de"),
  ...(CATALOGUE.status === "reviewed" ? {} : { robots: { index: false, follow: false } }),
}

export default function LebenInDeutschlandPage() {
  if (!catalogueLive()) notFound()
  return <TextPageView page={lid} path={LID_PATH} locale="de" />
}
