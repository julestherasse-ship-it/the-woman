import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "dark" | "ghost";
type Size = "sm" | "md" | "lg";

interface PremiumButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  className?: string;
  external?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-ink text-off-white border border-ink hover:bg-taupe-dark hover:border-taupe-dark",
  secondary:
    "bg-transparent text-ink border border-ink/30 hover:border-ink hover:bg-ink/5",
  dark: "bg-ink text-off-white border border-ink hover:bg-taupe-dark",
  ghost:
    "bg-transparent text-off-white border border-off-white/40 hover:bg-off-white/10 hover:border-off-white/70",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2 text-xs tracking-[0.12em]",
  md: "px-7 py-3 text-sm tracking-[0.1em]",
  lg: "px-9 py-4 text-sm tracking-[0.12em]",
};

export default function PremiumButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  external,
}: PremiumButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center font-medium uppercase transition-all duration-500 ease-out",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
