"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const HeroCrystalScene = dynamic(() => import("./HeroCrystalScene"), {
  ssr: false,
  loading: () => <HeroCrystalFallback />,
});

function HeroCrystalFallback() {
  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <div className="h-52 w-52 sm:h-64 sm:w-64 rounded-full bg-gradient-to-br from-[#7C3AED]/30 via-[#C4B5FD]/15 to-[#9333EA]/25 border border-[#C4B5FD]/25 backdrop-blur-2xl shadow-[0_0_80px_rgba(124,58,237,0.28)] animate-pulse" />
    </div>
  );
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <HeroCrystalFallback />;
    }
    return this.props.children;
  }
}

export function Hero3DWrapper() {
  return (
    <div
      aria-label="Interactive 3D glass geometric centerpiece"
      className="relative h-[320px] sm:h-[400px] lg:h-[480px] w-full select-none"
    >
      {/* Subtle halo behind 3D crystal */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-10 rounded-full bg-radial from-[#7C3AED]/25 via-[#9333EA]/10 to-transparent blur-3xl"
      />
      <WebGLErrorBoundary>
        <HeroCrystalScene />
      </WebGLErrorBoundary>
    </div>
  );
}
