function renderRgbSplit(distance, angle, input, result) {
  const radians = angle * Math.PI / 180;
  const dx = distance * Math.cos(radians);
  const dy = distance * Math.sin(radians);
  const markup = `<feColorMatrix in="${input}" result="${result}-r" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/>
    <feOffset in="${result}-r" dx="${dx}" dy="${dy}" result="${result}-red"/>
    <feColorMatrix in="${input}" result="${result}-green" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"/>
    <feColorMatrix in="${input}" result="${result}-b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"/>
    <feOffset in="${result}-b" dx="${-dx}" dy="${-dy}" result="${result}-blue"/>
    <feBlend in="${result}-red" in2="${result}-green" mode="screen" result="${result}-rg"/>
    <feBlend in="${result}-rg" in2="${result}-blue" mode="screen" result="${result}"/>`;
  return { markup, padding: distance };
}

function createScene(root, { ticksPerSecond }) {
  const style = getComputedStyle(root);
  const periodTicks = Number.parseFloat(style.getPropertyValue("--pulse-period-ms")) * ticksPerSecond / 1000;
  const maxDistance = Number.parseFloat(style.getPropertyValue("--pulse-max-distance-px"));
  const angle = Number.parseFloat(style.getPropertyValue("--pulse-angle-deg"));
  if (!Number.isFinite(periodTicks) || periodTicks <= 0
      || !(maxDistance >= 0 && maxDistance <= 32) || !(angle >= -180 && angle <= 180)) {
    throw new Error("Invalid RGB Pulse period, distance, or angle");
  }

  return {
    renderFrame({ timeTicks }) {
      const cycle = (timeTicks % periodTicks) / periodTicks;
      const distance = maxDistance * (1 - Math.cos(2 * Math.PI * cycle)) / 2;
      if (distance === 0) return undefined;
      return {
        key: distance,
        render: (input, result) => renderRgbSplit(distance, angle, input, result),
      };
    },
  };
}

export default SFrame.defineClip({
  type: "effect",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
});
