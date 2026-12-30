import type { SVGProps } from "react";

const make = (d: string, name: string) => {
  const Icon = (p: SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...p}>
      <path d={d} />
    </svg>
  );
  Icon.displayName = name;
  return Icon;
};

export const CheckIcon = /* @__PURE__ */ make("M5 12.5l4.5 4.5L19 7.5", "CheckIcon");
export const MinusIcon = /* @__PURE__ */ make("M6 12h12", "MinusIcon");
export const PlusIcon = /* @__PURE__ */ make("M12 6v12M6 12h12", "PlusIcon");
export const CloseIcon = /* @__PURE__ */ make("M7 7l10 10M17 7L7 17", "CloseIcon");
export const ChevronDownIcon = /* @__PURE__ */ make("M6.5 9.5L12 15l5.5-5.5", "ChevronDownIcon");
export const ChevronLeftIcon = /* @__PURE__ */ make("M14.5 6.5L9 12l5.5 5.5", "ChevronLeftIcon");
export const ChevronRightIcon = /* @__PURE__ */ make("M9.5 6.5L15 12l-5.5 5.5", "ChevronRightIcon");
export const CalendarIcon = /* @__PURE__ */ make("M5 7.5A1.5 1.5 0 016.5 6h11A1.5 1.5 0 0119 7.5v10a1.5 1.5 0 01-1.5 1.5h-11A1.5 1.5 0 015 17.5zM5 10.5h14M9 4v3.5M15 4v3.5", "CalendarIcon");
export const SuccessIcon = /* @__PURE__ */ make("M12 21a9 9 0 100-18 9 9 0 000 18zM8.5 12.3l2.5 2.4 4.6-4.9", "SuccessIcon");
export const InfoIcon = /* @__PURE__ */ make("M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5M12 7.8v.1", "InfoIcon");
export const WarningIcon = /* @__PURE__ */ make("M12 4.2L2.9 19.5h18.2zM12 10v4M12 16.8v.1", "WarningIcon");
export const DangerIcon = /* @__PURE__ */ make("M12 21a9 9 0 100-18 9 9 0 000 18zM12 7.5v5.5M12 16.2v.1", "DangerIcon");
export const EyeIcon = /* @__PURE__ */ make("M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 14.8a2.8 2.8 0 100-5.6 2.8 2.8 0 000 5.6z", "EyeIcon");
export const EyeOffIcon = /* @__PURE__ */ make("M4 4l16 16M9.9 5.8A9 9 0 0112 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 01-2.6 3.3M6.4 7.4A15.6 15.6 0 002.5 12S6 18.5 12 18.5a9.3 9.3 0 004.2-1M10 10.1a2.8 2.8 0 003.9 3.9", "EyeOffIcon");
export const TrendUpIcon = /* @__PURE__ */ make("M12 19V5.5M6 11.5l6-6 6 6", "TrendUpIcon");
export const TrendDownIcon = /* @__PURE__ */ make("M12 5v13.5M6 12.5l6 6 6-6", "TrendDownIcon");
export const ExternalIcon = /* @__PURE__ */ make("M14 5h5v5M19 5l-8.5 8.5M10 6H7a2 2 0 00-2 2v9a2 2 0 002 2h9a2 2 0 002-2v-3", "ExternalIcon");
export const SearchIcon = /* @__PURE__ */ make("M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM15 15l5 5", "SearchIcon");
export const SortIcon = /* @__PURE__ */ make("M7.5 9 12 4.5 16.5 9M7.5 15l4.5 4.5 4.5-4.5", "SortIcon");
export const UploadIcon = /* @__PURE__ */ make("M12 15V3.5M7.5 8l4.5-4.5L16.5 8M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4", "UploadIcon");
export const FileIcon = /* @__PURE__ */ make("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9l-6-6ZM13 3v6h6M9 13h6M9 17h4", "FileIcon");
