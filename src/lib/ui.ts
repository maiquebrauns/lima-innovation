/** Shared layout + button class recipes for the "Planta de obra" system. */

export const container = "mx-auto w-full max-w-[1280px] px-5 sm:px-8";

type ButtonVariant = "primary" | "secondary" | "ghost-light" | "ghost-dark";
type ButtonSize = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[2px] font-semibold " +
  "transition-[background-color,color,border-color] duration-200 " +
  "disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer";

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 text-[15px]",
  lg: "min-h-13 px-6 text-base",
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-cedar text-paper hover:bg-cedar-dark",
  secondary: "border border-forest text-forest hover:bg-forest hover:text-paper",
  "ghost-light": "border border-paper/60 text-paper hover:bg-paper hover:text-forest",
  "ghost-dark": "text-forest underline decoration-cedar decoration-2 underline-offset-4 hover:text-cedar px-0",
};

export function button(variant: ButtonVariant = "primary", size: ButtonSize = "md"): string {
  return `${base} ${sizes[size]} ${variants[variant]}`;
}
