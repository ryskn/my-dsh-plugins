import type { WorkspaceDirectory } from "./contract"

export interface HostWorkspace {
  readonly id: string
  readonly title: string
  readonly defaultEnvironmentId: string
}

export interface HostWorkspaceRegistry {
  list(): readonly HostWorkspace[]
  readonly environments: { mainDirectory(environmentId: string): string }
}

export function createWorkspaceDirectory(registry: HostWorkspaceRegistry): WorkspaceDirectory {
  return {
    list: () =>
      registry.list().map(({ id, title, defaultEnvironmentId }) => ({
        id,
        title,
        path: registry.environments.mainDirectory(defaultEnvironmentId),
      })),
  }
}
