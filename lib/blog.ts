import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import MarkdownIt from "markdown-it";

const directory = join(process.cwd(), "content", "blog");
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
});

export function getPosts() {
  const slugs = new Set<string>();
  return readdirSync(directory).filter(file => file.endsWith(".md")).sort().reverse().map(file => {
    const match = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/.exec(file);
    if (!match) throw new Error(`Use YYYY-MM-DD-post-title.md for ${file}`);
    const [, date, slug] = match;
    if (slugs.has(slug)) throw new Error(`Duplicate blog URL for ${file}`);
    slugs.add(slug);

    const source = readFileSync(join(directory, file), "utf8").trim().replace(/\r\n/g, "\n");
    const [heading, intro, ...rest] = source.split(/\n\s*\n/);
    if (!heading.startsWith("# ") || !intro || !rest.length) {
      throw new Error(`${file} needs a # title, a summary and a body separated by blank lines.`);
    }
    const cover = `/blog-covers/${slug}.png`;
    return {
      slug, date, dateLabel: dateFormat.format(new Date(date)), url: `/blog/${slug}/`,
      title: heading.slice(2).trim(), description: intro.replace(/^\*([\s\S]+)\*$/, "$1"),
      minutes: Math.ceil(source.split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length / 220),
      cover: existsSync(join(process.cwd(), "public", cover)) ? cover : null,
      body: rest.join("\n\n"),
    };
  });
}

export type Post = ReturnType<typeof getPosts>[number];

const markdown = new MarkdownIt({ html: false });
markdown.renderer.rules.table_open = () =>
  '<div class="table-scroll" role="region" aria-label="Scrollable table" tabindex="0"><table>\n';
markdown.renderer.rules.table_close = () => "</table></div>\n";

export function renderArticle(body: string) {
  const tokens = markdown.parse(body, {});
  const sections: { id: string; title: string }[] = [];
  for (const [index, token] of tokens.entries()) {
    if (token.type !== "heading_open" || token.tag !== "h2") continue;
    const id = `section-${sections.length + 1}`;
    token.attrSet("id", id);
    const title = tokens[index + 1].content.replace(/^\d+\.\s+/, "");
    if (title === "Sources and publication notes") token.attrSet("class", "post-sources-title");
    sections.push({ id, title });
  }
  return { sections, html: markdown.renderer.render(tokens, markdown.options, {}) };
}
