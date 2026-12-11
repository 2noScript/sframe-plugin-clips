import { colorMatrix, linearColor } from "./color-svg.js";

export function mount() {
  return {
    renderFrame({ params: { intensity } }) {
      if (intensity === 0) return undefined;
      const contrast = 1 - 0.28 * intensity;
      const saturation = 1 - 0.24 * intensity;
      const brightness = 1 + 0.08 * intensity;
      return {
        key: intensity,
        render(input, result) {
          const faded = `${result}-faded`;
          const saturated = `${result}-saturated`;
          const markup = linearColor(input, faded, contrast, (1 - contrast) / 2)
            + colorMatrix(faded, saturated, "saturate", saturation)
            + linearColor(saturated, result, brightness, 0);
          return { markup, padding: 0 };
        },
      };
    },
  };
}
