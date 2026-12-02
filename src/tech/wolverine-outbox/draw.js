// Wolverine outbox: the drawings. Their labels are in en.js and vi.js, under `art`.
// Running example: one dice roll in the Monopoly game (Cờ Tỷ Phú). Postgres is a cylinder, RabbitMQ a box of
// envelopes. Yellow is the outbox row (the focus), coral the crash and what's lost, mint what's saved or counts.
import { T, L, C, R, P, A, EL, env, tick } from "../../draw.js";

const server = (x, y, w, h) => {
  let s = R(x, y, w, h, "ft", "", 6);
  for (let i = 1; i <= 3; i++) s += L(x + 9, y + i * h / 4, x + w - 20, y + i * h / 4, "thin") + C(x + w - 11, y + i * h / 4, 3, "fm");
  return s;
};
const db = (cx, y, w = 60, h = 46, fill = "ft") =>
  P(`M${cx - w / 2},${y + 6} L${cx - w / 2},${y + h} A${w / 2},6 0 0 0 ${cx + w / 2},${y + h} L${cx + w / 2},${y + 6}`, fill) + EL(cx, y + 6, w / 2, 6, fill);
const queue = (x, y, w = 68, h = 38) => {
  let s = R(x, y, w, h, "ft", "", 6);
  const cw = (w - 16) / 3;
  for (let i = 0; i < 3; i++) s += env(x + 8 + i * cw, y + 10, cw - 4, h - 20);
  return s;
};
const bolt = (x, y) => P(`M${x + 2},${y - 18} L${x - 9},${y + 2} L${x - 1},${y + 2} L${x - 5},${y + 18} L${x + 9},${y - 4} L${x + 1},${y - 4} Z`, "fc");
const cross = (x, y) => L(x - 6, y - 6, x + 6, y + 6, "coral-s w3") + L(x + 6, y - 6, x - 6, y + 6, "coral-s w3");
const bust = (x, y, fill = "fk") => C(x, y, 8, fill) + P(`M${x - 13},${y + 22} Q${x - 13},${y + 10} ${x},${y + 10} Q${x + 13},${y + 10} ${x + 13},${y + 22} Z`, fill);
const clock = (x, y, r = 14) => C(x, y, r, "fk") + L(x, y, x, y - r * .65, "w3") + L(x, y, x + r * .5, y, "thin");

