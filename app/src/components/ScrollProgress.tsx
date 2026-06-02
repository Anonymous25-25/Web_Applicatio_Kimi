import { useScrollProgress } from '@/hooks/useScrollProgress';

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div
      className="fixed right-5 top-1/2 -translate-y-1/2 w-[2px] h-24 bg-white/[0.08] rounded-full z-50 hidden md:block"
      aria-hidden="true"
    >
      <div
        className="w-full bg-ember rounded-full origin-top transition-transform duration-100"
        style={{ height: '100%', transform: `scaleY(${progress})` }}
      />
    </div>
  );
}
