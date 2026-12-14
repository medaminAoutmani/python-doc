// Direct file:// verification. Start Edge/Chrome with a DevTools port, then pass the HTML path.
import path from "node:path";
import { pathToFileURL } from "node:url";
import { writeFile } from "node:fs/promises";

const htmlPath = path.resolve(process.argv[2] || "dist/offline/index.html");
const debugPort = process.argv[3] || "9234";
const screenshotPath = process.argv[4] && path.resolve(process.argv[4]);
const fileUrl = pathToFileURL(htmlPath).href;
const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
const target = targets.find((item) => item.type === "page" && (item.url === "about:blank" || item.url === fileUrl));
if (!target) throw new Error(`No page target on DevTools port ${debugPort}.`);

const socket = new WebSocket(target.webSocketDebuggerUrl);
const pending = new Map();
const handlers = new Map();
const requests = [];
const exceptions = [];
let nextId = 0;
socket.addEventListener("message", (event) => {
  const message = JSON.parse(String(event.data));
  if (message.id) {
    const call = pending.get(message.id);
    if (!call) { console.log("Unmatched CDP response", JSON.stringify(message)); return; }
    pending.delete(message.id);
    if (message.error) call.reject(new Error(message.error.message));
    else call.resolve(message.result || {});
    return;
  }
  if (message.method === "Network.requestWillBeSent") requests.push(message.params.request.url);
  if (message.method === "Runtime.exceptionThrown") exceptions.push(message.params.exceptionDetails.text);
  for (const handler of handlers.get(message.method) || []) handler(message.params);
});
function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`Timed out waiting for Chromium DevTools response to ${method}.`));
    }, 8000);
    pending.set(id, {
      resolve: (value) => { clearTimeout(timer); resolve(value); },
      reject: (error) => { clearTimeout(timer); reject(error); },
    });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
  return result.result?.value;
}
const wait = (ms = 30) => new Promise((resolve) => setTimeout(resolve, ms));

await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});
console.log("CDP connected");
console.log("Enabling Page domain");
await send("Page.enable");
console.log("Page domain enabled");
await send("Runtime.enable");
console.log("Runtime domain enabled");
await send("Network.enable");
await send("Network.setBlockedURLs", { urls: ["http://*", "https://*", "ws://*", "wss://*"] });
await send("Page.navigate", { url: fileUrl });
console.log("Navigated to local file");

let initial;
for (let attempt = 0; attempt < 120; attempt += 1) {
  initial = await evaluate(`({
    title: document.querySelector("#page-title")?.textContent,
    pageCount: document.querySelectorAll(".nav-link").length,
    href: location.href,
    hasEmbeddedPages: Boolean(document.querySelector("#guide-pages-data")?.textContent),
    hasEmbeddedSearch: Boolean(document.querySelector("#guide-search-data")?.textContent),
  })`);
  if (initial?.pageCount) break;
  await wait(35);
}
if (!initial?.pageCount) throw new Error("The guide did not render navigation from file://.");
console.log(`Rendered ${initial.pageCount} navigation routes`);

const routeCheck = await evaluate(`(async () => {
  const pages = JSON.parse(document.querySelector("#guide-pages-data").textContent);
  const failures = [];
  for (const page of pages) {
    location.hash = "#/" + encodeURIComponent(page.id);
    await new Promise((resolve) => setTimeout(resolve, 18));
    if (document.querySelector("#page-title")?.textContent !== page.title) failures.push({ page: page.id, title: document.querySelector("#page-title")?.textContent });
    if (!document.querySelector("#page-content")?.textContent?.trim()) failures.push({ page: page.id, empty: true });
    if (page.status === "draft" && document.querySelector("#draft-banner")?.hidden) failures.push({ page: page.id, missingDraftNotice: true });
    for (const link of document.querySelectorAll("#toc a")) {
      const section = new URLSearchParams(link.getAttribute("href")?.split("?")[1] || "").get("section");
      if (section && !document.getElementById(section)) failures.push({ page: page.id, brokenTocTarget: section });
    }
  }
  return { pageCount: pages.length, failures };
})()`);

const historyCheck = await evaluate(`(async () => {
  const pause = () => new Promise((resolve) => setTimeout(resolve, 35));
  location.hash = "#/home"; await pause();
  location.hash = "#/statistics"; await pause();
  location.hash = "#/inference"; await pause();
  history.back(); await pause();
  const back = location.hash;
  history.forward(); await pause();
  return { back, forward: location.hash };
})()`);
console.log("Checked hash history");

const tocCheck = await evaluate(`(async () => {
  location.hash = "#/statistics";
  await new Promise((resolve) => setTimeout(resolve, 25));
  const link = document.querySelector("#toc a");
  const before = history.length;
  link?.click();
  await new Promise((resolve) => setTimeout(resolve, 35));
  return { clicked: Boolean(link), href: location.hash, route: location.hash.split("?")[0], historyLength: history.length, hadHistory: history.length >= before };
})()`);
console.log("Checked TOC navigation");

