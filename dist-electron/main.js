import { app as f, ipcMain as d, BrowserWindow as P } from "electron";
import { fileURLToPath as x } from "node:url";
import i from "node:path";
import { randomUUID as E } from "node:crypto";
import m from "node:fs";
const y = i.join(f.getPath("userData"), "speachyy-db.json");
function _() {
  return {
    week: []
  };
}
function w() {
  try {
    if (!m.existsSync(y)) {
      const n = _();
      return m.writeFileSync(y, JSON.stringify(n, null, 2), "utf-8"), n;
    }
    const t = m.readFileSync(y, "utf-8"), e = JSON.parse(t);
    return {
      week: Array.isArray(e.week) ? e.week : []
    };
  } catch (t) {
    return console.error("DB Read Error:", t), _();
  }
}
function k(t) {
  try {
    return m.writeFileSync(y, JSON.stringify(t, null, 2), "utf-8"), !0;
  } catch (e) {
    return console.error("DB Write Error:", e), !1;
  }
}
const h = 15, S = 7, p = () => Array(S).fill(!1), A = (t = /* @__PURE__ */ new Date()) => {
  const e = new Date(t), n = t.getDay();
  return e.setDate(t.getDate() - (n === 0 ? 6 : n - 1)), e.setHours(0, 0, 0, 0), e;
}, b = (t) => {
  const e = A().getTime();
  return t.find((n) => {
    const o = new Date(n.date);
    return o.setHours(0, 0, 0, 0), o.getTime() === e;
  });
}, T = (t) => {
  let e = b(t.week);
  return e || (e = {
    id: E(),
    date: A().toISOString(),
    sentences: []
  }, t.week.push(e)), e;
}, W = (t, e) => {
  var c, l;
  const n = typeof t == "string" ? { text: t } : t, o = n.text.trim();
  if (!o)
    throw new Error("Sentence text cannot be empty");
  const r = (c = n.contextTag) == null ? void 0 : c.trim(), s = (l = n.linkedArticleTitle) == null ? void 0 : l.trim();
  return {
    id: E(),
    slot: e,
    text: o,
    words: o.split(/\s+/),
    ...r ? { contextTag: r } : {},
    ...s ? { linkedArticleTitle: s } : {},
    dailyDots: p(),
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}, u = {
  getAllSentences() {
    return w().week.flatMap((e) => e.sentences);
  },
  getCurrentWeek() {
    const t = w();
    return b(t.week) ?? {
      id: E(),
      date: A().toISOString(),
      sentences: []
    };
  },
  getWeekSlots() {
    const t = this.getCurrentWeek(), e = /* @__PURE__ */ new Map();
    return t.sentences.forEach((n, o) => {
      const r = n.slot || o + 1;
      e.set(r, n);
    }), Array.from({ length: h }, (n, o) => {
      var c;
      const r = o + 1, s = e.get(r);
      return s ? {
        id: s.id,
        slot: r,
        text: s.text,
        contextTag: s.contextTag,
        linkedArticleTitle: s.linkedArticleTitle,
        dailyDots: ((c = s.dailyDots) == null ? void 0 : c.length) === S ? s.dailyDots : p()
      } : {
        slot: r,
        text: null,
        dailyDots: p()
      };
    });
  },
  addSentence(t) {
    const e = w(), n = T(e);
    if (n.sentences.length >= h)
      throw new Error("Maximum 15 sentences allowed per week");
    const o = n.sentences.length + 1, r = W(t, o);
    return n.sentences.push(r), k(e), r;
  },
  addBulk(t) {
    if (!Array.isArray(t))
      throw new Error("Batch input must be an array of strings");
    const e = w(), o = T(e).sentences, r = t.map((l) => typeof l == "string" ? l.trim() : "").filter(Boolean);
    if (r.length === 0)
      throw new Error("Provide at least one non-empty sentence");
    const s = h - o.length;
    if (r.length > s)
      throw new Error(
        s <= 0 ? "Maximum 15 sentences allowed per week" : `Only ${s} sentence(s) remaining for this week`
      );
    const c = r.map(
      (l, O) => W(l, o.length + O + 1)
    );
    return o.push(...c), k(e), c;
  },
  toggleDailyPractice(t, e) {
    if (!Number.isInteger(e) || e < 0 || e >= S)
      throw new Error("dayIndex must be an integer between 0 (Mon) and 6 (Sun)");
    const n = w();
    for (const o of n.week) {
      const r = o.sentences.find((s) => s.id === t);
      if (r)
        return (!Array.isArray(r.dailyDots) || r.dailyDots.length !== S) && (r.dailyDots = p()), r.dailyDots[e] = !r.dailyDots[e], k(n), r;
    }
    throw new Error(`Sentence not found: ${t}`);
  }
}, g = {
  getAll: "sentences:getAll",
  getCurrentWeek: "sentences:getCurrentWeek",
  getWeekSlots: "sentences:getWeekSlots",
  add: "sentences:add",
  addBulk: "sentences:addBulk",
  toggleDailyPractice: "sentences:toggleDailyPractice"
};
function B() {
  d.handle(g.getAll, () => u.getAllSentences()), d.handle(
    g.getCurrentWeek,
    () => u.getCurrentWeek()
  ), d.handle(
    g.getWeekSlots,
    () => u.getWeekSlots()
  ), d.handle(
    g.add,
    (t, e) => u.addSentence(e)
  ), d.handle(
    g.addBulk,
    (t, e) => u.addBulk(e)
  ), d.handle(
    g.toggleDailyPractice,
    (t, e, n) => u.toggleDailyPractice(e, n)
  );
}
const R = i.dirname(x(import.meta.url));
process.env.APP_ROOT = i.join(R, "..");
const D = process.env.VITE_DEV_SERVER_URL, U = i.join(process.env.APP_ROOT, "dist-electron"), v = i.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = D ? i.join(process.env.APP_ROOT, "public") : v;
let a;
function C() {
  a = new P({
    icon: i.join(process.env.VITE_PUBLIC, "electron-vite.svg"),
    webPreferences: {
      preload: i.join(R, "preload.mjs")
    }
  }), a.webContents.on("did-finish-load", () => {
    a == null || a.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  }), D ? a.loadURL(D) : a.loadFile(i.join(v, "index.html"));
}
f.on("window-all-closed", () => {
  process.platform !== "darwin" && (f.quit(), a = null);
});
f.on("activate", () => {
  P.getAllWindows().length === 0 && C();
});
f.whenReady().then(() => {
  B(), C();
});
export {
  U as MAIN_DIST,
  v as RENDERER_DIST,
  D as VITE_DEV_SERVER_URL
};
