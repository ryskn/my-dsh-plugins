import type { InboxCapabilities } from "../shared/model"

export interface ContentSearchScope {
  effect(setup: () => () => void, label: string): void
}

export interface CapabilitySink {
  setCapabilities(capabilities: InboxCapabilities): void
}

export function trackContentSearch(scope: ContentSearchScope, sink: CapabilitySink): void {
  scope.effect(() => {
    sink.setCapabilities({ contentSearch: true })
    return () => sink.setCapabilities({ contentSearch: false })
  }, "inbox: content search capability")
}
