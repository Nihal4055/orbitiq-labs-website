/** JSX typings for the Sakuga VFX custom elements (public/sakuga-vfx/*.js). */
import type { DetailedHTMLProps, HTMLAttributes } from "react";

type SK<T = object> = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & T;
type Num = number | string;

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "sakuga-button": SK<{
        variant?: "secondary";
        type?: "button" | "submit";
        disabled?: boolean;
      }>;
      "sakuga-checkbox": SK<{
        name?: string;
        value?: string;
        checked?: boolean;
        disabled?: boolean;
      }>;
      "sakuga-tabs": SK<{ label?: string; selected?: Num }>;
      "sakuga-toast": SK<{ duration?: Num }>;
      "sakuga-tooltip": SK<{ text?: string }>;
      "sakuga-input": SK<{
        name?: string;
        type?: string;
        label?: string;
        placeholder?: string;
        value?: string;
        autocomplete?: string;
      }>;
      "sakuga-radio": SK<{ label?: string; value?: string; name?: string }>;
      "sakuga-slider": SK<{
        label?: string;
        min?: Num;
        max?: Num;
        step?: Num;
        unit?: string;
        value?: Num;
      }>;
      "sakuga-toggle": SK<{ label?: string; checked?: boolean }>;
      "sakuga-rating": SK<{ label?: string; value?: Num; name?: string }>;
      "sakuga-progress": SK<{ label?: string; value?: Num }>;
    }
  }
}
