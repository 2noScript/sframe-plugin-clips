import { blendColorMatrix } from "./color-svg.js";

const luminance = [0.2126, 0.7152, 0.0722];
const monochrome = [luminance, luminance, luminance];

export function mount() {
  return {
    renderFrame({ params: { intensity } }) {
      if (intensity === 0) return undefined;
      return {
        key: intensity,
        render(input, result) {
          return { markup: blendColorMatrix(input, result, monochrome, intensity), padding: 0 };
        },
      };
    },
  };
}
