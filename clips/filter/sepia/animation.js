import { blendColorMatrix } from "./color-svg.js";

const sepia = [
  [0.393, 0.769, 0.189],
  [0.349, 0.686, 0.168],
  [0.272, 0.534, 0.131],
];

function createScene() {
  return {
    renderFrame({ params: { intensity } }) {
      if (intensity === 0) return undefined;
      return {
        key: intensity,
        render(input, result) {
          return { markup: blendColorMatrix(input, result, sepia, intensity), padding: 0 };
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
