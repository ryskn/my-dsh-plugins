import { describe, expect, it } from "vitest"
import { createWorkspaceRegistryPort, type HostWorkspaceRegistry } from "../src/host/registry"

function hostRegistry(): HostWorkspaceRegistry & { readonly created: string[] } {
  const directories = new Map([["env-a", "/days/2026"]])
  const created: string[] = []
  return {
    created,
    list: () => [{ id: "a", defaultEnvironmentId: "env-a" }],
    create: async (path) => {
      created.push(path)
      directories.set("env-b", path)
      return { id: "b", defaultEnvironmentId: "env-b" }
    },
    environments: { mainDirectory: (environmentId) => directories.get(environmentId) ?? "" },
  }
}

describe("createWorkspaceRegistryPort", () => {
  it("lists each workspace with the main directory of its environment", () => {
    expect(createWorkspaceRegistryPort(hostRegistry()).list()).toEqual([
      { id: "a", path: "/days/2026" },
    ])
  })

  it("creates a workspace and reads its main directory", async () => {
    const host = hostRegistry()
    await expect(createWorkspaceRegistryPort(host).create("/days/2027")).resolves.toEqual({
      id: "b",
      path: "/days/2027",
    })
    expect(host.created).toEqual(["/days/2027"])
  })
})
