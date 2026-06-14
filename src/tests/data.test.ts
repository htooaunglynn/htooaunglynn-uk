import { describe, it, expect } from "vitest";
import { projects, type Project } from "../data/projects";
import { skillGroups, type SkillGroup } from "../data/skills";

describe("projects data", () => {
  it("has at least one project", () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it("every project has a non-empty title", () => {
    projects.forEach((p: Project) => {
      expect(p.title.trim()).not.toBe("");
    });
  });

  it("every project has a non-empty stack", () => {
    projects.forEach((p: Project) => {
      expect(p.stack.trim()).not.toBe("");
    });
  });

  it("every project has a valid live URL", () => {
    projects.forEach((p: Project) => {
      expect(p.url).toMatch(/^https:\/\//);
      expect(() => new URL(p.url)).not.toThrow();
    });
  });

  it("every project has at least one highlight", () => {
    projects.forEach((p: Project) => {
      expect(p.highlights.length).toBeGreaterThan(0);
    });
  });

  it("no project has an empty highlight string", () => {
    projects.forEach((p: Project) => {
      p.highlights.forEach((h) => {
        expect(h.trim()).not.toBe("");
      });
    });
  });
});

describe("skillGroups data", () => {
  it("has at least one skill group", () => {
    expect(skillGroups.length).toBeGreaterThan(0);
  });

  it("every group has a non-empty title", () => {
    skillGroups.forEach((g: SkillGroup) => {
      expect(g.title.trim()).not.toBe("");
    });
  });

  it("every group has at least one skill item", () => {
    skillGroups.forEach((g: SkillGroup) => {
      expect(g.items.length).toBeGreaterThan(0);
    });
  });

  it("no group has an empty skill string", () => {
    skillGroups.forEach((g: SkillGroup) => {
      g.items.forEach((item) => {
        expect(item.trim()).not.toBe("");
      });
    });
  });

  it("group titles are unique", () => {
    const titles = skillGroups.map((g) => g.title);
    expect(new Set(titles).size).toBe(titles.length);
  });
});
