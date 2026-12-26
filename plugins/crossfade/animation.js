function createScene() {
  return {
    renderFrame({ timeTicks, params }) {
      const progress = timeTicks / params.durationTicks;
      return { fromOpacity: 1 - progress, toOpacity: progress };
    },
  };
}

export default SFrame.defineClip({
  type: "transition",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
});
