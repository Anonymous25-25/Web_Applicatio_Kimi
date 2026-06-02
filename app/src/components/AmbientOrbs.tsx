export function AmbientOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden" aria-hidden="true">
      {/* Orb 1 - Top right */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full animate-drift"
        style={{
          top: '-10%',
          right: '-5%',
          background: 'radial-gradient(circle, rgba(255, 107, 53, 0.07) 0%, transparent 70%)',
          filter: 'blur(80px)',
          animationDuration: '25s',
        }}
      />
      {/* Orb 2 - Bottom left */}
      <div
        className="absolute w-[400px] h-[400px] rounded-full animate-drift"
        style={{
          bottom: '10%',
          left: '-10%',
          background: 'radial-gradient(circle, rgba(255, 107, 53, 0.05) 0%, transparent 70%)',
          filter: 'blur(100px)',
          animationDuration: '20s',
          animationDelay: '-5s',
        }}
      />
      {/* Orb 3 - Center right */}
      <div
        className="absolute w-[350px] h-[350px] rounded-full animate-drift"
        style={{
          top: '40%',
          right: '15%',
          background: 'radial-gradient(circle, rgba(255, 140, 90, 0.04) 0%, transparent 70%)',
          filter: 'blur(90px)',
          animationDuration: '22s',
          animationDelay: '-10s',
        }}
      />
    </div>
  );
}
