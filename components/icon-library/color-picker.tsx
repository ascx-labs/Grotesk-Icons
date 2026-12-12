import { ICON_GRADIENTS } from "@/lib/icon-gradients";
import { useThemeIconColor } from "@/components/theme-toggle";
import { COLOR_PRESETS } from "./constants";

export function ColorPicker({ color, onColorChange }: Readonly<{ color: string; onColorChange: (value: string) => void }>) {
  const themeIconColor = useThemeIconColor();
  return (
      <section className="max-w-48">
        <div className="flex min-h-9 flex-wrap items-center gap-1.5">{COLOR_PRESETS.map((preset) => <button key={preset.label} type="button" title={preset.label} aria-label={preset.label} aria-pressed={color === preset.value} onClick={() => onColorChange(preset.value)} className={`h-6 w-6 rounded-full border transition-transform ${color === preset.value ? "scale-110 ring-2 ring-neutral-900 dark:ring-white ring-offset-2 dark:ring-offset-neutral-900" : "border-neutral-300 dark:border-neutral-700"}`} style={{ background: ICON_GRADIENTS[preset.value] ? `linear-gradient(135deg, ${ICON_GRADIENTS[preset.value].join(", ")})` : preset.value === "currentColor" ? themeIconColor : preset.value }} />)}
        </div>
      </section>
  );
}
