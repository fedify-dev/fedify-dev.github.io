import type { APIRoute } from "astro";
import { languages, pages, pagePath } from "../content/site";

export const GET: APIRoute = ({ site }) => {
  const entries = languages.flatMap((language) =>
    pages.map((page) => `  <url><loc>${new URL(pagePath(language, page), site)}</loc></url>`),
  );
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
