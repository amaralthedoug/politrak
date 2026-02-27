import { cn } from "./utils";

const BADGE_VARIANTS = {
  voto: "bg-voto-subtle text-voto-text",
  gasto: "bg-gasto-subtle text-gasto-text",
  projeto: "bg-projeto-subtle text-projeto-text",
  success: "bg-success-subtle text-success-text",
  error: "bg-error-subtle text-error-text",
  warning: "bg-warning-subtle text-warning-text",
  default: "bg-gray-100 text-text-secondary",
} as const;

interface BadgeProps {
  children: React.ReactNode;
  variant?: keyof typeof BADGE_VARIANTS;
  dot?: boolean;
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  dot,
  className,
}: BadgeProps): React.ReactElement {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold leading-snug whitespace-nowrap",
        BADGE_VARIANTS[variant],
        className
      )}
    >
      {dot && (
        <span className="h-1.5 w-1.5 rounded-full bg-current" />
      )}
      {children}
    </span>
  );
}
