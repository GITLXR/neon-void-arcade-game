export const WIDTH = 1280;
export const HEIGHT = 800;

export const TYPES = [
  { name: 'Wraith', color: '#ff5e74', points: 100, radius: 21 },
  { name: 'Mantis', color: '#e3adff', points: 180, radius: 24 },
  { name: 'Bastion', color: '#ffba58', points: 300, radius: 27 }
];

export const POWERS = ['spread', 'shield', 'rapid'];

export const POWER_COLORS = {
  spread: '#a8fbcc',
  shield: '#84d6ff',
  rapid: '#ffcb67'
};

export const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
