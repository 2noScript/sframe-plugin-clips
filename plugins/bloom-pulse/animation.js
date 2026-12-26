const radius = 12;
const threshold = 0.65;
const peakGlow = 0.75;

function createScene(_root, { ticksPerSecond }) {
  const periodTicks = 1.6 * ticksPerSecond;
  return {
    renderFrame({ timeTicks }) {
      const phase = (timeTicks % periodTicks) / periodTicks;
      const glow = peakGlow * (1 - Math.cos(2 * Math.PI * phase)) / 2;
      if (glow === 0) return undefined;

      return {
        key: glow,
        render(input, result) {
          const markup = `<feColorMatrix in="${input}" result="${result}-highlights" type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  .8504 2.8608 .2888 0 ${-4 * threshold}"/>
            <feGaussianBlur in="${result}-highlights" stdDeviation="${radius}" result="${result}-blur"/>
            <feComponentTransfer in="${result}-blur" result="${result}-glow"><feFuncA type="linear" slope="${glow}"/></feComponentTransfer>
            <feBlend in="${input}" in2="${result}-glow" mode="screen" result="${result}"/>`;
          return { markup, padding: radius * 3 };
        },
      };
    },
  };
}

export default SFrame.defineClip({
  type: "effect",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
});
