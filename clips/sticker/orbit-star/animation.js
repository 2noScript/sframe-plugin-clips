function createScene(root, { ticksPerSecond }) {
  const artwork = root.querySelector(".sticker-artwork");
  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      artwork.style.transform = `rotate(${12 * Math.sin(seconds * 2 * Math.PI)}deg)`;
    },
  };
}

export default SFrame.defineClip({
  type: "sticker",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
});
