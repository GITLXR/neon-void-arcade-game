const voices = {
  laser: ['sawtooth', 620, 145, .07],
  blast: ['sawtooth', 95, 25, .22],
  pickup: ['sine', 420, 1250, .25],
  hit: ['square', 170, 32, .34],
  launch: ['triangle', 145, 720, .4]
};

export function flightAudio() {
  let context;

  return {
    muted: false,

    unlock() {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (Audio && !context) {
        context = new Audio();
      }
      if (context?.state === 'suspended') {
        context.resume().catch(() => {});
      }
    },

    play(name) {
      if (this.muted || context?.state !== 'running') return;

      const [type, start, end, duration] = voices[name];
      const t = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(start, t);
      oscillator.frequency.exponentialRampToValueAtTime(end, t + duration);
      gain.gain.setValueAtTime(.0001, t);
      gain.gain.exponentialRampToValueAtTime(.065, t + .008);
      gain.gain.exponentialRampToValueAtTime(.0001, t + duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(t);
      oscillator.stop(t + duration);
    }
  };
}
