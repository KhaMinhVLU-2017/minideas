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
    let s = server(12, 36, 64, 52) + T(44, 108, t.restart, { c: "sm b", max: 84 }) + A(80, 62, 100, 62, "thin", 7);
    s += R(104, 22, 112, 86, "ft", "", 6) + T(160, 38, "wolverine outgoing", { c: "sm mut", size: 10.5, max: 102 });
    s += R(112, 48, 96, 22, "fk", "thin", 4) + T(160, 63, t.sent, { size: 11.5, max: 86 }) + tick(194, 58);
    s += R(112, 76, 96, 24, "fy", "", 4) + T(160, 92, t.unsent, { c: "on b", size: 12, max: 86 });
    s += A(210, 88, 240, 70, "thin", 7) + queue(244, 44, 70, 38) + T(279, 98, "RabbitMQ", { c: "sm b" });
    s += T(14, 138, t.retry, { a: "start", c: "sm b", max: 220 });
    [["200 ms", 14, 54], ["1 s", 84, 40], ["3 s", 140, 40]].forEach(([k, x, w], i) => {
      s += R(x, 150, w, 26, "fk", "thin", 6) + T(x + w / 2, 168, k, { size: 12.5 });
      s += A(x + w + 2, 163, x + w + (i < 2 ? 14 : 20), 163, "thin", 6);
    });
    s += R(200, 148, 116, 30, "fc", "", 8) + T(258, 168, t.dead, { c: "on b", size: 12, max: 96 });
    return s + T(160, 206, t.recCap, { c: "sm mut", max: 300 });
  },
  wolvTimer(lb) {
    const t = lb.wolv;
    let s = bust(40, 34) + T(40, 82, t.click, { c: "sm", max: 78 });
    s += clock(40, 128) + T(40, 166, t.timer, { c: "sm", max: 76 });
    s += A(68, 62, 194, 90, "thin") + R(92, 28, 96, 22, "fm", "", 6) + T(140, 43, t.first, { c: "on sm", size: 11.5, max: 88 });
    s += A(60, 130, 194, 120, "thin dash") + R(92, 150, 96, 22, "fc", "", 6) + T(140, 165, t.second, { c: "on sm", size: 11.5, max: 88 });
    s += R(198, 72, 116, 64, "ft", "", 8) + T(256, 96, "DiceRollAsync", { c: "b", size: 13, max: 106 }) + T(256, 120, "DiceValues.Any()?", { c: "sm", size: 11, max: 106 });
    return s + T(176, 208, t.timerCap, { c: "sm mut", max: 270 });
  },
  wolvStack(lb) {
    const t = lb.wolv;
    let s = bust(30, 48) + bust(30, 110) + T(30, 156, t.players, { c: "sm", max: 58 });
    s += A(54, 66, 102, 66, "thin", 7) + A(102, 72, 54, 120, "thin", 7);
    s += R(92, 18, 140, 178, "ft", "", 10) + T(162, 38, "C# · .NET 10", { c: "b", size: 14 });
    [["SignalR", "fk"], ["ASP.NET Core", "fk"], ["Mediator", "fk"], ["EF Core", "fk"], ["Wolverine", "fy"]].forEach(([k, f], i) => {
      const y = 52 + i * 28;
      s += R(104, y, 116, 24, f, f === "fk" ? "thin" : "", 6) + T(162, y + 17, k, { c: f === "fk" ? "" : "on", size: 13, max: 104 });
    });
    s += A(222, 148, 252, 104, "thin", 7) + db(282, 54, 58, 44) + T(282, 120, "Postgres", { c: "sm b" });
    s += A(222, 176, 246, 170, "thin", 7) + queue(250, 150, 64, 34) + T(282, 198, "RabbitMQ", { c: "sm b" });
    return s + T(160, 214, t.stackCap, { c: "sm mut", max: 300 });
  },
};
