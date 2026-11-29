import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type CSSProperties,
} from "react";
import { loadSakuga, type SakugaName } from "../lib/sakuga";

/**
 * React wrappers for the Sakuga VFX custom elements (public/sakuga-vfx/*.js).
 *
 * React renders each element EMPTY and we set its light-DOM content ourselves,
 * so React never has to remove nodes a component may have moved. Properties are
 * set only after the element is upgraded (setting them earlier shadows the
 * component's accessors).
 */
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

function whenUpgraded(el: HTMLElement, tag: string, fn: () => void) {
  if (customElements.get(tag)) return fn();
  void customElements.whenDefined(tag).then(() => {
    for (const k of ["checked", "disabled", "value"]) {
      if (Object.prototype.hasOwnProperty.call(el, k))
        delete (el as unknown as Record<string, unknown>)[k];
    }
    fn();
  });
}

function setText(el: HTMLElement | null, text: string) {
  if (el && el.textContent !== text) el.textContent = text;
}
function setOptions(el: HTMLElement | null, opts: { v: string; t: string; on?: boolean }[]) {
  if (!el) return;
  const html = opts
    .map((o) => {
      const opt = document.createElement("option");
      opt.value = o.v;
      opt.textContent = o.t;
      if (o.on) opt.setAttribute("selected", "");
      return opt.outerHTML;
    })
    .join("");
  if (el.innerHTML !== html) el.innerHTML = html;
}
function useEvent(ref: { current: HTMLElement | null }, type: string, fn?: (e: Event) => void) {
  const f = useRef(fn);
  f.current = fn;
  useEffect(() => {
    const e = ref.current;
    if (!e) return;
    const h = (ev: Event) => f.current?.(ev);
    e.addEventListener(type, h);
    return () => e.removeEventListener(type, h);
  }, [ref, type]);
}
function useLoad(name: SakugaName) {
  useEffect(() => {
    void loadSakuga([name]);
  }, [name]);
}

/* ── Button ── */
type SKButtonEl = HTMLElement & {
  done?: (ms?: number) => void;
  impact?: () => void;
  disabled?: boolean;
};
export interface SakugaButtonHandle {
  done: () => void;
  impact: () => void;
}
export const SakugaButton = forwardRef<
  SakugaButtonHandle,
  {
    children: string;
    type?: "button" | "submit";
    variant?: "secondary";
    disabled?: boolean;
    onClick?: () => void;
  }
>(function SakugaButton({ children, type = "button", variant, disabled, onClick }, ref) {
  const el = useRef<SKButtonEl>(null);
  useImperativeHandle(
    ref,
    () => ({ done: () => el.current?.done?.(), impact: () => el.current?.impact?.() }),
    [],
  );
  useIso(() => setText(el.current, children), [children]);
  useEffect(() => {
    const e = el.current;
    if (!e) return;
    if (disabled) e.setAttribute("disabled", "");
    else e.removeAttribute("disabled");
    whenUpgraded(e, "sakuga-button", () => (e.disabled = Boolean(disabled)));
  }, [disabled]);
  useEvent(el, "click", onClick ? () => onClick() : undefined);
  return (
    <span className="sc-sk-wrap">
      <sakuga-button ref={el} type={type} variant={variant} />
    </span>
  );
});

