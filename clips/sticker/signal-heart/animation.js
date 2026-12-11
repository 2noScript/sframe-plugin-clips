export function mount(root, { ticksPerSecond }) {
  const artwork = root.querySelector(".sticker-artwork");
  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      artwork.style.transform = `scale(${1 + 0.12 * Math.sin(seconds * 2 * Math.PI) ** 2})`;
    },
  };
}
