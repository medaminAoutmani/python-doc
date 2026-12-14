import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pages } from "../docs_src/content.mjs";
import { deepDivePages } from "../docs_src/deep_dive.mjs";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceRoot = path.join(projectRoot, "docs_src");
const outputRoot = path.join(projectRoot, "src", "data_science_exam_guide", "site");
const offlineRoot = path.join(projectRoot, "dist", "offline");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function inlineMarkdown(value) {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function markdownToHtml(markdown) {
  const lines = markdown.replace(/\r/g, "").split("\n");
  const output = [];
  let paragraph = [];
  let list = null;
  const flushParagraph = () => {
    if (paragraph.length) output.push(`<p>${inlineMarkdown(paragraph.join(" "))}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (list) output.push(`</${list}>`);
    list = null;
  };
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    if (!line.trim()) { flushParagraph(); flushList(); continue; }
    if (/^```/.test(line)) {
      flushParagraph(); flushList();
      const language = line.slice(3).trim();
      const code = [];
      index += 1;
      while (index < lines.length && !/^```/.test(lines[index])) code.push(lines[index++]);
      output.push(`<pre><code${language ? ` class="language-${escapeHtml(language)}"` : ""}>${escapeHtml(code.join("\n"))}</code></pre>`);
      continue;
    }
    const heading = line.match(/^(#{1,4})\s+(.+)$/);
    if (heading) {
      flushParagraph(); flushList();
      const level = heading[1].length;
      output.push(`<h${level}>${inlineMarkdown(heading[2])}</h${level}>`);
      continue;
    }
    if (/^\|/.test(line) && /^\|?\s*:?-{3,}/.test(lines[index + 1] || "")) {
      flushParagraph(); flushList();
      const cells = (row) => row.replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
      const headers = cells(line);
      index += 2;
      const rows = [];
      while (index < lines.length && /^\|/.test(lines[index])) rows.push(cells(lines[index++]));
      index -= 1;
      output.push(`<div class="table-scroll"><table><thead><tr>${headers.map((cell) => `<th>${inlineMarkdown(cell)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${headers.map((_, cell) => `<td>${inlineMarkdown(row[cell] || "")}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    const unordered = line.match(/^\s*[-*+]\s+(.+)$/);
    const ordered = line.match(/^\s*\d+[.)]\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph();
      const nextList = unordered ? "ul" : "ol";
      if (list !== nextList) { flushList(); output.push(`<${nextList}>`); list = nextList; }
      output.push(`<li>${inlineMarkdown((unordered || ordered)[1])}</li>`);
      continue;
    }
    flushList();
    paragraph.push(line.trim());
  }
  flushParagraph(); flushList();
  return output.join("\n");
}

function textFromHtml(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, " ").trim();
}

function makeZip(entries) {
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let value = n;
    for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    crcTable[n] = value >>> 0;
  }
  const crc32 = (buffer) => {
    let crc = 0xffffffff;
    for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  };
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const [name, rawContent] of entries) {
    const filename = Buffer.from(name, "utf8");
    const content = Buffer.isBuffer(rawContent) ? rawContent : Buffer.from(rawContent, "utf8");
    const crc = crc32(content);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(0, 10); local.writeUInt16LE(0x21, 12);
    local.writeUInt32LE(crc, 14); local.writeUInt32LE(content.length, 18); local.writeUInt32LE(content.length, 22);
    local.writeUInt16LE(filename.length, 26); local.writeUInt16LE(0, 28);
    localParts.push(local, filename, content);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4); central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8); central.writeUInt16LE(0, 10);
    central.writeUInt16LE(0, 12); central.writeUInt16LE(0x21, 14);
    central.writeUInt32LE(crc, 16); central.writeUInt32LE(content.length, 20); central.writeUInt32LE(content.length, 24);
    central.writeUInt16LE(filename.length, 28); central.writeUInt16LE(0, 30); central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34); central.writeUInt16LE(0, 36); central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    centralParts.push(central, filename);
    offset += local.length + filename.length + content.length;
  }
  const centralDirectory = Buffer.concat(centralParts);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4); end.writeUInt16LE(0, 6);
  end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(centralDirectory.length, 12); end.writeUInt32LE(offset, 16); end.writeUInt16LE(0, 20);
  return Buffer.concat([...localParts, centralDirectory, end]);
}

