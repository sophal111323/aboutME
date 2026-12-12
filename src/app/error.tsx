"use client";

import * as React from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { AmbientBackground, Button, GlassCard } from "@/components/ui";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-6">
      <AmbientBackground />
      <GlassCard variant="elevated" padding="lg" className="max-w-md w-full text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-500/15 border border-red-500/30 text-red-300">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-bold text-[#F8FAFC]">
          មានបញ្ហាមិនរំពឹងទុកបានកើតឡើង
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          សូមអភ័យទោស! មានបញ្ហាក្នុងការបង្ហាញទំព័រនេះ។ សូមព្យាយាមម្តងទៀត។
        </p>
        <div className="mt-6">
          <Button variant="primary" size="md" onClick={reset}>
            <RotateCcw className="h-4 w-4" />
            ព្យាយាមម្តងទៀត
          </Button>
        </div>
      </GlassCard>
    </div>
  );
}
