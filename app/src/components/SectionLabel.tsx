interface SectionLabelProps {
  text: string;
  className?: string;
}

export function SectionLabel({ text, className = '' }: SectionLabelProps) {
  return (
    <span
      className={`inline-block font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ember ${className}`}
    >
      {text}
    </span>
  );
}