const references = new Set(["TRACEABILITY_MATRIX.md", "PHASE1_SOURCE_INVENTORY.md"]);
const sourceDocs = [
  {
    id: "traceability", group: "Sources", title: "Topic-to-source traceability", shortTitle: "Traceability",
    summary: "Maps each guide topic to the workshop PDF and page evidence used to support it.",
    kicker: "SOURCE DOCUMENT", status: "draft", html: markdownToHtml(await readFile(path.join(projectRoot, "TRACEABILITY_MATRIX.md"), "utf8")),
  },
  {
    id: "source-inventory", group: "Sources", title: "Source PDF inventory", shortTitle: "Source inventory",
    summary: "Lists the supplied PDFs, their scope, and companion materials that were not present.",
    kicker: "SOURCE DOCUMENT", status: "draft", html: markdownToHtml(await readFile(path.join(projectRoot, "PHASE1_SOURCE_INVENTORY.md"), "utf8")),
  },
  {
    id: "code-coverage", group: "Sources", title: "Python example coverage audit", shortTitle: "Code coverage",
    summary: "A conservative method-by-method audit of runnable Python examples, outputs, testing, and source evidence.",
    kicker: "SOURCE DOCUMENT", status: "draft", html: markdownToHtml(await readFile(path.join(projectRoot, "CODE_EXAMPLE_COVERAGE.md"), "utf8")),
  },
];
const allPages = [...pages, ...deepDivePages, ...sourceDocs];

