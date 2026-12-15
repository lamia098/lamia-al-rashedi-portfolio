/** White iOS-style on/off switch. */
export function ToggleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      dir="ltr"
      onClick={() => onChange(!checked)}
      className={`inline-flex h-7 w-12 shrink-0 items-center rounded-full border border-border p-0.5 transition-colors duration-300 ${
        checked ? "bg-foreground" : "bg-foreground/10"
      }`}
    >
      <span
        className={`size-[1.375rem] rounded-full shadow-md transition-transform duration-300 ease-out ${
          checked ? "translate-x-5 bg-background" : "translate-x-0 bg-foreground"
        }`}
      />
    </button>
  );
}
