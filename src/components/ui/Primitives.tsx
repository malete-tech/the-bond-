/**
 * Clean, restrained typography & divider primitives (uncodixfy-compliant).
 * No decorative eyebrows, no pill overload, no floating shadows or glows.
 */

interface SectionLabelProps {
  children: React.ReactNode;
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <p className="text-[13px] font-medium text-ink-60 tracking-[-0.01em] mb-4">
      {children}
    </p>
  );
}
