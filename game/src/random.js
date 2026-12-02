export function seededRandom(seed) {
  let state = Number(seed) >>> 0;

  return () => {
    const product = Math.imul(state, 1664525);
    state = (product + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