/* ── Checkbox ── */
export function SakugaCheckbox({
  id,
  name,
  checked,
  onChange,
  children,
  invalid,
  describedBy,
}: {
  id?: string;
  name: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  children: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  const el = useRef<HTMLElement & { checked?: boolean }>(null);
  useIso(() => setText(el.current, children), [children]);
  useEffect(() => {
    const e = el.current;
    if (!e) return;
    if (checked) e.setAttribute("checked", "");
    else e.removeAttribute("checked");
    whenUpgraded(e, "sakuga-checkbox", () => {
      if (e.checked !== checked) e.checked = checked;
    });
  }, [checked]);
  useEvent(el, "change", () => onChange(Boolean(el.current?.checked)));
  return (
    <sakuga-checkbox
      ref={el}
      id={id}
      name={name}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
    />
  );
}

/* ── Tabs ── */
export function SakugaTabs({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: string[];
  selected: number;
  onSelect: (i: number) => void;
}) {
  const el = useRef<HTMLElement>(null);
  useIso(
    () =>
      setOptions(
        el.current,
        options.map((t, i) => ({ v: String(i), t, on: i === selected })),
      ),
    [options.join("|")],
  );
  useEvent(el, "change", (ev) => {
    const i = (ev as CustomEvent<{ index: number }>).detail?.index;
    if (typeof i === "number") onSelect(i);
  });
  return <sakuga-tabs ref={el} label={label} selected={selected} />;
}

/* ── Radio group ── */
export function SakugaRadio({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  useLoad("radio");
  const el = useRef<HTMLElement & { value?: string }>(null);
  useIso(
    () =>
      setOptions(
        el.current,
        options.map((o) => ({ v: o.value, t: o.label, on: o.value === value })),
      ),
    [options.map((o) => o.value).join("|")],
  );
  useEffect(() => {
    const e = el.current;
    if (e) whenUpgraded(e, "sakuga-radio", () => e.value !== value && (e.value = value));
  }, [value]);
  useEvent(el, "change", () => onChange(String(el.current?.value ?? "")));
  return <sakuga-radio ref={el} label={label} value={value} />;
}

/* ── Slider ── */
export function SakugaSlider({
  label,
  min,
  max,
  step = 1,
  unit,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  value: number;
  onChange: (v: number) => void;
}) {
  useLoad("slider");
  const el = useRef<HTMLElement & { value?: string }>(null);
  useEffect(() => {
    const e = el.current;
    if (e)
      whenUpgraded(
        e,
        "sakuga-slider",
        () => String(e.value) !== String(value) && (e.value = String(value)),
      );
  }, [value]);
  useEvent(el, "input", () => onChange(Number(el.current?.value)));
  return (
    <sakuga-slider
      ref={el}
      label={label}
      min={min}
      max={max}
      step={step}
      unit={unit}
      value={value}
    />
  );
}

/* ── Toggle (≈500 KB of painted frames; loaded only where used) ── */
export function SakugaToggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  useLoad("toggle");
  const el = useRef<HTMLElement & { checked?: boolean }>(null);
  useEffect(() => {
    const e = el.current;
    if (!e) return;
    if (checked) e.setAttribute("checked", "");
    else e.removeAttribute("checked");
    whenUpgraded(e, "sakuga-toggle", () => e.checked !== checked && (e.checked = checked));
  }, [checked]);
  useEvent(el, "change", () => onChange(Boolean(el.current?.checked)));
  return <sakuga-toggle ref={el} label={label} />;
}

/* ── Rating ── */
export function SakugaRating({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  useLoad("rating");
  const el = useRef<HTMLElement & { value?: number | string }>(null);
  useEffect(() => {
    const e = el.current;
    if (e) whenUpgraded(e, "sakuga-rating", () => Number(e.value) !== value && (e.value = value));
  }, [value]);
  useEvent(el, "change", () => onChange(Number(el.current?.value ?? 0)));
  return <sakuga-rating ref={el} label={label} value={value} />;
}

/* ── Progress ── */
export interface SakugaProgressHandle {
  set: (n: number) => void;
  reset: () => void;
}
export const SakugaProgress = forwardRef<
  SakugaProgressHandle,
  { label: string; style?: CSSProperties }
>(function SakugaProgress({ label, style }, ref) {
  useLoad("progress");
  const el = useRef<HTMLElement & { set?: (n: number) => void; reset?: () => void }>(null);
  useImperativeHandle(
    ref,
    () => ({ set: (n) => el.current?.set?.(n), reset: () => el.current?.reset?.() }),
    [],
  );
  return <sakuga-progress ref={el} label={label} style={style} />;
});

/* ── Input (text, email, tel, search) ── */
export function SakugaInput({
  id,
  name,
  type = "text",
  label,
  placeholder,
  value,
  autoComplete,
  invalid,
  onChange,
}: {
  id?: string;
  name: string;
  type?: "text" | "email" | "tel" | "search";
  label: string;
  placeholder?: string;
  value: string;
  autoComplete?: string;
  invalid?: boolean;
  onChange: (v: string) => void;
}) {
  const el = useRef<HTMLElement & { value?: string }>(null);
  useEffect(() => {
    const e = el.current;
    if (e) whenUpgraded(e, "sakuga-input", () => e.value !== value && (e.value = value));
  }, [value]);
  useEvent(el, "input", () => onChange(String(el.current?.value ?? "")));
  return (
    <sakuga-input
      ref={el}
      id={id}
      name={name}
      type={type}
      label={label}
      placeholder={placeholder}
      value={value}
      autocomplete={autoComplete}
      data-invalid={invalid ? "true" : undefined}
    />
  );
}

/* ── Tooltip ── */
export function SakugaHint({ text }: { text: string }) {
  return <sakuga-tooltip text={text} aria-label={text} />;
}
