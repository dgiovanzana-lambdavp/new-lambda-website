import { searchSite } from "@/lib/agent/search-index-edge";

export type SearchHit = {
  title: string;
  url: string;
  snippet: string;
  score: number;
};

export function parseSearchQueryFromBody(
  contentType: string,
  raw: string,
): string {
  if (!raw.trim()) return "";
  if (contentType.includes("application/json")) {
    try {
      const data = JSON.parse(raw) as { q?: string };
      return (data.q ?? "").trim();
    } catch {
      return "";
    }
  }
  return raw.trim();
}

export function searchHitsToMarkdown(results: SearchHit[]): string {
  const lines = results.length
    ? results.flatMap((r) => [
        `## ${r.title}`,
        `URL: ${r.url}`,
        `Score: ${r.score}`,
        "",
        r.snippet,
        "",
        "---",
        "",
      ])
    : ["No results.", ""];

  return `${lines.join("\n").trim()}\n`;
}

export function runSearch(query: string, limit = 15): SearchHit[] {
  return searchSite(query, limit);
}

const SEARCH_USAGE_DOC = {
  description: "On-site full-text search over public Lambda Capital pages and blog posts.",
  get: "GET /.well-known/search?q=your+search+terms",
  query:
    'QUERY /.well-known/search with Content-Type: application/json and body {"q":"your search terms"}',
  post:
    'POST /.well-known/search with ?q=... on the URL and/or JSON {"q":"..."} in the body',
  accept:
    "Send Accept: application/json for JSON results, or text/markdown for markdown snippets.",
} as const;

function emptySearchUsageJson(): string {
  return JSON.stringify(SEARCH_USAGE_DOC);
}

function emptySearchUsageHtml(): string {
  const items = [
    ["GET", SEARCH_USAGE_DOC.get],
    ["QUERY", SEARCH_USAGE_DOC.query],
    ["POST", SEARCH_USAGE_DOC.post],
  ];
  const list = items
    .map(([label, text]) => `<li><strong>${label}:</strong> ${text}</li>`)
    .join("\n");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>Site search usage</title>
</head>
<body>
<p>${SEARCH_USAGE_DOC.description}</p>
<ul>
${list}
</ul>
<p>${SEARCH_USAGE_DOC.accept}</p>
</body>
</html>`;
}

export type SearchHttpResponse = {
  status: number;
  body: string;
  contentType: string;
  headers?: Record<string, string>;
};

export function searchResponse(
  query: string,
  accept: string,
  opts?: { emptyAsHint?: boolean },
): SearchHttpResponse {
  if (!query) {
    if (opts?.emptyAsHint) {
      const wantsHtml =
        accept.includes("text/html") && !accept.includes("application/json");
      return {
        status: 200,
        body: wantsHtml ? emptySearchUsageHtml() : emptySearchUsageJson(),
        contentType: wantsHtml
          ? "text/html; charset=utf-8"
          : "application/json",
        headers: { "X-Robots-Tag": "noindex" },
      };
    }
    return {
      status: 400,
      body: JSON.stringify({
        error: "missing_query",
        ...SEARCH_USAGE_DOC,
      }),
      contentType: "application/json",
    };
  }

  const results = runSearch(query);
  if (accept.includes("application/json")) {
    return {
      status: 200,
      body: JSON.stringify({ q: query, results }),
      contentType: "application/json",
    };
  }

  return {
    status: 200,
    body: searchHitsToMarkdown(results),
    contentType: "text/markdown; charset=utf-8",
  };
}