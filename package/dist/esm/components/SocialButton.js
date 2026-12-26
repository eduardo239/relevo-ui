"use client";
import { jsx } from "react/jsx-runtime";
import { forwardRef } from "react";
import { cx } from "../utils.js";
import { Button } from "./Button.js";
import { useRelevo } from "./Provider.js";
const names = { google: "Google", apple: "Apple", github: "GitHub", gitlab: "GitLab", microsoft: "Microsoft", facebook: "Facebook", linkedin: "LinkedIn", discord: "Discord", slack: "Slack", x: "X" };
function initials(name) {
  const heads = name.match(/\p{Lu}|(?<=\s)\p{L}/gu) ?? [];
  return heads.length > 1 ? heads.slice(0, 2).join("").toUpperCase() : name.slice(0, 2);
}
const SocialButton = /* @__PURE__ */ forwardRef(function SocialButton2({ provider, icon, action = "continue", iconOnly, label, fullWidth = !iconOnly, className, ...rest }, ref) {
  const { labels } = useRelevo();
  const name = names[provider] ?? provider;
  const text = label ?? `${{ continue: labels.continueWith, signin: labels.signInWith, signup: labels.signUpWith }[action]} ${name}`;
  const mark = /* @__PURE__ */ jsx("span", { className: "rv-social__mark", "aria-hidden": "true", "data-initials": icon ? void 0 : initials(name), children: icon });
  return /* @__PURE__ */ jsx(Button, { ref, fullWidth, "aria-label": iconOnly ? text : void 0, ...rest, startIcon: iconOnly ? void 0 : mark, endIcon: iconOnly || !fullWidth ? void 0 : /* @__PURE__ */ jsx("span", {}), className: cx("rv-social", iconOnly && "rv-btn--icon", className), children: iconOnly ? mark : text });
});
export {
  SocialButton
};
