import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  markClassName?: string;
  color?: string;
  showWordmark?: boolean;
}

/**
 * Paw mark: 4 toe ellipses + 1 central pad. Never the dog-in-cone mark.
 */
export function Logo({ className, markClassName, color = "#2D6E2A", showWordmark = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 64 64"
        className={cn("h-8 w-8", markClassName)}
        aria-hidden="true"
      >
        <ellipse cx="22" cy="22" rx="7" ry="9" fill={color} />
        <ellipse cx="42" cy="22" rx="7" ry="9" fill={color} />
        <ellipse cx="13" cy="37" rx="5.5" ry="7.5" fill={color} />
        <ellipse cx="51" cy="37" rx="5.5" ry="7.5" fill={color} />
        <ellipse cx="32" cy="45" rx="13" ry="11" fill={color} />
      </svg>
      {showWordmark && (
        <span className="font-display text-xl font-extrabold tracking-tight" style={{ color }}>
          Lapka
        </span>
      )}
    </div>
  );
}
