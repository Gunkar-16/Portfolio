/**
 * Button
 * Shared CTA button used across the site. Two visual variants:
 * - "primary": filled gradient, for the main conversion action
 * - "secondary": outlined, for the lower-priority action
 */
export default function Button({
  href,
  children,
  variant = "primary",
  icon: Icon,
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold font-display transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent to-accent-2 text-bg shadow-[0_0_0_0_rgba(99,102,241,0.5)] hover:shadow-[0_0_24px_4px_rgba(99,102,241,0.35)] hover:-translate-y-0.5",
    secondary:
      "border border-border text-text bg-surface/50 hover:bg-surface-hover hover:border-accent-2/50 hover:-translate-y-0.5",
  };

  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {Icon && <Icon size={16} strokeWidth={2.5} />}
    </a>
  );
}