const searchCheck = await evaluate(`(async () => {
  const input = document.querySelector("#search-input");
  const cases = [["Fisher", "inference"], ["MICE", "advanced-imputation-methods"],
    ["DBSCAN", "clustering-methods"], ["Nadeau", "model-comparison"],
    ["GroupKFold", "validation-methods"]];
  const checks = [];
  for (const [query, route] of cases) {
    input.value = query;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 20));
    checks.push({ query, route, found: [...document.querySelectorAll(".search-result")]
      .some((item) => item.getAttribute("href") === "#/" + route) });
  }
  input.value = "Fisher";
  input.dispatchEvent(new Event("input", { bubbles: true }));
  await new Promise((resolve) => setTimeout(resolve, 20));
  const result = [...document.querySelectorAll(".search-result")].find((item) => item.getAttribute("href") === "#/inference");
  result?.click();
  await new Promise((resolve) => setTimeout(resolve, 25));
  return { checks, foundInference: Boolean(result), navigated: document.querySelector("#page-title")?.textContent === "Inference, tests, and sample size" };
})()`);
console.log("Checked search");

const themeCheck = await evaluate(`(() => {
  Object.defineProperty(window, "localStorage", { configurable: true, get() { throw new DOMException("blocked", "SecurityError"); } });
  document.documentElement.dataset.theme = "light";
  document.querySelector("#theme-toggle").click();
  return document.documentElement.dataset.theme;
})()`);

const copyCheck = await evaluate(`(async () => {
  location.hash = "#/inference";
  await new Promise((resolve) => setTimeout(resolve, 20));
  const button = document.querySelector("pre .copy-code");
  const code = document.querySelector("pre code")?.textContent;
  let copied = "";
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async (value) => { copied = value; } } });
  button?.click(); await new Promise((resolve) => setTimeout(resolve, 15));
  const copySucceeded = copied === code && button.textContent === "Copied";
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("permission denied"); } } });
  button?.click(); await new Promise((resolve) => setTimeout(resolve, 15));
  return { copySucceeded, fallbackSelected: window.getSelection()?.toString() === code, fallbackMessage: button?.textContent };
})()`);
console.log("Checked copy fallback");

const featureCheck = await evaluate(`(async () => {
  location.hash = "#/statistics";
  await new Promise((resolve) => setTimeout(resolve, 20));
  const math = document.querySelector("#page-content math")?.getBoundingClientRect();
  location.hash = "#/traceability";
  await new Promise((resolve) => setTimeout(resolve, 20));
  const tableRows = document.querySelectorAll("#page-content table tbody tr").length;
  location.hash = "#/pipeline";
  await new Promise((resolve) => setTimeout(resolve, 20));
  const codeVisible = document.querySelectorAll("#page-content pre code").length > 0;
  const syntaxHighlighted = document.querySelectorAll("#page-content pre code .token-keyword").length > 0;
  location.hash = "#/home";
  await new Promise((resolve) => setTimeout(resolve, 20));
  const svg = document.querySelector("#page-content svg")?.getBoundingClientRect();
  return { mathVisible: Boolean(math && math.width > 0 && math.height > 0),
    svgVisible: Boolean(svg && svg.width > 0 && svg.height > 0), tableRows, codeVisible, syntaxHighlighted };
})()`);

await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
const responsiveCheck = await evaluate(`(async () => {
  const button = document.querySelector("#menu-toggle"); button.click();
  const opens = document.querySelector("#sidebar").classList.contains("open") && button.getAttribute("aria-expanded") === "true";
  button.click();
  location.hash = "#/code-coverage";
  await new Promise((resolve) => setTimeout(resolve, 30));
  return { width: innerWidth, documentWidth: document.documentElement.scrollWidth, opens,
    closes: !document.querySelector("#sidebar").classList.contains("open") };
})()`);
await send("Emulation.clearDeviceMetricsOverride");

let screenshotWritten = null;
if (screenshotPath) {
  const screenshot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await writeFile(screenshotPath, Buffer.from(screenshot.data, "base64"));
  screenshotWritten = screenshotPath;
}

const externalRequests = requests.filter((url) => /^(?:https?|wss?):\/\//i.test(url));
const unexpectedFileRequests = requests.filter((url) => url.startsWith("file:") && url !== fileUrl);
const results = { fileUrl, initial, routeCheck, historyCheck, tocCheck, searchCheck, themeCheck, copyCheck, featureCheck, responsiveCheck, externalRequests, unexpectedFileRequests, exceptions, screenshotWritten };
console.log(JSON.stringify(results, null, 2));
socket.close();
if (routeCheck.failures.length || !historyCheck.back.startsWith("#/statistics") || !historyCheck.forward.startsWith("#/inference")
  || !tocCheck.clicked || !tocCheck.href.includes("?section=") || !searchCheck.foundInference || !searchCheck.navigated
  || searchCheck.checks.some((check) => !check.found)
  || themeCheck !== "dark" || !copyCheck.copySucceeded || !copyCheck.fallbackSelected
  || !featureCheck.mathVisible || !featureCheck.svgVisible || !featureCheck.tableRows || !featureCheck.codeVisible
  || !featureCheck.syntaxHighlighted || !responsiveCheck.opens || !responsiveCheck.closes
  || responsiveCheck.documentWidth > responsiveCheck.width + 1 || externalRequests.length
  || unexpectedFileRequests.length || exceptions.length) process.exitCode = 1;
