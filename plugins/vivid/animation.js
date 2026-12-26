import { colorMatrix, linearColor } from "./color-svg.js";

function createScene() {
  return {
    renderFrame({ params: { intensity } }) {
      if (intensity === 0) return undefined;
      const saturation = 1 + 0.65 * intensity;
      const contrast = 1 + 0.14 * intensity;
      return {
        key: intensity,
        render(input, result) {
          const saturated = `${result}-saturated`;
          const markup = colorMatrix(input, saturated, "saturate", saturation)
            + linearColor(saturated, result, contrast, (1 - contrast) / 2);
          return { markup, padding: 0 };
        },
      };
    },
  };
}

export default SFrame.defineClip({
  type: "filter",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
});
