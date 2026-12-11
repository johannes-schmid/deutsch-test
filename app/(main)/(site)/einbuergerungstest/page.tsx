import { notFound } from "next/navigation"
import { EinbuergerungstestRunner } from "@/components/einbuergerungstest/runner"
import { ToolPageView, toolMetadata } from "@/components/pages/tool-page"
import { PATH, page } from "@/data/pages/de/einbuergerungstest"
import { CATALOGUE, catalogueLive } from "@/lib/einbuergerungstest/catalogue"

export const metadata = { ...toolMetadata(page, PATH), ...(CATALOGUE.status === "reviewed" ? {} : { robots: { index: false, follow: false } }) }

export default function EinbuergerungstestPage() {
  if (!catalogueLive()) notFound()
  return (
    <ToolPageView page={page} path={PATH}>
      <EinbuergerungstestRunner />
    </ToolPageView>
  )
}
