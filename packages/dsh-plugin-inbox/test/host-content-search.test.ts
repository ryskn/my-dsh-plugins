import { describe, expect, it } from "vitest"
import { type ContentSearchScope, trackContentSearch } from "../src/host/content-search"
import type { InboxCapabilities } from "../src/shared/model"

describe("trackContentSearch", () => {
  it("turns message search on while the search service is mounted", () => {
    const seen: InboxCapabilities[] = []
    const disposers: (() => void)[] = []
    const scope: ContentSearchScope = {
      effect: (setup) => {
        disposers.push(setup())
      },
    }
    trackContentSearch(scope, { setCapabilities: (next) => seen.push(next) })
    expect(seen).toEqual([{ contentSearch: true }])
    for (const dispose of disposers) dispose()
    expect(seen).toEqual([{ contentSearch: true }, { contentSearch: false }])
  })
})
