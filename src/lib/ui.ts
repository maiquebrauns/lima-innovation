/** Shared layout + button class recipes for the "Planta de obra" system. */

export const container = "mx-auto w-full max-w-[1280px] px-5 sm:px-8";

type ButtonVariant = "primary" | "secondary" | "ghost-light" | "ghost-dark";
type ButtonSize = "md" | "lg";

/*
 * Buttons respond clearly to the pointer: they lift and cast a shadow on hover,
 * press down on click, and any `.btn-arrow` icon inside slides forward.
 * Reduced-motion users get the colour change only.
 */
const base =
  "group/btn inline-flex items-center justify-center gap-2 rounded-[3px] font-semibold select-none " +
  "transition-[background-color,color,border-color,box-shadow,transform] duration-200 ease-out " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] " +
  "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 " +
  "disabled:pointer-events-none disabled:opacity-60 cursor-pointer";

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 text-[15px]",
  lg: "min-h-13 px-6 text-base",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-cedar text-paper shadow-[0_2px_0_var(--color-cedar-dark)] hover:bg-cedar-dark " +
    "hover:shadow-[0_10px_24px_-6px_rgba(164,90,42,0.55)] active:shadow-none",
  secondary:
    "border border-forest text-forest hover:bg-forest hover:text-paper " +
    "hover:shadow-[0_10px_24px_-8px_rgba(31,48,43,0.45)] active:shadow-none",
  "ghost-light":
    "border border-paper/60 text-paper hover:border-paper hover:bg-paper hover:text-forest " +
    "hover:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)] active:shadow-none",
  "ghost-dark":
    "text-forest underline decoration-cedar decoration-2 underline-offset-4 hover:text-cedar px-0 hover:translate-y-0",
};

export function button(variant: ButtonVariant = "primary", size: ButtonSize = "md"): string {
  return `${base} ${sizes[size]} ${variants[variant]}`;
}

/** Class for an arrow icon inside a button: slides forward on hover. */
export const btnArrow = "btn-arrow h-4 w-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-1";
