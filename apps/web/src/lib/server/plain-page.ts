const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

type PlainPageOptions = {
  title: string;
  paragraphs: string[];
  link?: { href: string; label: string };
  refreshTo?: string;
  status?: number;
  headers?: HeadersInit;
};

/**
 * A standalone HTML response with no app scripts or stylesheets, for pages that
 * must work when the browser can't load the site's assets.
 */
export const plainPage = ({
  title,
  paragraphs,
  link,
  refreshTo,
  status = 200,
  headers,
}: PlainPageOptions) => {
  const html = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
${refreshTo ? `<meta http-equiv="refresh" content="0;url=${escapeHtml(refreshTo)}">` : ""}
<title>${escapeHtml(title)} – Sudbury Rowing Club</title>
<style>
body{margin:0;font:16px/1.5 system-ui,-apple-system,sans-serif;color:#111827;background:#fff}
main{max-width:36rem;margin:6rem auto;padding:0 1rem}
h1{font-size:1.5rem;line-height:1.25}
a{color:#002147}
</style>
</head>
<body>
<main>
<h1>${escapeHtml(title)}</h1>
${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("\n")}
${link ? `<p><a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a></p>` : ""}
</main>
</body>
</html>`;

  const responseHeaders = new Headers(headers);
  responseHeaders.set("Content-Type", "text/html; charset=utf-8");
  responseHeaders.set("Cache-Control", "no-store");

  return new Response(html, { headers: responseHeaders, status });
};
