// Software foundations: the drawings. Their labels are in en.js and vi.js, under `art`.
// Rate limiting: the shop's API from Building with Claude (order 418) is the server being protected.
// Yellow marks the limit (a token, a gate); coral is turned away, mint goes through.
import { T, L, C, R, P, A } from "../../draw.js";

const server = (x, y, w, h) => {
  let s = R(x, y, w, h, "ft", "", 6);
  for (let i = 1; i <= 3; i++) s += L(x + 9, y + i * h / 4, x + w - 20, y + i * h / 4, "thin") + C(x + w - 11, y + i * h / 4, 3, "fm");
  return s;
};
const bust = (x, y, fill = "fk", k = 1) => C(x, y, 8 * k, fill) + P(`M${x - 13 * k},${y + 22 * k} Q${x - 13 * k},${y + 10 * k} ${x},${y + 10 * k} Q${x + 13 * k},${y + 10 * k} ${x + 13 * k},${y + 22 * k} Z`, fill);
const clock = (x, y) => C(x, y, 9, "fk") + L(x, y, x, y - 6, "thin") + L(x, y, x + 5, y, "thin");

export default {
  rlFlood(lb) {
    const t = lb.rl;
    let s = R(10, 26, 92, 34, "fc", "", 8) + T(56, 48, t.buggy, { c: "on b", size: 13, max: 80 }) + T(158, 24, t.flood, { c: "sm cor b", max: 104 });
    [70, 84, 98, 112, 126].forEach(y => { s += A(104, 43, 206, y, "thin", 6); });
    s += T(256, 52, t.api, { c: "b", size: 13, max: 92 }) + server(208, 60, 96, 84) + T(256, 162, t.slow, { c: "sm cor b" });
    s += bust(28, 112) + A(46, 124, 204, 134, "thin dash faint", 6) + R(104, 118, 46, 20, "fc", "", 6) + T(127, 132, t.fail, { c: "on sm", size: 11.5, max: 40 });
    s += bust(28, 160) + A(46, 172, 204, 140, "thin dash faint", 6) + R(104, 146, 46, 20, "fc", "", 6) + T(127, 160, t.fail, { c: "on sm", size: 11.5, max: 40 });
    return s + T(160, 206, t.floodCap, { c: "sm mut", max: 300 });
  },
  rlBucket(lb) {
    const t = lb.rl;
    let s = "";
    [70, 100, 130].forEach(y => { s += R(12, y, 74, 22, "ft", "thin", 6) + T(49, y + 15, t.req, { size: 12, max: 64 }); });
    s += A(88, 111, 112, 111, "thin", 7);
    s += T(154, 26, t.refill, { c: "sm b", max: 150 }) + L(154, 34, 154, 44, "thin dash") + C(154, 54, 6, "fy") + A(154, 63, 154, 76, "thin", 6);
    s += P("M114,80 L194,80 L184,158 L124,158 Z", "fk") + C(140, 146, 7, "fy") + C(156, 146, 7, "fy") + C(172, 146, 7, "fy") + C(148, 132, 7, "fy");
    s += T(154, 176, t.cap, { c: "sm mut", max: 90 });
    s += A(196, 100, 228, 80, "thin", 7) + R(222, 60, 94, 32, "fm", "", 8) + T(269, 81, t.pass, { c: "on b", size: 13, max: 82 });
    s += A(196, 132, 228, 150, "thin", 7) + R(230, 132, 82, 44, "fc", "", 8) + T(271, 157, t.empty, { c: "on sm", size: 12, max: 72 });
    return s + T(160, 206, t.bucketCap, { c: "sm mut", max: 300 });
  },
  rlReply(lb) {
    const t = lb.rl;
    let s = R(14, 12, 150, 28, "ft", "thin", 6) + T(24, 31, "GET /orders/418", { a: "start", size: 13, max: 132 }) + A(60, 42, 60, 62, "thin", 6);
    s += R(14, 64, 292, 112, "fk", "", 8) + C(28, 77, 3.5, "fc") + C(40, 77, 3.5, "fy") + C(52, 77, 3.5, "fm") + L(14, 89, 306, 89, "thin");
    s += T(26, 112, "HTTP/1.1 429 Too Many Requests", { a: "start", c: "b", size: 13.5, max: 270 });
    s += R(20, 123, 146, 24, "fy", "", 5) + T(26, 140, "Retry-After: 30", { a: "start", c: "on b", size: 13.5 });
    s += T(26, 165, "X-RateLimit-Remaining: 0", { a: "start", size: 13, max: 270 });
    return s + clock(92, 199) + T(108, 204, t.wait, { a: "start", c: "sm b", max: 190 });
  },
  rlBackoff(lb) {
    const t = lb.rl;
    let s = T(14, 30, t.now, { a: "start", c: "b cor", size: 14, max: 150 }) + L(20, 62, 182, 62, "thin");
    for (let x = 30; x <= 156; x += 18) s += C(x, 62, 6, "fc");
    s += T(244, 67, t.still, { c: "sm cor b", max: 100 }) + L(12, 94, 308, 94, "dash thin faint");
    s += T(14, 122, t.grow, { a: "start", c: "b blu", size: 14, max: 160 }) + A(20, 170, 304, 170, "thin", 6);
    s += P("M30,163 Q45,146 60,163", "", "thin dash") + T(45, 148, "1s", { c: "sm" });
    s += P("M60,163 Q90,140 120,163", "", "thin dash") + T(90, 145, "2s", { c: "sm" });
    s += P("M120,163 Q180,126 240,163", "", "thin dash") + T(180, 138, "4s", { c: "sm" });
    s += C(30, 170, 6, "fc") + C(60, 170, 6, "fc") + C(120, 170, 6, "fc") + C(240, 170, 7, "fm");
    return s + T(240, 196, t.ok, { c: "sm b" });
  },
  rlBoth(lb) {
    const t = lb.rl;
    let s = bust(30, 58, "fk", .8) + bust(30, 98, "fk", .8) + bust(30, 138, "fk", .8) + T(12, 36, t.users, { a: "start", c: "sm mut", max: 70 });
    s += A(50, 108, 80, 108, "thin", 6) + R(85, 72, 14, 72, "fy", "", 4) + T(92, 166, t.youLimit, { c: "sm b", size: 12, max: 84 });
    s += A(102, 108, 126, 108, "thin", 6) + T(167, 66, t.shop, { c: "b", size: 13, max: 90 }) + server(130, 78, 74, 60);
    s += A(206, 108, 218, 108, "thin", 6) + R(219, 72, 14, 72, "fy", "", 4) + T(226, 166, t.theyLimit, { c: "sm b", size: 12, max: 92 });
    s += A(235, 108, 249, 108, "thin", 6) + R(251, 80, 63, 56, "ft", "", 8) + T(282.5, 108, t.outside, { size: 12, max: 56 });
    return s + T(160, 206, t.bothCap, { c: "sm mut", max: 300 });
  },
};