function checkPages(staticFiles) {
  const ids = new Set();
  const anchorsByPage = new Map();
  for (const page of allPages) {
    if (!page.id || !page.title || !page.html) throw new Error("Every page needs id, title, and html.");
    if (ids.has(page.id)) throw new Error(`Duplicate page id: ${page.id}`);
    ids.add(page.id);
    const anchors = new Set();
    for (const match of page.html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)) {
      if (anchors.has(match[1])) throw new Error(`Duplicate anchor '${match[1]}' on page ${page.id}.`);
      anchors.add(match[1]);
    }
    anchorsByPage.set(page.id, anchors);
    for (const match of page.html.matchAll(/<code\b[^>]*\bclass\s*=\s*["'][^"']*\blanguage-python\b[^"']*["'][^>]*>([\s\S]*?)<\/code>/gi)) {
      if (/\b(?:from|import)\s+(?:data_science_exam_guide|docs_src|tools)(?:\.|\s|$)/i.test(match[1])) {
        throw new Error(`Private project import found in Python example on page ${page.id}.`);
      }
      if (/^\s*from\s+\.+[\w.]*\s+import\b/m.test(match[1])) {
        throw new Error(`Relative import found in Python example on page ${page.id}.`);
      }
    }
    if (/\b(?:src|href)\s*=\s*["']https?:\/\//i.test(page.html)) throw new Error(`Remote resource found in page ${page.id}.`);
  }
  for (const page of allPages) {
    for (const match of page.html.matchAll(/\bhref\s*=\s*["']#\/([^"']+)["']/gi)) {
      const [route, query = ""] = match[1].split("?");
      const target = decodeURIComponent(route);
      if (!ids.has(target)) throw new Error(`Broken route '#/${target}' in page ${page.id}.`);
      const section = new URLSearchParams(query).get("section");
      if (section && !anchorsByPage.get(target).has(section)) throw new Error(`Broken section '#/${target}?section=${section}' in page ${page.id}.`);
    }
  }
  if (allPages.length < 20) throw new Error("The complete topic guide should include at least 20 navigable pages.");
  for (const file of ["site-template.html", "site.css", "site.js"]) {
    if (/\b(?:src|href)\s*=\s*["']https?:\/\//i.test(staticFiles.get(file))) throw new Error(`Remote resource found in ${file}.`);
  }
  if (!ids.has("home")) throw new Error("The site needs a home page with id 'home'.");
}

const sourceFiles = new Map();
for (const file of ["site-template.html", "site.css", "site.js"]) sourceFiles.set(file, await readFile(path.join(sourceRoot, file), "utf8"));
checkPages(sourceFiles);
for (const page of allPages) {
  for (const match of page.html.matchAll(/\bhref\s*=\s*["']([^"']+)["']/gi)) {
    const reference = match[1];
    if (reference.startsWith("#/") || reference.startsWith("#") || /^(?:mailto:|tel:)/i.test(reference)) continue;
    if (/^[a-z]+:/i.test(reference)) throw new Error(`Non-local link found in page ${page.id}: ${reference}`);
    const relativePath = reference.split(/[?#]/, 1)[0];
    if (relativePath && !references.has(relativePath)) throw new Error(`Unbundled local link found in page ${page.id}: ${reference}`);
  }
}

const searchIndex = allPages.map((page) => ({ id: page.id, title: page.title, summary: page.summary || "", text: textFromHtml(page.html) }));
const safeJson = (value) => JSON.stringify(value).replace(/[<>&\u2028\u2029]/g, (char) => ({
  "<": "\\u003c", ">": "\\u003e", "&": "\\u0026", "\u2028": "\\u2028", "\u2029": "\\u2029",
})[char]);
const standaloneHtml = sourceFiles.get("site-template.html")
  .replace("__GUIDE_CSS__", sourceFiles.get("site.css").replace(/<\/style/gi, "<\\/style"))
  .replace("__GUIDE_PAGES_JSON__", safeJson(allPages))
  .replace("__GUIDE_SEARCH_JSON__", safeJson(searchIndex))
  .replace("__GUIDE_JS__", sourceFiles.get("site.js").replace(/<\/script/gi, "<\\/script"));
if (/__GUIDE_[A-Z_]+__/.test(standaloneHtml)) throw new Error("Standalone HTML still contains an unfilled build placeholder.");
const remotePattern = /(?:src|href)\s*=\s*["']https?:\/\/|url\(\s*["']?https?:\/\//i;
const fileDependencyPattern = /<(?:script|link|img|iframe|source|video|audio)\b[^>]*\b(?:src|href)\s*=/i;
const pageDataMatch = standaloneHtml.match(/<script\s+id="guide-pages-data"\s+type="application\/json">([\s\S]*?)<\/script>/i);
const searchDataMatch = standaloneHtml.match(/<script\s+id="guide-search-data"\s+type="application\/json">([\s\S]*?)<\/script>/i);
const inlineCss = [...standaloneHtml.matchAll(/<style>([\s\S]*?)<\/style>/gi)].map((match) => match[1]).join("\n");
if (!pageDataMatch || !searchDataMatch) throw new Error("Embedded page or search data block is missing.");
const embeddedPages = JSON.parse(pageDataMatch[1]);
const embeddedSearch = JSON.parse(searchDataMatch[1]);
if (embeddedPages.length !== allPages.length || embeddedSearch.length !== allPages.length) {
  throw new Error("Embedded page and search data are incomplete.");
}
if (remotePattern.test(standaloneHtml) || fileDependencyPattern.test(standaloneHtml)
  || /<script\b[^>]*\btype\s*=\s*["']module/i.test(standaloneHtml)
  || /\bfetch\s*\(|\bXMLHttpRequest\b/i.test(standaloneHtml)
  || /url\(\s*["']?(?:https?:|\/\/)/i.test(inlineCss)
  || /url\(\s*(?!["']?data:|["']?#)/i.test(inlineCss)) {
  throw new Error("Standalone HTML has a runtime dependency that does not work from file://.");
}

await mkdir(path.join(outputRoot, "assets"), { recursive: true });
await writeFile(path.join(outputRoot, "index.html"), standaloneHtml, "utf8");
await copyFile(path.join(sourceRoot, "site.css"), path.join(outputRoot, "assets", "site.css"));
await copyFile(path.join(sourceRoot, "site.js"), path.join(outputRoot, "assets", "site.js"));
for (const file of references) await copyFile(path.join(projectRoot, file), path.join(outputRoot, file));
await writeFile(path.join(outputRoot, "pages.json"), JSON.stringify(allPages, null, 2), "utf8");
await writeFile(path.join(outputRoot, "search-index.json"), JSON.stringify(searchIndex), "utf8");

await mkdir(offlineRoot, { recursive: true });
await writeFile(path.join(offlineRoot, "index.html"), standaloneHtml, "utf8");
const firstReadme = `DATA SCIENCE EXAM GUIDE — OFFLINE EDITION\n\nExtract the ZIP and double-click index.html. No Python, pip, terminal, installation or internet connection is required.\n\nSTART HERE\n1. Extract this ZIP to a folder.\n2. Double-click index.html.\n\nThe guide opens directly in your browser. It needs no local server or Node.js. Search, navigation, themes, equations, examples, and quizzes are included in the single HTML file.\n\nFor code examples, use the Copy button. If the browser blocks clipboard access for a local file, the code is selected so you can press Ctrl+C. Python packages mentioned in examples (such as pandas or scikit-learn) are needed only if you choose to run those examples in your own Python environment.\n\nThis package is an offline study reference. See SOURCES_AND_ATTRIBUTION.txt for source details and limitations.\n`;
const attribution = `DATA SCIENCE EXAM GUIDE — SOURCES AND ATTRIBUTION\n\nThe guide was prepared from the eight PDF references supplied in the project folder. Seven workshop PDFs are the academic sources; the roadmap is used to organize the study path and is not treated as evidence for claims attributed to a workshop. The interactive guide includes topic level citations and a searchable traceability matrix.\n\nWORKSHOP SOURCES\n- atelier-stats-python-r.pdf — Atelier 1, statistics and sampling.\n- atelier-encodage-python-r.pdf — Atelier 2, transformations, encoding, and feature engineering.\n- atelier-manquantes-python-r.pdf — Atelier 3, missing data.\n- atelier-imputation-python-r.pdf — Atelier 4, advanced imputation.\n- atelier-regression-python-r.pdf — Atelier 5, regression.\n- atelier-classification.pdf — Atelier 6, classification.\n- atelier-clustering.pdf — Atelier 7, clustering.\n\nORGANIZATIONAL REFERENCE\n- Roadmap_Complete_KDD_Python_7_Ateliers_ENSAM_FINAL.pdf — used to organize the seven topics into a KDD sequence; it does not replace workshop page evidence.\n\nSOURCE LIMITS\nThe workshop PDFs refer to companion CSV files that were not present in the project folder. The guide does not claim to reproduce the workshops' dataset specific numerical results. Synthetic examples are supplementary, reproducible teaching data and are labeled as Python complements or good practices. Methods added beyond the source evidence are marked in the guide. Read the built in Traceability and Source inventory chapters for page level mapping and companion data details.\n\nThe package is provided for offline educational study. Course derived prose and figures retain their respective source attribution; public redistribution permission should be confirmed with the rights holder before republication.\n`;
await writeFile(path.join(offlineRoot, "README_FIRST.txt"), firstReadme, "utf8");
await writeFile(path.join(offlineRoot, "SOURCES_AND_ATTRIBUTION.txt"), attribution, "utf8");
await writeFile(path.join(projectRoot, "README_FIRST.txt"), firstReadme, "utf8");
await writeFile(path.join(projectRoot, "SOURCES_AND_ATTRIBUTION.txt"), attribution, "utf8");
const zip = makeZip([
  ["index.html", standaloneHtml],
  ["README_FIRST.txt", firstReadme],
  ["SOURCES_AND_ATTRIBUTION.txt", attribution],
]);
await writeFile(path.join(projectRoot, "dist", "data-science-exam-guide-offline.zip"), zip);

console.log(`Built ${allPages.length} offline documentation pages in ${path.relative(projectRoot, outputRoot)}.`);
console.log(`Built self-contained file:// edition in ${path.relative(projectRoot, offlineRoot)} and dist/data-science-exam-guide-offline.zip.`);
