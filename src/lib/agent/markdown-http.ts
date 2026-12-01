import { NextResponse } from "next/server";
import { pathIsGone } from "@/lib/agent/gone-paths";
import {
  canonicalUrlForPath,
  normalizeAgentPath,
  readMarkdownForPath,
} from "@/lib/agent/search-index";

export function pagePathFromMarkdownSegments(segments: string[] | undefined): string {
  if (!segments?.length) return "/";
  if (segments.length === 1 && segments[0] === "index") return "/";
  return normalizeAgentPath(`/${segments.join("/")}`);
}

export function markdownResponseForPagePath(pagePath: string): NextResponse {
  const norm = pagePath === "/index" ? "/" : normalizeAgentPath(pagePath);

  if (pathIsGone(norm)) {
    return new NextResponse(null, { status: 410 });
  }

  const body = readMarkdownForPath(norm);
  if (!body) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const canonical = canonicalUrlForPath(norm);
  const headers = new Headers({
    "Content-Type": "text/markdown; charset=utf-8",
    "Content-Disposition": "inline",
    Link: `<${canonical}>; rel="canonical"`,
  });

  return new NextResponse(body, { status: 200, headers });
}