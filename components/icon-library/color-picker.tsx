import { ICON_GRADIENTS } from "@/lib/icon-gradients";
import { COLOR_PRESETS } from "./constants";

export function ColorPicker({ color, onColorChange }: Readonly<{ color: string; onColorChange: (value: string) => void }>) {
  return (
      <section className="max-w-80">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">Color</h2>
        <div className="flex min-h-9 flex-wrap items-center gap-2">{COLOR_PRESETS.map((preset) => <button key={preset.label} type="button" title={preset.label} aria-label={preset.label} aria-pressed={color === preset.value} onClick={() => onColorChange(preset.value)} className={`h-6 w-6 rounded-full border transition-transform ${color === preset.value ? "scale-110 ring-2 ring-neutral-900 dark:ring-white ring-offset-2 dark:ring-offset-neutral-900" : "border-neutral-300 dark:border-neutral-700"}`} style={{ background: ICON_GRADIENTS[preset.value] ? `linear-gradient(135deg, ${ICON_GRADIENTS[preset.value].join(", ")})` : preset.value === "currentColor" ? "#ffffff" : preset.value }} />)}
        </div>
      </section>
  );
}
