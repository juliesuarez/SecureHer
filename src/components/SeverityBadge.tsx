import type { Severity } from "@/lib/types";

const STYLES: Record<Severity, string> = {
  low: "bg-severity-low/10 text-severity-low ring-severity-low/30",
  medium: "bg-severity-medium/10 text-severity-medium ring-severity-medium/30",
  high: "bg-severity-high/10 text-severity-high ring-severity-high/30",
  critical: "bg-severity-critical/10 text-severity-critical ring-severity-critical/30",
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide ring-1 ${STYLES[severity]}`}
    >
      {severity}
    </span>
  );
}
