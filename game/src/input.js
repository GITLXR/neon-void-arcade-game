export function readPilotControls(canvas, command) {
  const keys = new Set();
  const input = { keys, pointer: null, held: false };
  const movement = [
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
    'KeyW', 'KeyA', 'KeyS', 'KeyD'
  ];

  window.addEventListener('keydown', event => {
    if (![...movement, 'Enter', 'Space', 'KeyP', 'KeyM'].includes(event.code)) {
      return;
    }
    event.preventDefault();
    if (movement.includes(event.code)) {
      input.pointer = null;
    }
    keys.add(event.code);
    if (!event.repeat) {
      command(event.code);
    }
  });
  window.addEventListener('keyup', event => keys.delete(event.code));

  function aim(event) {
    const r = canvas.getBoundingClientRect();
    input.pointer = {
      x: (event.clientX - r.left) * canvas.width / r.width,
      y: (event.clientY - r.top) * canvas.height / r.height
    };
  }

  canvas.addEventListener('pointermove', aim);
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    command('click');
    aim(event);
    input.held = true;
  });
  window.addEventListener('pointerup', () => input.held = false);
  window.addEventListener('pointercancel', () => input.held = false);
  window.addEventListener('blur', () => {
    keys.clear();
    input.held = false;
    command('blur');
  });
  return input;
}
