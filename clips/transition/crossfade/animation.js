export function mount() {
  return {
    renderFrame({ timeTicks, params }) {
      const progress = timeTicks / params.durationTicks;
      return { fromOpacity: 1 - progress, toOpacity: progress };
    },
  };
}
