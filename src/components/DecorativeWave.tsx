export function WaveDivider({ color = "#D4A853", opacity = 0.15 }: { color?: string; opacity?: number }) {
  return (
    <div className="relative h-16 md:h-24 overflow-hidden -mb-1">
      <svg
        className="absolute bottom-0 w-[200%] md:w-full h-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ color, opacity }}
        fill="currentColor"
      >
        <path d="M0,60 C240,120 480,0 720,60 C960,120 1200,0 1440,60 L1440,120 L0,120 Z" />
      </svg>
    </div>
  );
}

export function WaveDividerTop({ color = "#D4A853", opacity = 0.15 }: { color?: string; opacity?: number }) {
  return (
    <div className="relative h-16 md:h-24 overflow-hidden -mt-1">
      <svg
        className="absolute top-0 w-[200%] md:w-full h-full"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ color, opacity }}
        fill="currentColor"
      >
        <path d="M0,60 C240,0 480,120 720,60 C960,0 1200,120 1440,60 L1440,0 L0,0 Z" />
      </svg>
    </div>
  );
}

export function CornerDecoration({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 38 L2 2 L38 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M10 38 L10 10 L38 10" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}
