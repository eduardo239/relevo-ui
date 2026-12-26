import { contrast, ensureContrast, luminance, mix, triplet } from "./color.js";
const sans = '"Figtree", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const porcelana = {
  colorScheme: "light",
  surface: "#e9e6e1",
  surfaceHi: "#f7f5f2",
  surfaceLo: "#ddd9d3",
  well: "#dcd8d2",
  backdrop: "#e9e6e1",
  ink: "#2b2926",
  inkSoft: "#5a564f",
  primary: "#a5dcc6",
  primaryHi: "#c0ecda",
  primaryLo: "#8accb2",
  onPrimary: "#14352a",
  primaryInk: "#14614a",
  focus: "#14785b",
  glow: "120 240 196",
  shade: "92 80 64",
  shadeAlpha: "1",
  light: "255 255 255",
  lightAlpha: "1",
  controlEdge: "rgb(92 80 64 / 0.24)",
  toneEdge: "0%",
  toneAura: "0%",
  success: "#a5dcc6",
  onSuccess: "#14352a",
  successInk: "#14614a",
  warning: "#e6d292",
  onWarning: "#3d3108",
  warningInk: "#6d5406",
  danger: "#e2918b",
  onDanger: "#3b0f0c",
  dangerInk: "#9c2b23",
  info: "#afcbe6",
  onInfo: "#132c44",
  infoInk: "#275581",
  star: "#f4bb3f",
  starEdge: "#8a5d06",
  radiusSmall: "10px",
  radiusControl: "999px",
  radiusCard: "24px",
  font: sans,
  faceOn: "none",
  faceOff: "none"
};
const nevoa = {
  colorScheme: "light",
  surface: "#e7ebf2",
  surfaceHi: "#f6f8fc",
  surfaceLo: "#d9dfe9",
  well: "#dbe1ea",
  backdrop: "#e7ebf2",
  ink: "#243442",
  inkSoft: "#4f5f70",
  primary: "#3766bf",
  primaryHi: "#4573cb",
  primaryLo: "#2a56a8",
  onPrimary: "#ffffff",
  primaryInk: "#2c58ab",
  focus: "#2f63c4",
  glow: "108 154 232",
  shade: "72 94 128",
  shadeAlpha: "0.95",
  light: "255 255 255",
  lightAlpha: "1",
  controlEdge: "rgb(72 94 128 / 0.24)",
  toneEdge: "0%",
  toneAura: "0%",
  success: "#b5dccb",
  onSuccess: "#12352a",
  successInk: "#1a6049",
  warning: "#ecdba6",
  onWarning: "#3b300c",
  warningInk: "#6b5310",
  danger: "#eaaab0",
  onDanger: "#43101a",
  dangerInk: "#9f2a3c",
  info: "#b7cdf1",
  onInfo: "#142c55",
  infoInk: "#2c58ab",
  star: "#f6bd3c",
  starEdge: "#85590a",
  radiusSmall: "10px",
  radiusControl: "16px",
  radiusCard: "20px",
  font: sans,
  faceOn: "none",
  faceOff: "none"
};
const mochi = {
  colorScheme: "light",
  surface: "#fce5ed",
  surfaceHi: "#fff6f9",
  surfaceLo: "#f6d5e1",
  well: "#f5d3df",
  backdrop: "radial-gradient(80% 60% at 0% 0%, #ffecdc 0%, rgb(255 236 220 / 0) 100%), radial-gradient(80% 70% at 100% 10%, #eadfff 0%, rgb(234 223 255 / 0) 100%), #fce5ed",
  ink: "#4d1c33",
  inkSoft: "#7d4460",
  primary: "#ff92b8",
  primaryHi: "#ffb6d0",
  primaryLo: "#f67da8",
  onPrimary: "#470b24",
  primaryInk: "#ab1c57",
  focus: "#cc2c6e",
  glow: "255 116 168",
  shade: "158 72 110",
  shadeAlpha: "0.95",
  light: "255 255 255",
  lightAlpha: "1",
  controlEdge: "rgb(158 72 110 / 0.25)",
  toneEdge: "0%",
  toneAura: "0%",
  success: "#b4ead2",
  onSuccess: "#0f3b2a",
  successInk: "#12614a",
  warning: "#ffe59c",
  onWarning: "#45340a",
  warningInk: "#74520a",
  danger: "#ff9c8c",
  onDanger: "#4a0f08",
  dangerInk: "#a82a1c",
  info: "#c6d6ff",
  onInfo: "#1c2c5e",
  infoInk: "#3a4fa6",
  star: "#ffc64a",
  starEdge: "#945c08",
  radiusSmall: "14px",
  radiusControl: "999px",
  radiusCard: "32px",
  font: '"Nunito", "Figtree", ui-rounded, "Hiragino Maru Gothic ProN", system-ui, sans-serif',
  faceOn: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cg fill='%23ff9dbd'%3E%3Cellipse cx='6.2' cy='15.5' rx='2.3' ry='1.5'/%3E%3Cellipse cx='19.8' cy='15.5' rx='2.3' ry='1.5'/%3E%3C/g%3E%3Cg fill='%234d1c33'%3E%3Ccircle cx='9' cy='12' r='1.6'/%3E%3Ccircle cx='17' cy='12' r='1.6'/%3E%3C/g%3E%3Cpath d='M10.7 15.300q2.300 2.400 4.600 0' fill='none' stroke='%234d1c33' stroke-width='1.4' stroke-linecap='round'/%3E%3C/svg%3E")`,
  faceOff: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'%3E%3Cg fill='%23ff9dbd'%3E%3Cellipse cx='6.2' cy='15.5' rx='2.3' ry='1.5'/%3E%3Cellipse cx='19.8' cy='15.5' rx='2.3' ry='1.5'/%3E%3C/g%3E%3Cg fill='none' stroke='%238a4a68' stroke-width='1.4' stroke-linecap='round'%3E%3Cpath d='M7.200 12.200q1.800 1.600 3.600 0M15.200 12.200q1.800 1.600 3.600 0'/%3E%3Cpath d='M12.200 16h1.6'/%3E%3C/g%3E%3C/svg%3E")`
};
const onix = {
  colorScheme: "dark",
  surface: "#2a2c31",
  surfaceHi: "#383b42",
  surfaceLo: "#212327",
  well: "#1b1d20",
  backdrop: "radial-gradient(110% 80% at 50% -12%, #434750 0%, #2b2d32 46%, #1c1e21 100%), #26282c",
  ink: "#f1f3f6",
  inkSoft: "#b7bcc6",
  primary: "#74dcf2",
  primaryHi: "#a3ebf9",
  primaryLo: "#4cc4de",
  onPrimary: "#04262e",
  primaryInk: "#8be3f5",
  focus: "#a9edfb",
  glow: "64 200 236",
  shade: "4 5 8",
  shadeAlpha: "2",
  light: "214 226 255",
  lightAlpha: "0.13",
  controlEdge: "rgb(200 214 240 / 0.2)",
  toneEdge: "65%",
  toneAura: "22%",
  success: "#28563f",
  onSuccess: "#d5f7e3",
  successInk: "#93e2b4",
  warning: "#665124",
  onWarning: "#fdf0cc",
  warningInk: "#f2d07c",
  danger: "#7d3440",
  onDanger: "#ffe3e7",
  dangerInk: "#ffa9b5",
  info: "#374d84",
  onInfo: "#e2eaff",
  infoInk: "#afc4ff",
  star: "#ffcd5e",
  starEdge: "#ffdf97",
  radiusSmall: "8px",
  radiusControl: "14px",
  radiusCard: "22px",
  font: sans,
  faceOn: "none",
  faceOff: "none"
};
const themes = { porcelana, nevoa, mochi, onix };
function createTheme({ base = "porcelana", ...input }) {
  const from = themes[base];
  const t = { ...from };
  if (input.surface) {
    const s = input.surface;
    const dark = luminance(s) < 0.18;
    const family = dark ? onix : nevoa;
    Object.assign(t, family, {
      radiusSmall: from.radiusSmall,
      radiusControl: from.radiusControl,
      radiusCard: from.radiusCard,
      font: from.font,
      faceOn: from.faceOn,
      faceOff: from.faceOff,
      primary: from.primary,
      surface: s,
      surfaceHi: mix(s, "#ffffff", dark ? 0.09 : 0.6),
      surfaceLo: mix(s, "#000000", dark ? 0.2 : 0.06),
      well: mix(s, "#000000", dark ? 0.32 : 0.05),
      backdrop: s,
      ink: ensureContrast(mix(s, dark ? "#ffffff" : "#000000", 0.82), [s], 9),
      shade: triplet(mix(s, "#000000", dark ? 0.88 : 0.6)),
      light: "255 255 255",
      lightAlpha: dark ? "0.1" : "1"
    });
    t.inkSoft = ensureContrast(mix(t.ink, s, 0.3), [s, t.surfaceLo, t.well], 4.6);
    t.controlEdge = `rgb(${dark ? "255 255 255" : t.shade} / 0.22)`;
    for (const k of ["success", "warning", "danger", "info"]) {
      const key = `${k}Ink`;
      t[key] = ensureContrast(t[key], [t.surface, t.surfaceLo], 4.5);
    }
  }
  if (input.primary || input.surface) {
    const p = input.primary ?? t.primary;
    const grounds = [t.surface, t.surfaceLo, t.well];
    t.primary = p;
    t.primaryHi = mix(p, "#ffffff", 0.24);
    t.primaryLo = mix(p, "#000000", 0.1);
    const lightInk = Math.min(contrast("#ffffff", t.primaryHi), contrast("#ffffff", p));
    const darkInk = mix(p, "#000000", 0.82);
    t.onPrimary = lightInk >= 4.5 || lightInk > contrast(darkInk, t.primaryLo) ? "#ffffff" : darkInk;
    if (contrast(t.onPrimary, p) < 4.5) t.onPrimary = contrast("#ffffff", p) >= 4.5 ? "#ffffff" : "#000000";
    if (contrast(t.onPrimary, t.primaryHi) < 4.5) t.primaryHi = p;
    if (contrast(t.onPrimary, t.primaryLo) < 4.5) t.primaryLo = p;
    t.primaryInk = ensureContrast(p, grounds, 4.6);
    t.focus = ensureContrast(p, grounds, 3.2);
    t.glow = triplet(p);
  }
  for (const [k, v] of Object.entries(input)) {
    if (v !== void 0) t[k] = v;
  }
  return t;
}
const kebab = (k) => k.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
function themeToVars(theme) {
  const { colorScheme, ...rest } = theme;
  const vars = { colorScheme };
  for (const [k, v] of Object.entries(rest)) vars[`--rv-${kebab(k)}`] = v;
  return vars;
}
function themesToCss() {
  const body = (t) => Object.entries(themeToVars(t)).map(([k, v]) => `${k === "colorScheme" ? "color-scheme" : k}:${v}`).join(";");
  return [
    `:root,[data-rv-theme="porcelana"],[data-rv-theme="auto"]{${body(porcelana)}}`,
    `[data-rv-theme="nevoa"]{${body(nevoa)}}`,
    `[data-rv-theme="mochi"]{${body(mochi)}}`,
    `[data-rv-theme="onix"]{${body(onix)}}`,
    `@media (prefers-color-scheme:dark){[data-rv-theme="auto"]{${body(onix)}}}`
  ].join("\n");
}
export {
  createTheme,
  mochi,
  nevoa,
  onix,
  porcelana,
  themeToVars,
  themes,
  themesToCss
};
