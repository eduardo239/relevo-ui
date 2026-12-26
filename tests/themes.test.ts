import { describe, expect, it } from "vitest";
import { contrast, createTheme, themes, themeToVars, type RelevoTheme } from "relevo-ui";

function check(name: string, t: RelevoTheme) {
  const grounds = { surface: t.surface, surfaceHi: t.surfaceHi, surfaceLo: t.surfaceLo, well: t.well };
  for (const [g, bg] of Object.entries(grounds)) {
    for (const k of ["ink", "inkSoft", "primaryInk"] as const) expect(contrast(t[k], bg), `${name}: ${k} sobre ${g}`).toBeGreaterThanOrEqual(4.5);
    expect(contrast(t.focus, bg), `${name}: focus sobre ${g}`).toBeGreaterThanOrEqual(3);
  }
  for (const bg of [t.primary, t.primaryHi, t.primaryLo]) expect(contrast(t.onPrimary, bg), `${name}: onPrimary sobre ${bg}`).toBeGreaterThanOrEqual(4.5);
  for (const bg of [t.surface, t.surfaceHi, t.surfaceLo, t.well]) expect(Math.max(contrast(t.star, bg), contrast(t.starEdge, bg)), `${name}: estrela`).toBeGreaterThanOrEqual(3);
  for (const k of ["success", "warning", "danger", "info"] as const) {
    const cap = (k[0]!.toUpperCase() + k.slice(1)) as "Success";
    expect(contrast(t[`on${cap}`], t[k]), `${name}: on${cap}`).toBeGreaterThanOrEqual(4.5);
    for (const bg of [t.surface, t.surfaceLo]) expect(contrast(t[`${k}Ink` as "successInk"], bg), `${name}: ${k}Ink`).toBeGreaterThanOrEqual(4.5);
  }
}

describe("contraste", () => {
  for (const [name, t] of Object.entries(themes)) it(`${name} passa no AA`, () => check(name, t));

  it.each([
    ["#e9e6f0", "#7a5bd0"],
    ["#ece4d6", "#d9673a"],
    ["#2b2d31", "#f2c14e"],
    ["#12303f", "#4fd1c5"],
    ["#ffffff", "#ffe066"],
    ["#101114", "#3b3bff"],
    ["#f3d9e2", "#c2185b"],
    ["#808080", "#808080"],
    ["#dddddd", "#767676"],
  ])("createTheme ajusta material %s com ação %s", (surface, primary) => {
    const t = createTheme({ surface, primary });
    for (const bg of [t.surface, t.surfaceLo, t.well]) {
      for (const c of [t.ink, t.inkSoft, t.primaryInk]) expect(contrast(c, bg)).toBeGreaterThanOrEqual(4.5);
      expect(contrast(t.focus, bg)).toBeGreaterThanOrEqual(3);
    }
    for (const p of [t.primary, t.primaryHi, t.primaryLo]) expect(contrast(t.onPrimary, p)).toBeGreaterThanOrEqual(4.5);
  });
});

it("createTheme respeita valores explícitos e recusa cor inválida", () => {
  const t = createTheme({ base: "nevoa", primary: "#0f766e", radiusControl: "8px" });
  expect(t.surface).toBe(themes.nevoa.surface);
  expect(t.radiusControl).toBe("8px");
  expect(themeToVars(t)["--rv-radius-control"]).toBe("8px");
  expect(() => createTheme({ primary: "verde" })).toThrow(/cor inválida/);
});
