// Optional Chromium DevTools check for a guide server started locally.

const baseUrl = process.argv[2] || "http://127.0.0.1:8791/";
const debugPort = process.argv[3] || "9233";
const screenshotPath = process.argv[4];
const screenshotPage = process.argv[5] || "home";
const origin = new URL(baseUrl).origin;

const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
const target = targets.find((item) => item.type === "page"
  && (item.url === "about:blank" || item.url.startsWith(origin)));
if (!target) throw new Error("No compatible Chromium page target was found on the DevTools port.");

const socket = new WebSocket(target.webSocketDebuggerUrl);
const pending = new Map();
const eventHandlers = new Map();
const observedRequests = [];
let nextId = 0;

socket.addEventListener("message", (event) => {
  const message = JSON.parse(String(event.data));
  if (message.id) {
    const operation = pending.get(message.id);
    if (!operation) return;
    pending.delete(message.id);
    if (message.error) operation.reject(new Error(message.error.message));
    else operation.resolve(message.result || {});
    return;
  }
  if (message.method === "Network.requestWillBeSent") {
    observedRequests.push(message.params.request.url);
  }
  for (const handler of eventHandlers.get(message.method) || []) handler(message.params);
});

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const response = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  });
  if (response.exceptionDetails) {
    throw new Error(response.exceptionDetails.exception?.description || response.exceptionDetails.text);
  }
  return response.result?.value;
}

await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});
await send("Page.enable");
await send("Runtime.enable");
await send("Network.enable");
await send("Page.navigate", { url: baseUrl });

let initial;
for (let attempt = 0; attempt < 100; attempt += 1) {
  initial = await evaluate(`({
    title: document.querySelector("#page-title")?.textContent,
    pageCount: document.querySelectorAll(".nav-link").length,
  })`);
  if (initial?.pageCount) break;
  await new Promise((resolve) => setTimeout(resolve, 40));
}
if (!initial?.pageCount) throw new Error("The guide did not render its local navigation.");

const routeCheck = await evaluate(`(async () => {
  const pages = await fetch("pages.json").then((response) => response.json());
  const failures = [];
  for (const page of pages) {
    location.hash = "#/" + encodeURIComponent(page.id);
    await new Promise((resolve) => setTimeout(resolve, 12));
    const title = document.querySelector("#page-title")?.textContent;
    if (title !== page.title) failures.push({ page: page.id, expected: page.title, actual: title });
    if (!document.querySelector("#page-content")?.textContent?.trim()) failures.push({ page: page.id, empty: true });
    const draftHidden = document.querySelector("#draft-banner")?.hidden;
    if (page.status === "draft" && draftHidden) failures.push({ page: page.id, missingDraftNotice: true });
    for (const link of document.querySelectorAll("#toc a")) {
      const section = new URLSearchParams(link.getAttribute("href")?.split("?")[1] || "").get("section");
      if (section && !document.getElementById(section)) failures.push({ page: page.id, brokenTocTarget: section });
    }
  }
  return { pageCount: pages.length, failures };
})()`);

const searchCheck = await evaluate(`(async () => {
  const input = document.querySelector("#search-input");
  input.value = "Fisher";
  input.dispatchEvent(new Event("input", { bubbles: true }));
  await new Promise((resolve) => setTimeout(resolve, 25));
  const links = [...document.querySelectorAll(".search-result")];
  const result = links.find((link) => link.getAttribute("href") === "#/inference");
  result?.click();
  await new Promise((resolve) => setTimeout(resolve, 15));
  return {
    foundInference: Boolean(result),
    navigatedToInference: document.querySelector("#page-title")?.textContent === "Inference, tests, and sample size",
  };
})()`);

const themeCheck = await evaluate(`(() => {
  document.documentElement.dataset.theme = "light";
  document.querySelector("#theme-toggle").click();
  return document.documentElement.dataset.theme;
})()`);

