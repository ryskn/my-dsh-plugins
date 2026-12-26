import type { RegisteredWorkspace, WorkspaceRegistryPort } from "../contract"

export interface HostWorkspace {
  readonly id: string
  readonly defaultEnvironmentId: string
}

export interface HostWorkspaceRegistry {
  list(): readonly HostWorkspace[]
  create(path: string): Promise<HostWorkspace>
  readonly environments: { mainDirectory(environmentId: string): string }
}

export function createWorkspaceRegistryPort(
  registry: HostWorkspaceRegistry,
): WorkspaceRegistryPort {
  const registered = (workspace: HostWorkspace): RegisteredWorkspace => ({
    id: workspace.id,
    path: registry.environments.mainDirectory(workspace.defaultEnvironmentId),
  })
  return {
    list: () => registry.list().map(registered),
    create: async (path) => registered(await registry.create(path)),
  }
}
