import { cx } from "../cx.js";
const buttonClass = ({ variant = "secondary", size = "md", fullWidth = false } = {}) => cx("rv-btn", `rv-btn--${variant}`, `rv-btn--${size}`, fullWidth && "rv-btn--full");
export {
  buttonClass
};
