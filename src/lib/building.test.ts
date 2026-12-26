import { describe, expect, it } from "vitest";
import { activeRepos, toNowItem, type PushedRepo } from "./building";

const now = Date.parse("2026-12-26T12:00:00Z");

const repo = (name: string, pushed_at: string | null, extra: Partial<PushedRepo> = {}): PushedRepo => ({
  name,
  html_url: `https://github.com/aqu1no1/${name}`,
  language: "Rust",
  pushed_at,
  fork: false,
  archived: false,
  private: false,
  ...extra,
});

describe("activeRepos", () => {
  it("keeps the three most recently pushed repos", () => {
    const repos = [
      repo("a", "2026-12-10T00:00:00Z"),
      repo("b", "2026-12-25T00:00:00Z"),
      repo("c", "2026-12-20T00:00:00Z"),
      repo("d", "2026-12-15T00:00:00Z"),
    ];
    expect(activeRepos(repos, "aqu1no1", now).map((r) => r.name)).toEqual(["b", "c", "d"]);
  });

  it("ignores old, forked, archived, private and profile repos", () => {
    const recent = "2026-12-25T00:00:00Z";
    const repos = [
      repo("old", "2026-10-01T00:00:00Z"),
      repo("empty", null),
      repo("fork", recent, { fork: true }),
      repo("archived", recent, { archived: true }),
      repo("private", recent, { private: true }),
      repo("aqu1no1", recent),
    ];
    expect(activeRepos(repos, "aqu1no1", now)).toEqual([]);
  });
});

describe("toNowItem", () => {
  it("uses the portfolio name and stack when the repo is a listed project", () => {
    expect(toNowItem(repo("unect-pr-assistant", null))).toEqual({
      title: "Unect PR Assistant",
      note: "NestJS · TypeScript · PostgreSQL",
      href: "https://github.com/aqu1no1/unect-pr-assistant",
    });
  });

  it("falls back to the repo name and language", () => {
    expect(toNowItem(repo("database-backup-utility", null))).toMatchObject({ title: "database-backup-utility", note: "Rust" });
  });
});
