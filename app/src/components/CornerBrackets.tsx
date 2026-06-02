interface CornerBracketsProps {
  visible: boolean;
  className?: string;
}

export function CornerBrackets({ visible, className = '' }: CornerBracketsProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    >
      {/* Top Left */}
      <svg className="absolute top-3 left-3 w-3 h-3" viewBox="0 0 12 12" fill="none">
        <path d="M0 12V0h12" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      </svg>
      {/* Top Right */}
      <svg className="absolute top-3 right-3 w-3 h-3" viewBox="0 0 12 12" fill="none">
        <path d="M12 12V0H0" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      </svg>
      {/* Bottom Left */}
      <svg className="absolute bottom-3 left-3 w-3 h-3" viewBox="0 0 12 12" fill="none">
        <path d="M0 0v12h12" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      </svg>
      {/* Bottom Right */}
      <svg className="absolute bottom-3 right-3 w-3 h-3" viewBox="0 0 12 12" fill="none">
        <path d="M12 0v12H0" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      </svg>
    </div>
  );
}
