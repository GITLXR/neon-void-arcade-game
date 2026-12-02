import { TYPES } from './config.js';

export function deployWave(world) {
  const wave = ++world.wave;
  const count = 7 + wave * 2;
  const columns = Math.min(11, count);
  world.banner = 2.1;

  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / columns);
    const col = i % columns;
    const type = (i + row + wave) % 3;
    const homeX = 640 + (col - (Math.min(columns, count - row * columns) - 1) / 2) * Math.min(94, 950 / columns);
    const homeY = 128 + (row % 5) * 54 + Math.abs(col - (columns - 1) / 2) * 8;

    world.enemies.push({
      type,
      x: homeX,
      y: -80 - row * 55 - col * 12,
      homeX,
      homeY,
      phase: world.random() * 6.28,
      mode: 'entry',
      hp: (type === 2 ? 2 : 1) + (wave % 5 === 0 ? 2 : 0),
      age: 0,
      diveIn: 3 + world.random() * 10,
      reload: 1.5 + world.random() * 5,
      vx: 0
    });
  }
}

export function flyFormation(world, dt) {
  const speed = 1 + world.wave * .095;
  for (const e of world.enemies) {
    e.age += dt;

    if (e.mode === 'entry') {
      e.y += dt * 210 * speed;
      if (e.y >= e.homeY) {
        e.mode = 'orbit';
      }
      continue;
    }

    if (e.mode === 'orbit') {
      const phase = e.age * speed + e.phase;
      e.x = e.homeX + Math.sin(phase * (.55 + .17 * e.type)) * (18 + e.type * 6);
      e.y = e.homeY + Math.cos(phase) * 10;
      e.diveIn -= dt * speed;
      if (e.diveIn <= 0) {
        e.mode = 'dive';
        e.age = 0;
        e.vx = Math.max(-200, Math.min(200, (world.player.x - e.x) * .5));
      }
    } else {
      e.y += dt * speed * [175, 210, 132][e.type];
      e.x += dt * (e.vx + Math.sin(e.age * [2.2, 5.6, 1.4][e.type]) * [110, 185, 50][e.type]);
      if (e.y > 840 || e.x < 0 || e.x > 1280) {
        e.x = e.homeX;
        e.y = -32;
        e.mode = 'entry';
        e.diveIn = 3 + world.random() * 6;
      }
    }

    e.reload -= dt * speed;
    if (e.reload <= 0 && e.y < world.player.y - 65) {
      const direction = Math.atan2(world.player.y - e.y, world.player.x - e.x);
      const angles = e.type === 2 ? [-.14, .14] : [0];
      for (const offset of angles) {
        const angle = direction + offset;
        world.bullets.push({
          x: e.x,
          y: e.y + 12,
          vx: Math.cos(angle) * 195 * speed,
          vy: Math.sin(angle) * 195 * speed,
          hostile: true,
          color: TYPES[e.type].color
        });
      }
      e.reload = 2.6 + world.random() * 3;
    }
  }
}
