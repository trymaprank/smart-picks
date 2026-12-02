export type LandingThemePreset = "default" | "light" | "dark" | "promo" | "sale" | "launch" | string | undefined;
export type LandingBackgroundPreset = "white" | "lightGray" | "dark" | "blue" | "gradient" | string | undefined;
export type LandingTextPreset = "light" | "dark" | "blue" | string | undefined;
export type LandingButtonPreset = "blue" | "dark" | "gradient" | string | undefined;
export type LandingSectionSpacing = "compact" | "normal" | "spacious" | string | undefined;
export type LandingTextAlignment = "left" | "center" | "right" | string | undefined;

export type LandingThemeInput = {
  themePreset?: LandingThemePreset;
  backgroundColor?: LandingBackgroundPreset;
  textColor?: LandingTextPreset;
  buttonColor?: LandingButtonPreset;
  sectionSpacing?: LandingSectionSpacing;
  textAlignment?: LandingTextAlignment;
};

function proseInvertIfLightText(textColor?: string) {
  return textColor === "light" || textColor === "blue" ? "prose-invert" : "";
}

export function resolveLandingShellClasses(theme: LandingThemeInput) {
  const preset = theme.themePreset ?? "default";

  // Base shell: page background + default text/border tone for non-prose UI bits.
  const presetShell: Record<string, string> = {
    default: "bg-[#F8FAFC] text-slate-900",
    light: "bg-white text-slate-900",
    dark: "bg-slate-950 text-slate-50",
    promo: "bg-gradient-to-br from-fuchsia-950 via-indigo-950 to-slate-950 text-slate-50",
    sale: "bg-gradient-to-br from-rose-950 via-orange-950 to-slate-950 text-slate-50",
    launch: "bg-gradient-to-br from-cyan-950 via-indigo-950 to-slate-950 text-slate-50"
  };

  const bg = theme.backgroundColor ?? "gradient";
  const bgOverride: Record<string, string> = {
    white: "bg-white",
    lightGray: "bg-slate-100",
    dark: "bg-slate-950",
    blue: "bg-slate-900",
    gradient: "bg-gradient-to-br from-[#0B1120] via-[#0F172A] to-[#1E293B]"
  };

  const text = theme.textColor ?? "dark";
  const textOverride: Record<string, string> = {
    light: "text-slate-50",
    dark: "text-slate-900",
    blue: "text-indigo-50"
  };

  // If editors choose explicit background/text presets, they win over the theme preset shell colors.
  const shellFromOverrides = `${bgOverride[String(bg)] ?? ""} ${textOverride[String(text)] ?? ""}`.trim();

  return {
    shell: (shellFromOverrides || presetShell[String(preset)] || presetShell.default).trim(),
    proseInvert: proseInvertIfLightText(String(text))
  };
}

export function resolveLandingSectionSpacingClass(sectionSpacing?: string) {
  switch (String(sectionSpacing ?? "normal")) {
    case "compact":
      return "py-10 sm:py-12";
    case "spacious":
      return "py-20 sm:py-28";
    default:
      return "py-14 sm:py-20";
  }
}

export function resolveLandingTextAlignClass(textAlignment?: string) {
  switch (String(textAlignment ?? "left")) {
    case "center":
      return "text-center";
    case "right":
      return "text-right";
    default:
      return "text-left";
  }
}

export function resolveLandingButtonClass(buttonColor?: string) {
  switch (String(buttonColor ?? "blue")) {
    case "dark":
      return "bg-slate-900 hover:bg-slate-800 focus:ring-slate-500/30";
    case "gradient":
      return "bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-rose-600 hover:brightness-110 focus:ring-fuchsia-500/30";
    default:
      return "bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500/30";
  }
}

export function resolveLandingImageStyleClasses(styles?: string[] | null) {
  const s = new Set((styles ?? []).filter(Boolean).map(String));
  const classes: string[] = [];

  if (s.has("rounded")) classes.push("rounded-2xl");
  if (s.has("shadow")) classes.push("shadow-xl");
  if (s.has("border")) classes.push("ring-1 ring-white/15");
  if (s.has("fullWidth")) classes.push("w-full");

  return classes.join(" ").trim();
}