const copyCheck = await evaluate(`(async () => {
  location.hash = "#/inference";
  await new Promise((resolve) => setTimeout(resolve, 15));
  const button = document.querySelector("pre .copy-code");
  const code = document.querySelector("pre code")?.textContent;
  let copied = "";
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: async (text) => { copied = text; } },
  });
  button.click();
  await new Promise((resolve) => setTimeout(resolve, 15));
  const copySucceeded = copied === code && button.textContent === "Copied";
  Object.defineProperty(navigator, "clipboard", {
    configurable: true,
    value: { writeText: async () => { throw new Error("permission denied"); } },
  });
  button.click();
  await new Promise((resolve) => setTimeout(resolve, 15));
  return {
    copySucceeded,
    fallbackSelectedCode: window.getSelection()?.toString() === code,
    fallbackMessage: button.textContent,
  };
})()`);

const mathCheck = await evaluate(`(async () => {
  location.hash = "#/statistics";
  await new Promise((resolve) => setTimeout(resolve, 15));
  const math = document.querySelector("#page-content math");
  const box = math?.getBoundingClientRect();
  return { present: Boolean(math), width: box?.width || 0, height: box?.height || 0 };
})()`);

await send("Emulation.setDeviceMetricsOverride", {
  width: 390, height: 844, deviceScaleFactor: 1, mobile: true,
});
const responsiveCheck = await evaluate(`(() => {
  const button = document.querySelector("#menu-toggle");
  button.click();
  const opened = document.querySelector("#sidebar").classList.contains("open")
    && button.getAttribute("aria-expanded") === "true";
  button.click();
  const closed = !document.querySelector("#sidebar").classList.contains("open")
    && button.getAttribute("aria-expanded") === "false";
  return {
    viewportWidth: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    mainWidth: document.querySelector("main")?.getBoundingClientRect().width,
    sidebarPosition: getComputedStyle(document.querySelector("#sidebar")).position,
    menuOpens: opened,
    menuCloses: closed,
  };
})()`);
const mobilePageWidths = await evaluate(`(async () => {
  const pages = [
    "pipeline", "statistics", "transform-decisions", "inference",
    "advanced-imputation-methods", "regression-methods",
    "classification-methods", "clustering-methods",
    "validation-methods", "model-comparison", "project-walkthrough",
  ];
  const measurements = [];
  for (const id of pages) {
    location.hash = "#/" + id;
    await new Promise((resolve) => setTimeout(resolve, 12));
    measurements.push({ id, viewportWidth: innerWidth, documentWidth: document.documentElement.scrollWidth });
  }
  return measurements;
})()`);
await send("Emulation.clearDeviceMetricsOverride");

let screenshotWritten = null;
if (screenshotPath) {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false,
  });
  await evaluate(`(async()=>{location.hash="#/${encodeURIComponent(screenshotPage)}";await new Promise(r=>setTimeout(r,40));return true})()`);
  const screenshot = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  const { writeFile } = await import("node:fs/promises");
  const { resolve } = await import("node:path");
  await writeFile(resolve(screenshotPath), Buffer.from(screenshot.data, "base64"));
  screenshotWritten = resolve(screenshotPath);
  await send("Emulation.clearDeviceMetricsOverride");
}

const externalHttpRequests = observedRequests.filter((url) => {
  try { return new URL(url).protocol.startsWith("http") && new URL(url).origin !== origin; }
  catch { return false; }
});
const results = {
  initial,
  routeCheck,
  searchCheck,
  themeCheck,
  copyCheck,
  mathCheck,
  responsiveCheck,
  mobilePageWidths,
  screenshotWritten,
  externalHttpRequests,
};
console.log(JSON.stringify(results, null, 2));
socket.close();

if (routeCheck.failures.length || !searchCheck.foundInference || !searchCheck.navigatedToInference
  || themeCheck !== "dark" || !copyCheck.copySucceeded || !copyCheck.fallbackSelectedCode
  || !mathCheck.present || mathCheck.width <= 0 || mathCheck.height <= 0
  || responsiveCheck.documentWidth > responsiveCheck.viewportWidth + 1
  || !responsiveCheck.menuOpens || !responsiveCheck.menuCloses
  || mobilePageWidths.some((item) => item.documentWidth > item.viewportWidth + 1)
  || externalHttpRequests.length) {
  process.exitCode = 1;
}
