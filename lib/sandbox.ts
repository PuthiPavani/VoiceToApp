const forbidden =
  /<(?:iframe|object|embed|link|base|form)\b|\son\w+\s*=|\b(?:src|href|action)\s*=\s*["']?\s*(?:https?:|\/\/|javascript:)|<script\b[^>]*\bsrc\s*=/i;

export function sanitizeAppHtml(value: string): string {
  let html = value.trim();

  if (html.length < 40 || html.length > 120000) {
    throw new Error("The generated app is outside the allowed size.");
  }

  if (!/^<!doctype html>/i.test(html) || !/<\/html>\s*$/i.test(html)) {
    throw new Error("The app must be a complete HTML document.");
  }

  // Reject unsafe markup before any cleanup so it can never silently execute.
  if (forbidden.test(html)) {
    throw new Error("The generated app references external resources.");
  }

  // Remove meta tags
  html = html.replace(/<meta\b[^>]*>/gi, "");

  // Remove external scripts
  html = html.replace(
    /<script\b[^>]*src\s*=\s*["'][^"']*["'][^>]*>\s*<\/script>/gi,
    ""
  );

  // Remove dangerous tags
  html = html.replace(
    /<(iframe|object|embed|link|base|form)[\s\S]*?<\/\1>/gi,
    ""
  );

  if (forbidden.test(html)) {
    throw new Error(
      "The generated app references external resources."
    );
  }

  return html;
}

export function sandboxDocument(html: string): string {
  const safe = sanitizeAppHtml(html);

  const csp = `
<meta
http-equiv="Content-Security-Policy"
content="
default-src 'none';
style-src 'unsafe-inline';
script-src 'unsafe-inline';
img-src data:;
font-src data:;
">
`;

  return safe.replace(/<head([^>]*)>/i, `<head$1>${csp}`);
}
