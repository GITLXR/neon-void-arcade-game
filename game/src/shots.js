import { deployWave } from './waves.js';
import { burst, advanceDebris } from './particles.js';

export function stageScreenshot(w, scene) {
  w.time = 14;
  if (scene === 'start') return;

  w.mode = scene === 'end' ? 'end' : 'play';
  w.wave = 2;
  deployWave(w);
  w.score = 8750;
  w.lives = 2;
  w.banner = 0;

  w.enemies.forEach((enemy, index) => {
    enemy.x = enemy.homeX + Math.sin(index) * 18;
    enemy.y = enemy.homeY + Math.sin(index * 2) * 16;
    if (index % 4 === 1) {
      enemy.y += 140 + index * 8;
      enemy.x += 30;
      enemy.mode = 'dive';
    }
  });

  w.player.x = 548;
  w.player.y = 635;
  w.powers.spread = 6.4;

  for (let row = 1; row <= 3; row++) {
    for (let lane = -1; lane <= 1; lane++) {
      w.bullets.push({
        x: 548 + row * lane * 22,
        y: 608 - row * 70,
        vx: lane * 150,
        vy: -750,
        hostile: false,
        color: '#b4ffea',
      });
    }
  }

  for (const enemy of w.enemies.filter((_, index) => index % 3 === 0)) {
    for (let row = 1; row <= 2; row++) {
      w.bullets.push({
        x: enemy.x + row * 9,
        y: enemy.y + 32 * row,
        vx: 40,
        vy: 225,
        hostile: true,
        color: '#ff7278',
      });
    }
  }

  burst(w, 487, 361, '#ff965d', 64);
  advanceDebris(w, .16);
  w.labels.push({ x: 521, y: 345, text: '+300', life: 1 });
  w.drops.push({ x: 768, y: 465, type: 'shield' });

  if (scene === 'end') {
    w.wave = 6;
    w.score = 24850;
    w.lives = 0;
  }
}
