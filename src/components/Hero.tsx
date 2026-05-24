import { ArrowRight, GitBranch } from "lucide-react";
import { VerifyCard } from "./VerifyCard";
import { GITHUB_ORG, ORIGIN_TEMPLATE } from "../content";

export function Hero() {
  return (
    <section id="top" className="bg-amber text-ink">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-ink/10 px-3 py-1 font-mono text-xs text-ink/80">
            <GitBranch size={13} aria-hidden="true" />
            git-native skill distribution
          </p>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            The skill your agent runs is the version you approved.
          </h1>
          {/* Self-contained first paragraph: extractable for search snippets and AI summaries. */}
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            skillrig is a git-native framework for distributing, versioning, and verifying a
            private library of agent skills. It does not just install a skill, it proves the
            vendored content matches the version it claims, from your own git repo.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={GITHUB_ORG}
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-ink px-6 font-semibold text-paper transition-colors hover:bg-ink-soft"
            >
              Browse the project
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href={ORIGIN_TEMPLATE}
              className="inline-flex h-12 items-center rounded-lg border border-ink/25 px-6 font-semibold text-ink transition-colors hover:bg-ink/5"
            >
              Stand up an origin
            </a>
          </div>
        </div>
        <div className="flex justify-center lg:justify-end">
          <VerifyCard />
        </div>
      </div>
    </section>
  );
}
