import { createFlight, advanceBattle } from './entities.js';
import { readPilotControls } from './input.js';
import { flightAudio } from './audio.js';
import { drawFrame } from './render.js';
import { stageScreenshot } from './shots.js';
import { deployWave } from './waves.js';

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const seed = Number(params.get('seed') ?? Date.now());
const sound = flightAudio();

let world = createFlight(seed);
let staged = ['start', 'play', 'end'].includes(params.get('shot'));
if (staged) {
  stageScreenshot(world, params.get('shot'));
}

const input = readPilotControls(canvas, command => {
  if (command === 'blur') {
    if (world.mode === 'play' && !staged) {
      world.mode = 'paused';
    }
    return;
  }

  sound.unlock();
  if (command === 'KeyM') {
    sound.muted = !sound.muted;
  }
  if (command === 'KeyP' && ['paused', 'play'].includes(world.mode)) {
    staged = false;
    world.mode = world.mode === 'play' ? 'paused' : 'play';
  }
  if ((command === 'Enter' || command === 'click') && ['title', 'end'].includes(world.mode)) {
    staged = false;
    world = createFlight(seed);
    world.mode = 'play';
    input.pointer = null;
    deployWave(world);
    sound.play('launch');
  }
});

let previous;
function animate(now) {
  const dt = Math.min(.033, (now - (previous ?? now)) / 1000);
  previous = now;

  if (!staged && world.mode !== 'paused') {
    world.time += dt;
    if (world.mode === 'play') {
      advanceBattle(world, input, dt, sound);
    }
  }

  canvas.dataset.mode = world.mode;
  drawFrame(ctx, world, sound.muted, seed);
  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
