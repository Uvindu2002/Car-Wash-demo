export function GlowOrb({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        background:
          "radial-gradient(circle at 30% 30%, rgba(87,136,251,0.55), rgba(10,19,56,0) 70%)",
        filter: "blur(40px)",
      }}
    />
  );
}

export function CarSilhouette({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration of a luxury sports car"
    >
      <defs>
        <linearGradient id="carBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5788fb" />
          <stop offset="55%" stopColor="#1c42cf" />
          <stop offset="100%" stopColor="#0a1338" />
        </linearGradient>
        <linearGradient id="carGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbe7ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8ab0ff" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="carGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5788fb" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#5788fb" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="400" cy="300" rx="330" ry="26" fill="url(#carGlow)" />
      <path
        d="M60 230c0-14 10-24 24-28l70-20 46-56c14-17 34-27 56-27h176c26 0 51 10 69 29l52 55 62 18c16 5 25 17 25 31v18c0 12-9 22-21 24l-38 6c-6 22-26 38-49 38s-43-16-49-38H247c-6 22-26 38-49 38s-43-16-49-38l-45-6c-12-2-21-12-21-24z"
        fill="url(#carBody)"
      />
      <path
        d="M206 182l38-46c9-11 22-17 36-17h150c17 0 33 7 44 19l38 44z"
        fill="url(#carGlass)"
        opacity="0.9"
      />
      <line x1="304" y1="119" x2="296" y2="182" stroke="#0a1338" strokeWidth="4" opacity="0.4" />
      <circle cx="198" cy="246" r="40" fill="#05070f" />
      <circle cx="198" cy="246" r="17" fill="#8ab0ff" />
      <circle cx="514" cy="246" r="40" fill="#05070f" />
      <circle cx="514" cy="246" r="17" fill="#8ab0ff" />
      <rect x="72" y="196" width="48" height="10" rx="5" fill="#eef4ff" opacity="0.9" />
      <rect x="612" y="196" width="40" height="8" rx="4" fill="#eef4ff" opacity="0.5" />
    </svg>
  );
}

export function SudsPattern({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {[...Array(18)].map((_, i) => {
        const cx = (i * 37) % 200;
        const cy = ((i * 53) % 200);
        const r = 6 + ((i * 13) % 18);
        return <circle key={i} cx={cx} cy={cy} r={r} fill="currentColor" opacity={0.08 + (i % 4) * 0.03} />;
      })}
    </svg>
  );
}

export function WaveDivider({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 1440 120"
      className={className}
      style={flip ? { transform: "scaleY(-1)" } : undefined}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0 64L60 58.7C120 53 240 43 360 48C480 53 600 75 720 80C840 85 960 75 1080 64C1200 53 1320 43 1380 37.3L1440 32V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V64Z"
        fill="currentColor"
      />
    </svg>
  );
}
