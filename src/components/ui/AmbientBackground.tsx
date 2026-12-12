import * as React from "react";

export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08060D]"
    >
      {/* Subtle grid layer */}
      <div className="absolute inset-0 bg-grid-subtle opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      {/* Top-left pastel lavender orb */}
      <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-[#7C3AED]/18 blur-[140px]" />

      {/* Mid-right electric purple orb */}
      <div className="absolute top-1/3 -right-40 h-[460px] w-[460px] rounded-full bg-[#9333EA]/14 blur-[140px]" />

      {/* Bottom-center soft pastel wash */}
      <div className="absolute -bottom-48 left-1/3 h-[420px] w-[540px] rounded-full bg-[#C4B5FD]/10 blur-[150px]" />
    </div>
  );
}
