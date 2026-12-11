const fonts = {
  sans: "system-ui, sans-serif",
  serif: "ui-serif, Georgia, serif",
  mono: "ui-monospace, monospace",
};

const weights = { regular: "400", semibold: "600", bold: "700" };

export function mount(root) {
  const paragraph = root.querySelector(".clip-text");
  const text = root.querySelector("[data-clip-text-box]");

  let previousParams;
  return {
    renderFrame({ params }) {
      if (params === previousParams) return;
      text.textContent = params.content;
      text.style.fontFamily = fonts[params.font_family];
      text.style.fontSize = `${params.font_size}px`;
      text.style.letterSpacing = `${params.letter_spacing}px`;
      paragraph.style.lineHeight = String(params.line_height);
      text.style.color = params.color;
      text.style.textAlign = params.alignment;
      text.style.fontWeight = weights[params.font_weight];
      text.style.fontStyle = params.italic ? "italic" : "normal";
      text.dataset.clipTextBox = params.box_width > 0 ? "fixed" : "auto";
      text.style.setProperty("--box-width", `${params.box_width}px`);
      previousParams = params;
    },
  };
}
