export function mount(root, { ticksPerSecond }) {
  const artwork = root.querySelector(".sticker-artwork");
  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      artwork.style.transform = `rotate(${12 * Math.sin(seconds * 2 * Math.PI)}deg)`;
    },
  };
}
