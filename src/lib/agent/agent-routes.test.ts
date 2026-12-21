import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { renderLlmsTxt } from "@/lib/agent/llms";
import {
  indexFilePath,
  readMarkdownForPath,
  searchSite,
} from "@/lib/agent/search-index";
import { pagePathFromMarkdownSegments } from "@/lib/agent/markdown-http";
import { pathIsGone } from "@/lib/agent/gone-paths";
import { searchResponse } from "@/lib/agent/search-http";

describe("agent artifacts", () => {
  it("search index exists after prebuild", () => {
    expect(fs.existsSync(indexFilePath())).toBe(true);
  });

  it("llms.txt references search and markdown", () => {
    const txt = renderLlmsTxt();
    expect(txt).toContain("/.well-known/search");
    expect(txt).toContain(".md");
    expect(txt).not.toContain("\u2014");
    expect(txt).not.toContain("/what-we-fund");
  });

  it("serves key markdown paths", () => {
    expect(readMarkdownForPath("/")).toBeTruthy();
    expect(readMarkdownForPath("/about")).toMatch(/Growth Capital for Profitable Software Businesses/i);
    expect(readMarkdownForPath("/what-we-fund")).toMatch(/permanent capital holding company/i);
    expect(readMarkdownForPath("/blog")).toMatch(/Blog/);
    expect(readMarkdownForPath("/privacy")).toMatch(/Privacy Policy/i);
    expect(readMarkdownForPath("/terms")).toMatch(/Terms of Service/i);
  });

  it("empty GET search query returns 200 usage doc with noindex", () => {
    const res = searchResponse("", "application/json", { emptyAsHint: true });
    expect(res.status).toBe(200);
    expect(res.headers?.["X-Robots-Tag"]).toBe("noindex");
    const body = JSON.parse(res.body) as { get?: string; error?: string };
    expect(body.get).toContain("?q=");
    expect(body.error).toBeUndefined();
  });

  it("empty GET search usage HTML includes noindex meta", () => {
    const res = searchResponse("", "text/html", { emptyAsHint: true });
    expect(res.status).toBe(200);
    expect(res.body).toContain('meta name="robots" content="noindex"');
    expect(res.body).toContain("QUERY");
  });

  it("maps markdown API path segments to page paths", () => {
    expect(pagePathFromMarkdownSegments(undefined)).toBe("/");
    expect(pagePathFromMarkdownSegments(["index"])).toBe("/");
    expect(pagePathFromMarkdownSegments(["about"])).toBe("/about");
    expect(pagePathFromMarkdownSegments(["blog", "options-vs-warrants"])).toBe(
      "/blog/options-vs-warrants",
    );
  });

  it("markdown paths resolve to distinct page bodies", () => {
    const home = readMarkdownForPath("/");
    const about = readMarkdownForPath("/about");
    const privacy = readMarkdownForPath("/privacy");
    const unknown = readMarkdownForPath("/does-not-exist");
    expect(home).toBeTruthy();
    expect(about).toBeTruthy();
    expect(home).not.toBe(about);
    expect(privacy).toMatch(/Privacy Policy/i);
    expect(unknown).toBeNull();
  });

  it("removed warrant post paths are gone", () => {
    expect(pathIsGone("/blog/warrant-coverage-explained-for-govtech-ceos")).toBe(
      true,
    );
    expect(
      pathIsGone("/blog/warrant-coverage-explained-for-govtech-ceos.md"),
    ).toBe(true);
    expect(pathIsGone("/blog/options-vs-warrants")).toBe(false);
  });

  it("empty QUERY search query still returns 400", () => {
    const res = searchResponse("", "application/json");
    expect(res.status).toBe(400);
    expect(res.headers?.["X-Robots-Tag"]).toBeUndefined();
    expect(JSON.parse(res.body).error).toBe("missing_query");
  });

  it("search returns relevant site hits", () => {
    const growth = searchSite("growth capital for bootstrapped software", 3);
    expect(growth.length).toBeGreaterThan(0);
    expect(growth[0].url).toMatch(/lambdavp\.com/);

    const gov = searchSite("government contract funding", 3);
    expect(gov.length).toBeGreaterThan(0);

    const perm = searchSite("permanent capital holding company", 3);
    expect(perm.length).toBeGreaterThan(0);
    expect(perm.some((h) => h.title.toLowerCase().includes("fund") || h.snippet.toLowerCase().includes("permanent"))).toBe(
      true,
    );
  });

  it("blog markdown files exist for each indexed slug", () => {
    const raw = fs.readFileSync(indexFilePath(), "utf8");
    const index = JSON.parse(raw) as { documents: { url: string }[] };
    const blogDocs = index.documents.filter((d) => d.url.includes("/blog/"));
    expect(blogDocs.length).toBeGreaterThan(10);
    for (const doc of blogDocs.slice(0, 3)) {
      const slug = doc.url.split("/blog/")[1];
      const file = path.join(
        process.cwd(),
        "src/generated/agent/markdown",
        `blog__${slug}.md`,
      );
      expect(fs.existsSync(file)).toBe(true);
    }
  });
});