export default {
  wolvCrash(lb) {
    const t = lb.wolv;
    let s = server(14, 74, 80, 64) + T(54, 156, t.server, { c: "sm b", max: 88 });
    s += A(98, 92, 220, 56, "thin") + T(150, 62, t.save, { c: "sm halo", max: 80 });
    s += db(256, 22, 64, 50) + T(256, 92, "Postgres", { c: "sm b" }) + R(220, 100, 72, 22, "fm", "", 6) + T(256, 115, t.saved, { c: "on sm", size: 11.5, max: 64 });
    s += A(98, 122, 218, 150, "thin dash") + T(128, 150, t.publish, { c: "sm halo", max: 80 }) + bolt(168, 136) + cross(204, 146);
    s += queue(222, 132) + T(256, 186, "RabbitMQ", { c: "sm b" });
    return s + T(160, 210, t.crashCap, { c: "sm cor b", max: 300 });
  },
  wolvOutbox(lb) {
    const t = lb.wolv;
    let s = server(8, 80, 60, 52) + T(38, 148, t.server, { c: "sm b", max: 66 }) + A(70, 106, 94, 106, "thin", 7);
    s += R(98, 26, 138, 152, "", "dash", 10) + T(167, 44, t.tx, { c: "sm b", max: 126 });
    s += R(108, 56, 118, 40, "fk", "", 6) + T(167, 71, "dice_rolls", { c: "sm mut", size: 11 }) + T(167, 89, t.roll, { size: 13, max: 108 });
    s += R(108, 106, 118, 62, "fy", "", 6) + T(167, 122, t.outbox, { c: "on sm b", size: 12 }) + env(116, 132, 26, 20) + T(186, 146, "DiceRolled\nEvent", { c: "on", size: 12, max: 72 });
    s += T(282, 92, t.after, { c: "sm mut", max: 64 }) + A(238, 137, 252, 137, "thin dash", 7) + queue(254, 118, 60, 38) + T(284, 172, "RabbitMQ", { c: "sm b", max: 60 });
    return s + T(160, 206, t.outCap, { c: "sm mut", max: 300 });
  },
  wolvRecover(lb) {
    const t = lb.wolv;
    let s = server(12, 72, 68, 56) + bolt(84, 58) + T(46, 148, t.restart, { c: "sm b", max: 88 }) + A(84, 100, 104, 100, "thin", 7);
    s += R(108, 26, 132, 146, "ft", "", 8) + T(174, 46, "Postgres · " + t.outbox, { c: "sm b", max: 120 });
    [56, 88].forEach(y => { s += R(116, y, 116, 24, "fk", "thin", 4) + T(166, y + 16, t.sent, { size: 12, max: 90 }) + tick(216, y + 11); });
    s += R(116, 128, 116, 26, "fy", "", 4) + T(174, 146, t.unsent, { c: "on b", size: 12.5, max: 104 });
    s += A(236, 140, 252, 124, "thin", 7) + queue(252, 86, 62, 36) + T(283, 138, "RabbitMQ", { c: "sm b", max: 62 });
    return s + T(160, 204, t.recCap, { c: "sm mut", max: 300 });
  },
  wolvRetry(lb) {
    const t = lb.wolv;
    let s = queue(10, 18, 60, 34) + T(40, 68, "RabbitMQ", { c: "sm b" }) + A(74, 35, 96, 35, "thin", 7);
    s += db(130, 12, 56, 40) + T(130, 40, "inbox", { c: "sm b" }) + T(130, 74, "Postgres", { c: "sm b" }) + A(162, 35, 184, 35, "thin", 7);
    s += R(188, 17, 124, 36, "ft", "", 6) + T(250, 40, t.handle, { c: "b", size: 13, max: 112 });
    s += T(14, 100, t.retry, { a: "start", c: "sm b", max: 290 });
    [["200 ms", 14, 52], ["1 s", 82, 36], ["3 s", 134, 36]].forEach(([k, x, w], i) => {
      s += R(x, 108, w, 26, "fk", "thin", 6) + T(x + w / 2, 126, k, { size: 12.5 });
      s += A(x + w + 2, 121, i < 2 ? x + w + 14 : 244, 121, "thin", 6);
    });
    s += R(248, 108, 64, 26, "fm", "", 6) + T(280, 126, t.done, { c: "on b", size: 12.5, max: 56 });
    s += T(14, 162, t.rule, { a: "start", c: "sm b cor", max: 290 });
    s += R(14, 170, 124, 30, "fc", "", 8) + T(76, 190, t.dead, { c: "on b", size: 12, max: 108 }) + A(142, 185, 170, 185, "thin", 7);
    return s + bust(188, 174) + T(208, 190, t.person, { a: "start", c: "sm", max: 104 });
  },
  wolvTimer(lb) {
    const t = lb.wolv;
    let s = bust(40, 34) + T(40, 82, t.click, { c: "sm", max: 78 });
    s += db(40, 110, 60, 50) + clock(40, 140, 12) + T(40, 186, "Postgres", { c: "sm b" });
    s += A(68, 62, 194, 90, "thin") + R(84, 28, 116, 22, "fm", "", 6) + T(142, 43, t.first, { c: "on sm", size: 11.5, max: 106 });
    s += T(130, 126, t.timer, { c: "sm halo", max: 116 }) + A(74, 146, 194, 130, "thin dash") + R(84, 150, 116, 22, "fc", "", 6) + T(142, 165, t.second, { c: "on sm", size: 11.5, max: 106 });
    s += R(198, 72, 116, 64, "ft", "", 8) + T(256, 96, t.handle, { c: "b", size: 13, max: 106 }) + T(256, 120, "DiceValues.Any()?", { c: "sm", size: 11, max: 106 });
    return s;
  },
  wolvStack(lb) {
    const t = lb.wolv;
    let s = bust(34, 40) + T(34, 82, t.roller, { c: "sm", max: 62 }) + A(56, 52, 86, 60, "thin", 7);
    s += bust(18, 140) + bust(54, 140) + bust(36, 146) + T(36, 190, t.players, { c: "sm", max: 66 }) + A(86, 66, 50, 128, "thin dash", 7);
    s += R(78, 8, 160, 206, "", "dash", 10) + T(158, 25, "C# · .NET 10", { c: "b", size: 14 }) + T(158, 39, "ASP.NET Core", { c: "sm mut", size: 11 });
    [["SignalR", "fk"], ["Mediator", "fk"], [t.logic, "ft"], ["EF Core", "fk"], ["Wolverine", "fy"]].forEach(([k, f], i) => {
      const y = 48 + i * 34;
      s += R(88, y, 140, 20, f, f === "fy" ? "" : "thin", 6) + T(158, y + 15, k, { c: f === "fy" ? "on b" : f === "ft" ? "b" : "", size: 12.5, max: 128 });
      if (i < 4) s += A(158, y + 22, 158, y + 32, "thin", 6);
    });
    s += db(284, 150, 52, 40) + T(284, 212, "Postgres", { c: "sm b" }) + A(232, 160, 254, 168, "thin", 7) + A(232, 194, 254, 184, "thin", 7);
    s += A(284, 146, 284, 72, "thin dash", 7) + T(302, 104, t.after, { c: "sm mut", size: 10.5, max: 30 });
    return s + T(283, 28, "RabbitMQ", { c: "sm b" }) + queue(254, 36, 58, 30);
  },
};
