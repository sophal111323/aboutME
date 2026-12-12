import { ArrowLeft, Compass } from "lucide-react";
import { AmbientBackground, ButtonLink, GlassCard } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-6">
      <AmbientBackground />
      <GlassCard variant="elevated" padding="lg" glow className="max-w-md w-full text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7C3AED]/20 border border-[#C4B5FD]/25 text-[#DDD6FE]">
          <Compass className="h-5 w-5" />
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#C4B5FD]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC]">
          រកមិនឃើញទំព័រនេះទេ
        </h1>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          ទំព័រដែលអ្នកកំពុងស្វែងរកមិនមាន ឬត្រូវបានផ្លាស់ប្តូរទីតាំង។
        </p>
        <div className="mt-6">
          <ButtonLink href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" />
            ត្រឡប់ទៅទំព័រដើម
          </ButtonLink>
        </div>
      </GlassCard>
    </div>
  );
}
