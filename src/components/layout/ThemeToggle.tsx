import { Moon, Sun } from "lucide-react";
import { useContent } from "../../data";
import { useTheme } from "../../hooks/useTheme";

/** Los íconos se alternan por CSS, así el HTML prerenderizado ya es correcto. */
export function ThemeToggle() {
  const { toggle } = useTheme();
  const { t } = useContent();
  return (
    <button type="button" onClick={toggle} aria-label={t.theme} title={t.theme} className="ico">
      <Moon className="dark:hidden" size={18} strokeWidth={1.6} aria-hidden="true" />
      <Sun className="hidden dark:block" size={18} strokeWidth={1.6} aria-hidden="true" />
    </button>
  );
}
