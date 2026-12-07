/**
 * Colours for a severity level from templates.json ("high", "medium", "low"; status "alert", "warn", "ok"):
 * red for faults, amber for warnings, green for healthy readings
 */
export const levelStyles = (level: string) => {
  if (level === "high" || level === "alert") return { dot: "bg-[var(--color-alert)]", chip: "bg-[var(--color-alert-soft)] text-[var(--color-alert)]", text: "text-[var(--color-alert)]" };
  if (level === "medium" || level === "warn") return { dot: "bg-[var(--color-brand)]", chip: "bg-[var(--color-brand-soft)] text-[var(--color-brand-deep)]", text: "text-[var(--color-brand-deep)]" };
  return { dot: "bg-[var(--color-leaf)]", chip: "bg-[var(--color-leaf-soft)] text-[var(--color-leaf)]", text: "text-[var(--color-leaf)]" };
};
