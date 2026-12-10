#!/usr/bin/env node
/**
 * Fast, non-hanging news screenshot capture using Remotion's bundled chrome-headless-shell via CDP.
 * Never uses raw `--screenshot` (which hangs on news ad/analytics scripts).
 *
 * Usage:
 *   node scripts/capture-news.mjs <url> <output.png> [width] [height]
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [, , url, outPath, widthArg = "1280", heightArg = "900"] = process.argv;
if (!url || !outPath) {
  console.error("Usage: node scripts/capture-news.mjs <url> <output.png> [width] [height]");
  process.exit(1);
}

const width = Number(widthArg);
const height = Number(heightArg);

function findChrome() {
  const root = path.resolve("node_modules/.remotion");
  if (fs.existsSync(root)) {
    const stack = [root];
    while (stack.length) {
      const dir = stack.pop();
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) stack.push(full);
        else if (entry.name === "chrome-headless-shell" || entry.name === "chrome-headless-shell.exe") return full;
      }
    }
  }
  const candidates = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    path.join(os.homedir(), "AppData\\Local\\Google\\Chrome\\Application\\chrome.exe"),
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  ];
  for (const bin of candidates) {
    if (fs.existsSync(bin)) return bin;
  }
  throw new Error("No chrome-headless-shell or Google Chrome binary found.");
}

const chromeBin = findChrome();
const port = 9220 + Math.floor(Math.random() * 500);
const userDataDir = path.join(os.tmpdir(), `aguud-news-cap-${process.pid}`);

const proc = spawn(
  chromeBin,
  [
    "--headless",
    "--no-sandbox",
    "--disable-gpu",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    `--window-size=${width},${height}`,
    "about:blank",
  ],
  { stdio: "ignore" }
);

const cleanup = () => {
  try {
    proc.kill("SIGKILL");
  } catch {}
  try {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  } catch {}
};

// Hard 20s ceiling so this script can NEVER hang
const hardTimer = setTimeout(() => {
  console.error("Timed out after 20s capturing news screenshot.");
  cleanup();
  process.exit(1);
}, 20000);

async function waitForWsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await res.json();
      const page = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("Could not connect to CDP target.");
}

function createCdp(ws) {
  let id = 0;
  const pending = new Map();
  const listeners = new Map();

  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data.toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    } else if (msg.method && listeners.has(msg.method)) {
      for (const fn of listeners.get(msg.method)) fn(msg.params);
    }
  });

  return {
    send(method, params = {}) {
      return new Promise((resolve, reject) => {
        const callId = ++id;
        pending.set(callId, { resolve, reject });
        ws.send(JSON.stringify({ id: callId, method, params }));
      });
    },
    once(method, timeoutMs = 8000) {
      return new Promise((resolve) => {
        const timer = setTimeout(resolve, timeoutMs);
        const set = listeners.get(method) ?? new Set();
        const handler = (params) => {
          clearTimeout(timer);
          set.delete(handler);
          resolve(params);
        };
        set.add(handler);
        listeners.set(method, set);
      });
    },
  };
}

try {
  const wsUrl = await waitForWsUrl();
  const ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res, { once: true });
    ws.addEventListener("error", rej, { once: true });
  });

  const cdp = createCdp(ws);
  await cdp.send("Page.enable");
  await cdp.send("Network.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 2,
    mobile: false,
  });

  // Block heavy ad/tracker hosts so news pages settle fast
  await cdp.send("Network.setBlockedURLs", {
    urls: [
      "*doubleclick.net*",
      "*googlesyndication.com*",
      "*googletagmanager.com*",
      "*google-analytics.com*",
      "*facebook.net*",
      "*taboola.com*",
      "*outbrain.com*",
      "*mgid.com*",
      "*adnxs.com*",
      "*criteo.com*",
    ],
  });

  const domReady = cdp.once("Page.domContentEventFired", 9000);
  await cdp.send("Page.navigate", { url });
  await domReady;

  // Give hero cover image ~2.5s to paint
  await new Promise((r) => setTimeout(r, 2500));

  // Dismiss sticky banners/popups, un-stick navbar so it never covers h1, and compute clean article clip
  const { result: clipEval } = await cdp.send("Runtime.evaluate", {
    returnByValue: true,
    expression: `(() => {
      // Hide ads, iframes, sidebars, floating buttons
      const hideSel = '[class*="ads"], [id*="ads"], [class*="popup"], [class*="modal"], [class*="cookie"], iframe, aside, [class*="sidebar"], [class*="back-to-top"], [class*="scroll-top"]';
      document.querySelectorAll(hideSel).forEach(el => {
        el.style.display = 'none';
      });
      // Un-stick fixed headers so they don't overlap the article headline
      document.querySelectorAll('header, nav, [class*="header"], [class*="navbar"]').forEach(el => {
        const s = getComputedStyle(el);
        if (s.position === 'fixed' || s.position === 'sticky') {
          el.style.position = 'static';
        }
      });

      const h1 = document.querySelector('h1');
      if (!h1) return null;

      // Find the article container holding h1 + main cover image
      let container = h1.parentElement;
      while (container && container.tagName !== 'BODY') {
        const img = container.querySelector('img');
        if (img && img.getBoundingClientRect().width > 350) break;
        container = container.parentElement;
      }
      const h1Rect = h1.getBoundingClientRect();
      const img = (container || document).querySelector('article img, figure img, .post-image img, img');
      let bottomY = h1Rect.bottom + 520;
      let clipX = Math.max(0, h1Rect.left - 24);
      let clipW = Math.min(window.innerWidth - clipX, Math.max(h1Rect.width + 48, 660));
      if (img) {
        const ir = img.getBoundingClientRect();
        if (ir.width > 300) {
          bottomY = Math.max(bottomY, ir.bottom + 76);
          clipX = Math.max(0, Math.min(clipX, ir.left - 24));
          clipW = Math.min(window.innerWidth - clipX, Math.max(clipW, ir.right - clipX + 24));
        }
      }
      const topY = Math.max(0, h1Rect.top - 90);
      window.scrollTo(0, 0);
      return {
        x: Math.round(clipX),
        y: Math.round(topY + window.scrollY),
        width: Math.round(clipW),
        height: Math.round(Math.min(920, bottomY - topY)),
        scale: 1,
      };
    })()`,
  });

  await new Promise((r) => setTimeout(r, 350));

  const shotParams = {
    format: "png",
    fromSurface: true,
    ...(clipEval?.value ? { clip: clipEval.value } : {}),
  };
  const { data } = await cdp.send("Page.captureScreenshot", shotParams);

  fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
  fs.writeFileSync(outPath, Buffer.from(data, "base64"));
  const dims = clipEval?.value
    ? `${clipEval.value.width * 2}x${clipEval.value.height * 2}px`
    : `${width * 2}x${height * 2}px`;
  console.log(`Saved ${outPath} (${dims})`);
  ws.close();
} finally {
  clearTimeout(hardTimer);
  cleanup();
}
