import { colorMatrix, linearColor } from "./color-svg.js";

function createScene() {
  return {
    renderFrame({ params: { intensity } }) {
      if (intensity === 0) return undefined;
      const hue = -18 * intensity;
      const saturation = 1 - 0.14 * intensity;
      const brightness = 1 + 0.06 * intensity;
      return {
        key: intensity,
        render(input, result) {
          const tinted = `${result}-tinted`;
          const saturated = `${result}-saturated`;
          const markup = colorMatrix(input, tinted, "hueRotate", hue)
            + colorMatrix(tinted, saturated, "saturate", saturation)
            + linearColor(saturated, result, brightness, 0);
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
