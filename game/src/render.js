import { drawInterceptor, drawDrone, polygon } from './art.js';
import { drawSpace } from './space.js';
import { POWER_COLORS } from './config.js';

const ivory = '#ffeece', mint = '#9df4d1', dim = '#a6a6ab', coral = '#ff8167';

function label(c, value, x, y, size = 15, color = ivory, bold = false) {
  c.font = (bold ? 'bold ' : '') + size + 'px Consolas, monospace';
  c.fillStyle = color;
  c.fillText(value, x, y);
}

function rule(c, x, y, w, color = '#65616c') {
  c.fillStyle = color;
  c.fillRect(x, y, w, 1);
}

function insignia(c, x, y) {
  for (let i = 0; i < 3; i++)
    polygon(c, [[x + i * 9, y], [x + i * 9 + 6, y], [x + i * 9 - 1, y + 12], [x + i * 9 - 7, y + 12]], coral);
}

const letters = {
  N: ['1100011', '1110011', '1111011', '1101111', '1100111', '1100011', '1100011'],
  E: ['1111111', '1100000', '1100000', '1111110', '1100000', '1100000', '1111111'],
  O: ['0111110', '1100011', '1100011', '1100011', '1100011', '1100011', '0111110'],
  V: ['1100011', '1100011', '1100011', '1100011', '0110110', '0111110', '0011100'],
  I: ['1111111', '0011100', '0011100', '0011100', '0011100', '0011100', '1111111'],
  D: ['1111100', '1100110', '1100011', '1100011', '1100011', '1100110', '1111100']
};

function titleWord(c, word, x, y, copper) {
  c.save();
  c.translate(x, y);
  c.transform(1, 0, -.17, 1, 0, 0);
  const face = c.createLinearGradient(0, 0, 0, 104);
  face.addColorStop(0, copper ? '#ffb07a' : '#fff6db');
  face.addColorStop(1, copper ? '#f16f59' : '#efcdb5');
  for (const depth of [9, 4, 0]) {
    c.fillStyle = depth === 9 ? '#4c283c' : depth === 4 ? '#8a494e' : face;
    c.shadowColor = copper ? '#ff74574d' : '#ffcfa72a';
    c.shadowBlur = depth === 0 ? 10 : 0;
    [...word].forEach((ch, i) => letters[ch].forEach((row, j) => {
      for (const run of row.matchAll(/1+/g))
        c.fillRect(i * 127 + run.index * 15.5, j * 14 + depth, run[0].length * 15.5, 14.25);
    }));
  }
  c.restore();
}

function frameHeader(c, muted) {
  insignia(c, 56, 44);
  label(c, 'VOID PATROL', 96, 56, 18, ivory, true);
  label(c, '/   ARCADE DIVISION', 227, 55, 13, dim);
  label(c, muted ? '◌  AUDIO OFF' : '◖  AUDIO ON', 1108, 55, 14, mint);
  rule(c, 48, 77, 1184, '#81717b78');
}

const titleDrones = [
  [793, 169, 0, .64], [839, 199, 0, .8], [737, 183, 0, .48],
  [1136, 504, 1, .75], [1195, 463, 1, .5]
];

function titleScene(c, w, muted) {
  frameHeader(c, muted);
  c.save();
  c.globalAlpha = .65;
  for (const [x, y, t, s] of titleDrones)
    drawDrone(c, x + Math.sin(w.time * .7 + x) * 6, y, t, s, .45);
  c.restore();

  // The distant exhaust follows the same diagonal as the illustrated interceptor.
  c.save();
  c.translate(910, 374);
  c.rotate(.58);
  for (const [offset, width, length, color] of [
    [-28, 11, 428, '#9b626843'], [32, 13, 450, '#faa57846'],
    [-27, 5, 370, '#9fe9c34f'], [31, 4, 485, '#e5b78a42']
  ])
    polygon(c, [[offset - width, 80], [offset + width, 80], [offset + 2, length + 90]], color);
  c.restore();
  drawInterceptor(c, 910, 374, 2.84, .58, w.time);
  label(c, 'S E C T O R   0 1     /     E C L I P S E   B E L T', 68, 163, 14, coral, true);
  titleWord(c, 'NEON', 76, 198, false);
  titleWord(c, 'VOID', 76, 317, true);
  label(c, 'LONE INTERCEPTOR  /  VERTICAL SHOOTER', 66, 459, 16, '#cdc1b7');
  polygon(c, [[65, 504], [475, 504], [475, 543], [461, 557], [65, 557]], mint);
  polygon(c, [[85, 522], [94, 530], [85, 538]], '#17322e');
  label(c, 'PRESS ENTER OR CLICK TO START', 111, 537, 19, '#152522', true);
  rule(c, 48, 633, 1184, '#81717b78');
  label(c, 'FLIGHT CONTROLS', 66, 669, 14, coral, true);
  for (const [x, head, detail] of [
    [66, 'MOVE', 'WASD / ARROWS / MOUSE'], [427, 'FIRE', 'SPACE / HOLD CLICK'],
    [771, 'PAUSE', 'P'], [1011, 'MUTE', 'M']
  ]) {
    label(c, head, x, 715, 21, ivory, true);
    label(c, detail, x, 746, 15, dim);
  }
}

