import { cn } from "./utils";

const AVATAR_COLORS = ["#1D9BF0", "#A855F7", "#00BA7C", "#FF9800", "#F91880"];

const SIZES = {
  xs: { container: 24, font: 9 },
  sm: { container: 32, font: 12 },
  md: { container: 40, font: 14 },
  lg: { container: 48, font: 17 },
  xl: { container: 64, font: 23 },
} as const;

function hashName(name: string): number {
  return name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

interface AvatarProps {
  name: string;
  size?: keyof typeof SIZES;
  className?: string;
}

export function Avatar({
  name,
  size = "md",
  className,
}: AvatarProps): React.ReactElement {
  const color = AVATAR_COLORS[hashName(name) % AVATAR_COLORS.length];
  const { container, font } = SIZES[size];
  const initials = getInitials(name);

  return (
    <div
      className={cn("flex shrink-0 items-center justify-center rounded-full", className)}
      style={{
        width: container,
        height: container,
        background: `linear-gradient(135deg, ${color}dd, ${color})`,
        fontSize: font,
        fontWeight: 700,
        color: "#fff",
        letterSpacing: "-0.02em",
      }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
