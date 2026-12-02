import { toHTML } from "@portabletext/to-html";
import { srcSetForImage, urlForImage } from "./sanity.image";

type PortableText = any;

// ── Robust slug from plain text ──────────────────────────────────────────────
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u2014\u2013\u2012\u2010]/g, "-")
    .replace(/[\u2018\u2019\u201c\u201d'"`]/g, "")
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// ── Extract PLAIN text from a block's children array ────────────────────────
function plainText(block: any): string {
  return (block.children ?? [])
    .map((span: any) => span.text ?? "")
    .join("");
}
// ─────────────────────────────────────────────────────────────────────────────

export function portableTextToHtml(content: PortableText) {
  if (!content) return "";

  const idMap = new Map<string, string>();
  const usedIds: Record<string, number> = {};

  for (const block of content) {
    if (block._type !== "block") continue;
    if (!["h1", "h2", "h3", "h4"].includes(block.style)) continue;
    const raw = slugify(plainText(block)) || "heading";
    if (usedIds[raw] === undefined) {
      usedIds[raw] = 0;
      idMap.set(block._key, raw);
    } else {
      usedIds[raw] += 1;
      idMap.set(block._key, `${raw}-${usedIds[raw]}`);
    }
  }

  return toHTML(content, {
    components: {
      block: {
        h1: ({ value, children }: any) => `<h1 id="${idMap.get(value._key) ?? ""}">${children}</h1>`,
        h2: ({ value, children }: any) => `<h2 id="${idMap.get(value._key) ?? ""}">${children}</h2>`,
        h3: ({ value, children }: any) => `<h3 id="${idMap.get(value._key) ?? ""}">${children}</h3>`,
        h4: ({ value, children }: any) => `<h4 id="${idMap.get(value._key) ?? ""}">${children}</h4>`
      },
      marks: {
        link: ({ value, children }: any) => {
          const href = value?.href ?? "";
          const isInternal = typeof href === "string" && href.includes("automationservice.shop");
          const rel = isInternal ? "noopener noreferrer" : "noopener noreferrer nofollow";
          return `<a href="${href}" target="_blank" rel="${rel}">${children}</a>`;
        }
      },
      types: {
        image: ({ value }: any) => {
          // ── Guard: skip images without a valid asset reference ───────────
          // Prevents build crash when Sanity image block has no asset._ref
          if (!value?.asset?._ref && !value?.asset?._id) return "";
          // ─────────────────────────────────────────────────────────────────

          let src: string | null = null;
          try {
            src = urlForImage(value, { width: 1400 });
          } catch {
            return "";
          }
          if (!src) return "";

          const srcSet = srcSetForImage(value, [480, 768, 1024, 1400]);
          const alt = typeof value?.alt === "string" && value.alt.trim() ? value.alt.trim() : "";
          const safeAlt = alt.replaceAll('"', "&quot;");
          return `<figure><img src="${src}"${srcSet ? ` srcset="${srcSet}" sizes="(max-width: 768px) 100vw, 768px"` : ""} alt="${safeAlt}" loading="lazy" decoding="async" /></figure>`;
        },
        table: ({ value }: any) => {
          const caption = value?.caption ?? "";
          const headerRow: string[] = Array.isArray(value?.headerRow) ? value.headerRow : [];
          const rows: { cells: string[] }[] = Array.isArray(value?.rows) ? value.rows : [];
          const captionHtml = caption ? `<caption class="mb-2 text-sm font-semibold text-slate-700">${caption}</caption>` : "";
          const theadHtml = headerRow.length ? `<thead><tr>${headerRow.map((h) => `<th>${h}</th>`).join("")}</tr></thead>` : "";
          const tbodyHtml = rows.length
            ? `<tbody>${rows.map((row) => {
                const cells = Array.isArray(row?.cells) ? row.cells : [];
                return `<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`;
              }).join("")}</tbody>`
            : "";
          return `<div class="overflow-x-auto my-6"><table class="w-full border-collapse text-sm">${captionHtml}${theadHtml}${tbodyHtml}</table></div>`;
        },
        rawHtml: ({ value }: any) => {
          const code = typeof value?.code === "string" ? value.code : "";
          if (!code.trim()) return "";
          const wrapped = code.replace(/<table/g, '<div class="overflow-x-auto my-4"><table').replace(/<\/table>/g, '</table></div>');
          return wrapped;
        }
      }
    }
  });
}

// ── Extract H2/H3 for TOC ────────────────────────────────────────────────────
export type TocItem = {
  id: string;
  text: string;
  level: number;
  children: TocItem[];
};

export function extractToc(content: PortableText): TocItem[] {
  if (!Array.isArray(content)) return [];

  const idMap = new Map<string, string>();
  const usedIds: Record<string, number> = {};

  for (const block of content) {
    if (block._type !== "block") continue;
    if (!["h1", "h2", "h3", "h4"].includes(block.style)) continue;
    const raw = slugify(plainText(block)) || "heading";
    if (usedIds[raw] === undefined) {
      usedIds[raw] = 0;
      idMap.set(block._key, raw);
    } else {
      usedIds[raw] += 1;
      idMap.set(block._key, `${raw}-${usedIds[raw]}`);
    }
  }

  const tree: TocItem[] = [];
  let currentH2: TocItem | null = null;

  for (const block of content) {
    if (block._type !== "block") continue;
    if (!["h2", "h3"].includes(block.style)) continue;

    const id = idMap.get(block._key) ?? "";
    const text = plainText(block);
    if (!text.trim()) continue;

    if (block.style === "h2") {
      currentH2 = { id, text, level: 2, children: [] };
      tree.push(currentH2);
    } else if (block.style === "h3" && currentH2) {
      currentH2.children.push({ id, text, level: 3, children: [] });
    }
  }

  return tree;
}