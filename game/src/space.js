import { seededRandom } from './random.js';

let sky, stars, previousSeed, previousPoster;

function bakeSpace(seed, poster) {
  const r = seededRandom(seed);
  const layer = document.createElement('canvas');
  layer.width = 1280;
  layer.height = 800;

  const c = layer.getContext('2d');
  const x = poster ? 974 : 905;
  const y = poster ? 355 : 287;
  const radius = poster ? 214 : 142;

  c.fillStyle = '#0d101d';
  c.fillRect(0, 0, 1280, 800);
  const halo = c.createRadialGradient(x, y, 12, x, y, radius * 2.9);
  halo.addColorStop(0, poster ? '#a24d4a' : '#402e46');
  halo.addColorStop(.45, poster ? '#523041' : '#272536');
  halo.addColorStop(1, '#0d101d');
  c.fillStyle = halo;
  c.fillRect(0, 0, 1280, 800);

  c.save();
  c.beginPath();
  c.arc(x, y, radius, 0, Math.PI * 2);
  c.clip();
  const planet = c.createLinearGradient(x - radius, y - radius, x + radius * .4, y + radius);
  planet.addColorStop(0, poster ? '#ffb677' : '#89545b');
  planet.addColorStop(.38, poster ? '#d86b60' : '#563744');
  planet.addColorStop(.8, poster ? '#65384a' : '#292637');
  planet.addColorStop(1, '#222335');
  c.fillStyle = planet;
  c.fillRect(x - radius, y - radius, radius * 2, radius * 2);

  for (let i = 0; i < 420; i++) {
    c.globalAlpha = .04 + r() * .16;
    c.fillStyle = r() < .6 ? '#ffbe96' : '#201c36';
    c.fillRect(
      x - radius + r() * radius * 2,
      y - radius + r() * radius * 2,
      14 + r() * 180,
      1 + r() * 3
    );
  }

  c.globalAlpha = 1;
  for (let i = 0; i < 17; i++) {
    const yy = y + radius * .24 + i * radius * .052;
    c.fillStyle = poster ? '#4b3040' : '#292433';
    c.fillRect(x - radius, yy, radius * 2, 1 + i * .37);
  }
  c.restore();

  for (let i = 0; i < 15000; i++) {
    c.fillStyle = i % 2 ? '#ffffff06' : '#05091115';
    c.fillRect(r() * 1280, r() * 800, 1.3, 1.3);
  }
  stars = Array.from({ length: 285 }, () => ({
    x: r() * 1280,
    y: r() * 800,
    d: r(),
    glint: r() > .962
  }));
  return layer;
}

export function drawSpace(c, time, seed, poster) {
  if (!sky || seed !== previousSeed || poster !== previousPoster) {
    sky = bakeSpace(seed, poster);
    previousSeed = seed;
    previousPoster = poster;
  }

  c.drawImage(sky, 0, 0);
  for (const star of stars) {
    const y = (star.y + time * (3 + star.d * star.d * 32)) % 800;
    const x = star.x;
    c.globalAlpha = .19 + star.d * .55;
    c.fillStyle = star.d > .7 ? '#ffe5ca' : '#92a2b7';
    c.fillRect(x, y, star.d > .8 ? 2 : 1, 1 + star.d * 1.7);
    if (star.glint) {
      c.fillRect(x - 3, y + 1, 8, 1);
      c.fillRect(x, y - 3, 1, 8);
    }
  }
  c.globalAlpha = 1;
}
