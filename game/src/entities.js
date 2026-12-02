import { WIDTH, HEIGHT, TYPES, POWERS, clamp } from './config.js';
import { seededRandom } from './random.js';
import { burst, advanceDebris } from './particles.js';
import { deployWave, flyFormation } from './waves.js';

export function createFlight(seed) {
  return {
    mode: 'title',
    random: seededRandom(seed),
    time: 0,
    wave: 0,
    score: 0,
    kills: 0,
    lives: 3,
    player: { x: 640, y: 666, cooldown: 0, grace: 0 },
    powers: { spread: 0, shield: 0, rapid: 0 },
    enemies: [],
    bullets: [],
    drops: [],
    rings: [],
    sparks: [],
    labels: [],
    shake: 0,
    banner: 0
  };
}

function pilotStarfighter(w,input,dt,sound) {
  const p = w.player;
  const k = input.keys;
  let dx = Number(k.has('KeyD') || k.has('ArrowRight')) - Number(k.has('KeyA') || k.has('ArrowLeft'));
  let dy = Number(k.has('KeyS') || k.has('ArrowDown')) - Number(k.has('KeyW') || k.has('ArrowUp'));
  let step = 450 * dt;
  if (input.pointer) {
    dx = input.pointer.x - p.x;
    dy = input.pointer.y - p.y;
    step = Math.min(Math.hypot(dx, dy), 620 * dt);
  }
  const length = Math.hypot(dx, dy) || 1;
  p.x = clamp(p.x + step * dx / length, 34, WIDTH - 34);
  p.y = clamp(p.y + step * dy / length, 100, HEIGHT - 56);
  p.grace = Math.max(0, p.grace - dt);
  p.cooldown -= dt;
  for (const id of POWERS) {
    w.powers[id] = Math.max(0, w.powers[id] - dt);
  }
  if ((input.held || k.has('Space')) && p.cooldown <= 0) {
    for (const angle of w.powers.spread > 0 ? [-.22, 0, .22] : [0]) {
      w.bullets.push({
        x: p.x,
        y: p.y - 26,
        vx: Math.sin(angle) * 790,
        vy: -Math.cos(angle) * 790,
        hostile: false,
        color: '#adfff1'
      });
    }
    p.cooldown = w.powers.rapid > 0 ? .085 : .18;
    sound.play('laser');
  }
}

function damagePilot(w,sound) {
  const p = w.player;
  if (p.grace > 0) return;
  if (w.powers.shield > 0) {
    burst(w, p.x, p.y, '#87ffff', 12);
    p.grace = .25;
    return;
  }
  w.lives--;
  w.shake = 10;
  sound.play('hit');
  burst(w, p.x, p.y, '#ff9856', 48);
  if (w.lives === 0) {
    w.mode = 'end';
    return;
  }
  p.x = 640;
  p.y = 665;
  p.grace = 2;
}

function destroyDrone(w,e,sound) {
  const type = TYPES[e.type];
  w.score += type.points;
  w.kills++;
  w.shake = 3.5;
  sound.play('blast');
  burst(w, e.x, e.y, type.color);
  w.labels.push({ x: e.x + 15, y: e.y - 15, text: '+' + type.points, life: .85 });
  if (w.kills % 4 === 0) {
    w.drops.push({ x: e.x, y: e.y, type: POWERS[(w.kills / 4 - 1) % 3] });
  }
}

export function advanceBattle(w,input,dt,sound) {
  pilotStarfighter(w, input, dt, sound);
  flyFormation(w, dt);
  for (const b of w.bullets) {
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.hostile) {
      if (Math.hypot(b.x - w.player.x, b.y - w.player.y) < 15) {
        b.hit = true;
        damagePilot(w, sound);
      }
    } else {
      const e = w.enemies.find(e => e.hp > 0 && Math.hypot(b.x - e.x, b.y - e.y) < TYPES[e.type].radius);
      if (e) {
        b.hit = true;
        if (--e.hp === 0) {
          destroyDrone(w, e, sound);
        } else {
          e.flash = .09;
        }
      }
    }
    if (w.mode === 'end') return;
  }
  w.bullets = w.bullets.filter(b => !b.hit && b.y > -30 && b.y < 825 && b.x > -12 && b.x < 1292);
  w.enemies = w.enemies.filter(e => e.hp > 0);
  for (const e of w.enemies) {
    e.flash = Math.max(0, (e.flash || 0) - dt);
    if (Math.hypot(e.x - w.player.x, e.y - w.player.y) < 28) damagePilot(w, sound);
    if (w.mode === 'end') return;
  }
  for (const drop of w.drops) {
    drop.y += 110 * dt;
    if (Math.hypot(drop.x - w.player.x, drop.y - w.player.y) < 36) {
      w.powers[drop.type] = 9;
      sound.play('pickup');
      drop.y = 900;
    }
  }
  w.drops = w.drops.filter(d => d.y < 822);
  advanceDebris(w, dt);
  w.banner = Math.max(0, w.banner - dt);
  if (!w.enemies.length) deployWave(w);
}
