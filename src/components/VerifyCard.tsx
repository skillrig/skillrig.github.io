import { Check } from "lucide-react";

/**
 * The page's hero imagery: a crafted `skillrig verify` result showing provenance
 * (commit), label honesty (git tree SHA), and a deterministic pass. A dark terminal
 * panel that holds in both themes.
 */
export function VerifyCard() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-ink/15 bg-ink text-paper shadow-xl shadow-ink/10 dark:border-white/10">
      {/* title bar */}
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="ml-2 font-mono text-xs text-paper/50">skills-lock.json verified</span>
      </div>
      {/* body */}
      <div className="space-y-2.5 p-5 font-mono text-[13px] leading-relaxed">
        <div className="text-paper/70">
          <span className="text-amber">$</span> skillrig verify
        </div>
        <div className="flex items-center gap-2 text-paper">
          <Check size={15} className="shrink-0 text-amber" aria-hidden="true" />
          <span>
            <span className="text-amber">commit-writer</span>
            <span className="text-paper/50">@</span>v1.4.0
          </span>
        </div>
        <dl className="ml-6 space-y-1 text-paper/60">
          <div className="flex gap-2">
            <dt className="w-16 shrink-0 text-paper/40">commit</dt>
            <dd className="truncate">a1c9f02</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-16 shrink-0 text-paper/40">treeSha</dt>
            <dd className="truncate">9e3b7c4</dd>
          </div>
          <div className="flex gap-2">
            <dt className="w-16 shrink-0 text-paper/40">label</dt>
            <dd className="text-amber">honest</dd>
          </div>
        </dl>
        <div className="border-t border-white/10 pt-2.5 text-paper/80">
          <span className="text-amber">ok</span> 1 skill verified, 0 drifted
          <span className="ml-2 text-paper/40">exit 0</span>
        </div>
      </div>
    </div>
  );
}
