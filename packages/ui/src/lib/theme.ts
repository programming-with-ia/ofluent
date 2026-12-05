// Windows accent palette.
export const fluentColors = [
  { name: "Yellow Gold", value: "#ffb900" },
  { name: "Gold", value: "#ff8c00" },
  { name: "Orange Bright", value: "#f7630c" },
  { name: "Orange Dark", value: "#ca5010" },
  { name: "Rust", value: "#da3b01" },
  { name: "Pale Rust", value: "#ef6950" },
  { name: "Brick Red", value: "#d13438" },
  { name: "Mod Red", value: "#ff4343" },
  { name: "Pale Red", value: "#e74856" },
  { name: "Red", value: "#e81123" },
  { name: "Rose Bright", value: "#ea005e" },
  { name: "Rose", value: "#c30052" },
  { name: "Plum Light", value: "#e3008c" },
  { name: "Plum", value: "#bf0077" },
  { name: "Orchid Light", value: "#bf0077" },
  { name: "Orchid", value: "#9a0089" },
  { name: "Default Blue", value: "#0078d7" },
  { name: "Navy Blue", value: "#0063b1" },
  { name: "Purple Shadow", value: "#8e8cd8" },
  { name: "Purple Shadow Dark", value: "#6b69d6" },
  { name: "Iris Pastel", value: "#8764b8" },
  { name: "Iris Spring", value: "#744da9" },
  { name: "Violet Red Light", value: "#b146c2" },
  { name: "Violet Red", value: "#881798" },
  { name: "Cool Blue Bright", value: "#0099bc" },
  { name: "Cool Blue", value: "#2d7d9a" },
  { name: "Seafoam", value: "#00b7c3" },
  { name: "Seafoam Teal", value: "#038387" },
  { name: "Mint Light", value: "#00b294" },
  { name: "Mint Dark", value: "#018574" },
  { name: "Turf Green", value: "#00cc6a" },
  { name: "Sport Green", value: "#10893e" },
  { name: "Gray", value: "#7a7574" },
  { name: "Gray Brown", value: "#5d5a58" },
  { name: "Steel Blue", value: "#68768a" },
  { name: "Metal Blue", value: "#515c6b" },
  { name: "Pale Moss", value: "#567c73" },
  { name: "Moss", value: "#486860" },
  { name: "Meadow Green", value: "#498205" },
  { name: "Green", value: "#107c10" },
  { name: "Overcast", value: "#767676" },
  { name: "Storm", value: "#4c4a48" },
  { name: "Blue Gray", value: "#69797e" },
  { name: "Gray Dark", value: "#4a5459" },
  { name: "Liddy Green", value: "#647c64" },
  { name: "Sage", value: "#525e54" },
  { name: "Camouflage Desert", value: "#847545" },
  { name: "Camouflage", value: "#7e735f" },
] as const;

export const defaultAccent = "#0078d7";

// HSV adjustments for accent shades.
export function accentTokens(hex: string, dark: boolean) {
  const rgb = [1, 3, 5].map(
    (offset) => Number.parseInt(hex.slice(offset, offset + 2), 16) / 255,
  );
  const [r, g, b] = rgb;
  const max = Math.max(...rgb);
  const min = Math.min(...rgb);
  const delta = max - min;
  const hue =
    delta === 0
      ? 0
      : ((max === r
          ? (g - b) / delta
          : max === g
            ? (b - r) / delta + 2
            : (r - g) / delta + 4) +
          6) %
        6;
  const saturation = max === 0 ? 0 : delta / max;

  function shade(saturationFactor: number, valueFactor: number) {
    const s = Math.min(saturation * saturationFactor, 1);
    const v = Math.min(valueFactor, 1);
    const chroma = v * s;
    const x = chroma * (1 - Math.abs((hue % 2) - 1));
    const channels = [
      [chroma, x, 0],
      [x, chroma, 0],
      [0, chroma, x],
      [0, x, chroma],
      [x, 0, chroma],
      [chroma, 0, x],
    ][Math.floor(hue)];
    return `#${channels
      .map((channel) =>
        Math.round((channel + v - chroma + Number.EPSILON) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")}`;
  }

  const primary = dark ? shade(0.84, 1) : hex;
  const hover = dark ? shade(0.84, 0.9) : shade(1, max * 1.05);
  const active = dark ? shade(0.84 * 0.977, 0.82) : shade(0.65, max * 1.05);
  // Choose the foreground with the strongest minimum contrast across all states.
  const luminances = [primary, hover, active].map((color) => {
    const channels = [1, 3, 5].map((offset) => {
      const channel =
        Number.parseInt(color.slice(offset, offset + 2), 16) / 255;
      return channel <= 0.04045
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  });
  const blackContrast = Math.min(
    ...luminances.map((value) => (value + 0.05) / 0.05),
  );
  const whiteContrast = Math.min(
    ...luminances.map((value) => 1.05 / (value + 0.05)),
  );
  return {
    "--primary": primary,
    "--primary-hover": hover,
    "--primary-active": active,
    "--primary-foreground":
      blackContrast > whiteContrast ? "#000000" : "#ffffff",
  };
}
