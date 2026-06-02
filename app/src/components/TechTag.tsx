interface TechTagProps {
  label: string;
  className?: string;
}

export function TechTag({ label, className = '' }: TechTagProps) {
  return (
    <span
      className={`inline-block px-2.5 py-1 text-[0.65rem] font-mono uppercase tracking-wider rounded-md border border-white/[0.08] bg-white/[0.03] text-steel transition-all duration-300 hover:border-ember/30 hover:text-ember ${className}`}
    >
      {label}
    </span>
  );
}
