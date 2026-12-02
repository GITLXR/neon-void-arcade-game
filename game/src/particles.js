export function burst(world, x, y, color, count = 28) {
  world.rings.push({ x, y, color, age: 0 });

  for (let i = 0; i < count; i++) {
    const angle = world.random() * Math.PI * 2;
    const speed = 40 + world.random() * 275;
    world.sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: .32 + world.random() * .48,
      color: i % 4 ? color : '#fff2c4',
      size: 2 + world.random() * 4
    });
  }
}

export function advanceDebris(world, dt) {
  for (const spark of world.sparks) {
    spark.x += spark.vx * dt;
    spark.y += spark.vy * dt;
    spark.life -= dt;
  }
  for (const label of world.labels) {
    label.y -= 40 * dt;
    label.life -= dt;
  }
  for (const ring of world.rings) {
    ring.age += dt;
  }

  world.sparks = world.sparks.filter(p => p.life > 0);
  world.labels = world.labels.filter(p => p.life > 0);
  world.rings = world.rings.filter(r => r.age < .38);
  world.shake = Math.max(0, world.shake - 25 * dt);
}
