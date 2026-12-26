const breakpoints = { sm: 640, md: 900, lg: 1200 };
const order = ["base", "sm", "md", "lg"];
function responsive(rules) {
  const style = {};
  const marks = [];
  for (const { css, key, value, to = String, initial = "initial" } of rules) {
    if (value === void 0) continue;
    if (typeof value !== "object") {
      style[css] = to(value);
      continue;
    }
    let now = initial;
    for (const bp of order) {
      if (value[bp] !== void 0) now = to(value[bp]);
      style[`--rv-l-${key}-${bp}`] = now;
    }
    marks.push(key);
  }
  return { style, "data-rv-r": marks.length ? marks.join(" ") : void 0 };
}
const rule = (css, key, value, to, initial) => ({ css, key, value, to, initial });
export {
  breakpoints,
  responsive,
  rule
};