function projectile(c, b) {
  c.save();
  c.translate(b.x, b.y);
  c.rotate(Math.atan2(b.vy, b.vx) - Math.PI / 2);
  c.fillStyle = b.color;
  c.globalAlpha = .17;
  c.fillRect(-5, -18, 10, 24);
  c.globalAlpha = 1;
  c.fillRect(-2, -12, 4, 17);
  c.fillStyle = ivory;
  c.fillRect(-1, -4, 2, 8);
  c.restore();
}

function paintBattle(c, w) {
  c.save();
  c.translate(Math.sin(w.time * 113) * w.shake, Math.cos(w.time * 151) * w.shake * .6);
  for (const e of w.enemies) {
    drawDrone(c, e.x, e.y, e.type, 1, e.mode === 'dive' ? Math.sin(e.phase) * .32 : 0, e.flash > 0);
    if (e.mode === 'orbit' && e.diveIn < .9 && Math.floor(e.diveIn * 12) % 2 === 0) {
      c.fillStyle = '#ffecac';
      for (const side of [-1, 1]) c.fillRect(e.x + side * 32 - 3, e.y - 2, 6, 4);
    }
  }
  for (const b of w.bullets) projectile(c, b);
  for (const d of w.drops) {
    const color = POWER_COLORS[d.type];
    polygon(c, [[d.x, d.y - 17], [d.x + 17, d.y], [d.x, d.y + 17], [d.x - 17, d.y]], color);
    label(c, d.type[0].toUpperCase(), d.x - 5, d.y + 6, 17, '#222231', true);
  }
  const p = w.player;
  if (p.grace === 0 || Math.floor(w.time * 14) % 2)
    drawInterceptor(c, p.x, p.y, .65, 0, w.time);
  if (w.powers.shield > 0) {
    c.strokeStyle = POWER_COLORS.shield;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(p.x, p.y, 42, 0, Math.PI * 2);
    c.stroke();
  }
  for (const r of w.rings) {
    c.globalAlpha = 1 - r.age / .38;
    c.lineWidth = 3;
    c.strokeStyle = r.color;
    c.beginPath();
    c.arc(r.x, r.y, 8 + r.age * 144, 0, Math.PI * 2);
    c.stroke();
  }
  for (const p of w.sparks) {
    c.globalAlpha = Math.min(1, p.life * 3);
    c.strokeStyle = p.color;
    c.lineWidth = p.size * .65;
    c.beginPath();
    c.moveTo(p.x - p.vx * .04, p.y - p.vy * .04);
    c.lineTo(p.x, p.y);
    c.stroke();
  }
  c.globalAlpha = 1;
  for (const l of w.labels) label(c, l.text, l.x, l.y, 17, ivory, true);
  c.restore();
}

function hud(c, w, muted) {
  c.fillStyle = '#10131ee6';
  c.fillRect(0, 0, 1280, 75);
  rule(c, 40, 74, 1200, '#6e6774');
  insignia(c, 53, 31);
  label(c, 'SCORE', 97, 45, 14, dim);
  label(c, String(w.score).padStart(7, '0'), 164, 49, 29, ivory, true);
  label(c, 'WAVE ' + w.wave, 580, 47, 22, mint, true);
  label(c, 'LIVES', 1050, 45, 14, dim);
  for (let i = 0; i < w.lives; i++) drawInterceptor(c, 1137 + i * 35, 38, .235, 0, w.time);
  rule(c, 40, 754, 1200, '#6e6774');
  label(c, 'NV / INTERCEPTOR', 45, 783, 13, dim);
  let x = 285;
  for (const id of Object.keys(w.powers)) if (w.powers[id] > 0) {
    label(c, id.toUpperCase() + '  ' + w.powers[id].toFixed(1) + 's', x, 782, 15, POWER_COLORS[id], true);
    x += 193;
  }
  label(c, '[P] PAUSE     [M] ' + (muted ? 'UNMUTE' : 'MUTE'), 982, 782, 14, dim);
  if (w.banner > 0) {
    c.textAlign = 'center';
    label(c, (w.wave % 5 === 0 ? 'ELITE WAVE ' : 'WAVE ') + w.wave, 640, 318, 42, ivory, true);
    c.textAlign = 'left';
  }
}

function debrief(c, w, paused) {
  c.fillStyle = '#0d101de8';
  c.fillRect(265, 202, 750, 366);
  rule(c, 265, 202, 750, coral);
  rule(c, 265, 568, 750, '#866a72');
  c.textAlign = 'center';
  label(c, paused ? 'FLIGHT SYSTEMS  /  STANDBY' : 'VOID PATROL  /  FLIGHT RECORDER', 640, 258, 16, coral, true);
  label(c, paused ? 'PAUSED' : 'GAME OVER', 640, 350, 80, ivory, true);
  if (!paused) {
    label(c, 'FINAL SCORE', 480, 401, 15, dim);
    label(c, 'WAVE REACHED', 800, 401, 15, dim);
    label(c, String(w.score).padStart(7, '0'), 480, 447, 36, mint, true);
    label(c, String(w.wave).padStart(2, '0'), 800, 447, 36, ivory, true);
  }
  label(c, paused ? 'PRESS P TO RESUME' : 'PRESS ENTER TO RESTART', 640, 517, 18, mint, true);
  c.textAlign = 'left';
}

export function drawFrame(c, w, muted, seed) {
  drawSpace(c, w.time, seed, w.mode === 'title');
  if (w.mode === 'title') {
    titleScene(c, w, muted);
    return;
  }
  paintBattle(c, w);
  hud(c, w, muted);
  if (w.mode === 'end' || w.mode === 'paused') debrief(c, w, w.mode === 'paused');
}
