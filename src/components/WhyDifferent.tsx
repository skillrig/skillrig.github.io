import { GitPullRequest, Layers, ShieldCheck, SquareTerminal } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Claim = {
  icon: LucideIcon;
  title: string;
  body: string;
  detail: string;
};

const claims: Claim[] = [
  {
    icon: ShieldCheck,
    title: "Verify, not just install",
    body: "Every pin records the upstream version label, the git tree SHA of that version (label honesty), and the originating commit (provenance). A reviewer can trust that vendored content is exactly the version it claims, something no one can eyeball on a long SKILL.md.",
    detail: "treeSha + commit, recomputed offline",
  },
  {
    icon: GitPullRequest,
    title: "Git is the authority plane",
    body: "Publishing a skill is opening a pull request. Versioning is git tags, approval is branch protection and CODEOWNERS. An entire publish, login, and registry subsystem collapses into primitives your org already runs.",
    detail: "no registry, no daemon, no telemetry, no auth",
  },
  {
    icon: Layers,
    title: "Two scopes, two jobs",
    body: "Project skills are vendored in git, so the tooling only verifies and detects drift. Global skills are not committed, so there a genuine fetch and restore matters. A repository never depends on anyone's personal setup.",
    detail: "project verifies · global restores",
  },
  {
    icon: SquareTerminal,
    title: "One binary, four callers",
    body: "Humans, agents, and CI invoke the same generic binary against one shared core. The fingerprint CI writes is bit-identical to the fingerprint verify recomputes, so the gate is deterministic and usable as an exit code.",
    detail: "humans · agents · CI · same skillcore",
  },
];

export function WhyDifferent() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
      <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            A skills library that verifies, not just installs.
          </h2>
          <p className="mt-4 max-w-sm text-ink-soft dark:text-paper/60">
            The hard part is not delivery. It is knowing the content an agent runs is the version
            that was approved. skillrig closes that gap with git's own content addressing.
          </p>
        </div>

        <ul className="space-y-px">
          {claims.map(({ icon: Icon, title, body, detail }, i) => (
            <li
              key={title}
              className="grid grid-cols-[auto_1fr] gap-x-5 border-t border-line py-8 first:border-t-0 first:pt-0 dark:border-white/10"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber/12 text-amber-deep dark:text-amber">
                <Icon size={20} aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-dim">0{i + 1}</span>
                  <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
                </div>
                <p className="mt-2 leading-relaxed text-ink-soft dark:text-paper/70">{body}</p>
                <p className="mt-3 font-mono text-xs text-dim">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
