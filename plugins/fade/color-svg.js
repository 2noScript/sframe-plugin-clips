export function colorMatrix(input, result, type, values) {
  return `<feColorMatrix in="${input}" result="${result}" type="${type}" values="${values}"/>`;
}

export function blendColorMatrix(input, result, target, amount) {
  const matrix = target.map((row, output) => {
    const channels = row.map((value, input) => value * amount + (output === input ? 1 - amount : 0));
    return `${channels.join(" ")} 0 0`;
  });
  return colorMatrix(input, result, "matrix", `${matrix.join(" ")} 0 0 0 1 0`);
}

export function linearColor(input, result, slope, intercept) {
  const channels = ["R", "G", "B"].map(channel =>
    `<feFunc${channel} type="linear" slope="${slope}" intercept="${intercept}"/>`).join("");
  return `<feComponentTransfer in="${input}" result="${result}">${channels}</feComponentTransfer>`;
}
