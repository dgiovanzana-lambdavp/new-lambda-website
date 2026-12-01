import {
  markdownResponseForPagePath,
  pagePathFromMarkdownSegments,
} from "@/lib/agent/markdown-http";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ path?: string[] }> };

export async function GET(
  _request: Request,
  context: RouteContext,
): Promise<Response> {
  const { path } = await context.params;
  return markdownResponseForPagePath(pagePathFromMarkdownSegments(path));
}