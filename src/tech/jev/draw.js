// Jev: the drawings. Their labels are in en.js and vi.js, under `art`.
// The LLM is a blue brain (slow, writes); Jev is a yellow box (fast, answers with a number).
// Running example: the shop's support desk from Building with Claude, order 418.
import { T, L, C, R, A, brain } from "../../draw.js";

const jevBox = (cx, cy, w = 56, h = 48, sz = 16, sub = "") => R(cx - w / 2, cy - h / 2, w, h, "fy", "", 10) +
  (sub ? T(cx, cy - 4, "Jev", { c: "on b", size: sz }) + T(cx, cy + 16, sub, { c: "on sm", size: 11.5, max: w - 6 }) : T(cx, cy + sz * .35, "Jev", { c: "on b", size: sz }));
const clock = (x, y) => C(x, y, 8, "fk") + L(x, y, x, y - 5, "thin") + L(x, y, x + 4, y, "thin");
const coin = (x, y) => C(x, y, 8, "fc") + T(x, y + 4, "$", { c: "on b", size: 11 });

export default {
  jevLoop(lb) {
    const t = lb.jev;
    let s = "";
    t.qs.forEach((q, i) => {
      const x = 58 + i * 102;
      s += R(x - 46, 12, 92, 28, "ft", "thin", 6) + T(x, 31, q, { size: 13, max: 82 }) + A(x, 42, x, 62, "thin", 7);
      s += brain(x, 84, .44) + T(x, 117, "LLM", { c: "sm b blu" }) + R(x - 28, 123, 56, 32, "fk", "", 6);
      for (const y of [131, 139, 147]) s += L(x - 20, y, y === 147 ? x + 6 : x + 20, y, "thin faint");
      s += clock(x - 12, 170) + coin(x + 12, 170);
      if (i < 2) s += A(x + 26, 84, x + 74, 84, "thin", 7);
    });
    s += L(262, 180, 262, 188, "thin dash") + L(262, 188, 58, 188, "thin dash") + A(58, 188, 58, 180, "thin dash", 6);
    return s + T(160, 210, t.loopCap, { c: "sm mut", max: 300 });
  },
  jevAsk(lb) {
    const t = lb.jev;
    let s = R(10, 24, 122, 88, "fk", "", 6) + T(71, 68, t.msg, { size: 12.5, max: 108 });
    s += R(26, 128, 90, 30, "ft", "thin", 6) + T(71, 148, t.q, { c: "b", size: 14, max: 80 });
    s += A(134, 70, 164, 88, "thin", 7) + A(118, 143, 164, 116, "thin", 7) + jevBox(198, 102, 60, 56, 18);
    s += A(230, 102, 252, 102, "thin", 7) + R(256, 76, 56, 52, "fb", "", 10) + T(284, 97, t.yes, { c: "on sm", size: 12 }) + T(284, 117, t.pct, { c: "on b", size: 15, max: 48 });
    s += A(284, 130, 284, 146, "thin", 6) + R(240, 150, 76, 34, "ft", "thin", 6) + T(278, 167, t.act, { size: 11.5, max: 68 });
    return s + T(160, 208, t.askCap, { c: "sm mut", max: 300 });
  },
  jevMany(lb) {
    const t = lb.jev;
    let s = R(8, 66, 94, 62, "fk", "", 6) + T(55, 97, t.msg, { size: 11, max: 84 }) + A(104, 97, 118, 97, "thin", 7) + jevBox(144, 97, 48, 42, 15);
    t.many.forEach(([q, a], i) => {
      const y = 22 + i * 56;
      s += A(170, 97 + (i - 1) * 8, 194, y + 22 - (i - 1) * 4, "thin", 6) + R(198, y, 116, 44, "fb", "", 8) + T(256, y + 17, q, { c: "on sm", size: 11.5, max: 104 });
      if (a) s += T(256, y + 36, a, { c: "on b", size: 13, max: 104 });
      else for (let k = 0; k < 5; k++) s += C(232 + k * 12, y + 31, 4, k < 4 ? "fi" : "", "on-s");
    });
    return s + T(160, 208, t.manyCap, { c: "sm mut", max: 300 });
  },
  jevPair(lb) {
    const t = lb.jev;
    let s = R(8, 26, 100, 64, "fk", "", 6) + T(58, 58, t.msg, { size: 11.5, max: 90 }) + A(110, 58, 126, 58, "thin", 7);
    s += jevBox(150, 58, 44, 36, 14) + T(150, 100, t.jevDoes, { c: "sm mut", max: 100 }) + A(174, 58, 190, 58, "thin", 7);
    s += R(194, 30, 80, 56, "fb", "", 10) + T(234, 58, `${t.q}\n${t.pct}`, { c: "on b", size: 13, max: 62 });
    s += A(226, 88, 206, 126, "thin", 7) + brain(190, 158, .6) + T(272, 148, "LLM", { c: "b blu" }) + T(272, 172, t.llmDoes, { c: "sm mut", max: 88 });
    s += A(156, 158, 128, 158, "thin", 7) + R(8, 134, 116, 48, "fk", "", 10) + T(66, 158, t.reply, { size: 12, max: 104 });
    return s + T(160, 208, t.pairCap, { c: "sm mut", max: 300 });
  },
  jevSystems(lb) {
    const t = lb.jev;
    let s = L(160, 12, 160, 208, "dash thin faint") + C(160, 110, 13, "fk") + T(160, 116, "+", { c: "b", size: 18 });
    s += T(80, 26, "LLM", { c: "b blu" }) + T(80, 52, t.sys2, { c: "sm mut", max: 138 }) + brain(80, 100, .7);
    s += R(22, 146, 116, 46, "fk", "", 10) + T(80, 169, t.reply, { size: 12, max: 104 });
    s += T(240, 26, "Jev", { c: "b" }) + T(240, 52, t.sys1, { c: "sm mut", max: 138 }) + jevBox(240, 100, 60, 50, 17);
    s += R(196, 146, 88, 46, "fb", "", 10) + T(240, 169, `${t.q}\n${t.pct}`, { c: "on", size: 13, max: 76 });
    return s;
  },
  jevRoute(lb) {
    const t = lb.jev;
    let s = R(8, 80, 96, 52, "fk", "", 8) + T(56, 106, t.where, { size: 12.5, max: 84 }) + A(106, 106, 126, 106, "thin", 7) + jevBox(156, 106, 52, 48, 15);
    s += A(184, 96, 208, 68, "blue-s w3") + A(184, 116, 208, 144, "thin dash faint");
    s += R(212, 34, 102, 50, "fb", "", 10) + T(263, 55, t.fastM, { c: "on b", size: 13, max: 78 }) + T(263, 74, t.fastSub, { c: "on sm", size: 11.5, max: 78 });
    s += R(212, 128, 102, 50, "ft", "dash", 10) + T(263, 149, t.bigM, { c: "b mut", size: 13, max: 78 }) + T(263, 168, t.bigSub, { c: "sm mut", size: 11.5, max: 78 });
    return s + T(160, 206, t.routeCap, { c: "sm mut", max: 300 });
  },
  jevGuard(lb) {
    const t = lb.jev;
    let s = R(8, 40, 124, 30, "ft", "thin", 6) + T(18, 60, "$ npm test", { a: "start", size: 13, max: 108 });
    s += R(8, 140, 124, 30, "ft", "thin", 6) + T(18, 160, "$ rm -rf shop/", { a: "start", size: 13, max: 108 }) + T(70, 186, t.rmNote, { c: "sm mut", max: 120 });
    s += A(134, 58, 152, 88, "thin", 7) + A(134, 152, 152, 126, "thin", 7);
    s += jevBox(182, 108, 56, 56, 15, t.risky);
    s += A(212, 96, 232, 64, "thin", 7) + R(236, 36, 76, 44, "fm", "", 10) + T(274, 54, t.lowP, { c: "on sm", size: 11.5 }) + T(274, 72, t.run, { c: "on b", size: 13, max: 66 });
    s += A(212, 120, 232, 152, "thin", 7) + R(236, 136, 76, 44, "fc", "", 10) + T(274, 154, t.highP, { c: "on sm", size: 11.5 }) + T(274, 172, t.block, { c: "on b", size: 13, max: 66 });
    return s + T(160, 206, t.guardCap, { c: "sm mut", max: 300 });
  },
};
