import { describe, expect, it } from "vitest"
import { createWorkspaceDirectory } from "../src/host/workspaces"

describe("createWorkspaceDirectory", () => {
  it("lists each workspace with the main directory of its environment", () => {
    const directories = new Map([
      ["env-a", "/work/a"],
      ["env-b", "/work/b"],
    ])
    const workspaces = createWorkspaceDirectory({
      list: () => [
        { id: "a", title: "A", defaultEnvironmentId: "env-a" },
        { id: "b", title: "B", defaultEnvironmentId: "env-b" },
      ],
      environments: { mainDirectory: (environmentId) => directories.get(environmentId) ?? "" },
    })
    expect(workspaces.list()).toEqual([
      { id: "a", title: "A", path: "/work/a" },
      { id: "b", title: "B", path: "/work/b" },
    ])
  })
})
