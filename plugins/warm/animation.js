import { blendColorMatrix, colorMatrix } from "./color-svg.js";

const warmSepia = [
  [0.393, 0.769, 0.189],
  [0.349, 0.686, 0.168],
  [0.272, 0.534, 0.131],
];

function createScene(root) {
  const style = getComputedStyle(root);
  const sepia = Number.parseFloat(style.getPropertyValue("--warm-sepia"));
  const saturationGain = Number.parseFloat(style.getPropertyValue("--warm-saturation-gain"));
  if (!(sepia >= 0 && sepia <= 1) || !Number.isFinite(saturationGain) || saturationGain < -1) {
    throw new Error("Invalid Warm coefficients");
  }

  return {
    renderFrame({ params: { intensity } }) {
      if (intensity === 0) return undefined;
      const sepiaAmount = sepia * intensity;
      const saturation = 1 + saturationGain * intensity;
      return {
        key: intensity,
        render(input, result) {
          const tinted = `${result}-tinted`;
          const markup = blendColorMatrix(input, tinted, warmSepia, sepiaAmount)
            + colorMatrix(tinted, result, "saturate", saturation);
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
