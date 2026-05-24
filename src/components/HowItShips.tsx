import { Binary, FileCode2, GitFork } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Piece = {
  tag: string;
  icon: LucideIcon;
  title: string;
  body: string;
};

const pieces: Piece[] = [
  {
    tag: "bin",
    icon: Binary,
    title: "One generic binary",
    body: "Fetched via curl or mise, like gh or terraform. No baked-in origin: it discovers yours at runtime from config. Built once, every org runs the same build.",
  },
  {
    tag: "tpl",
    icon: FileCode2,
    title: "An origin template",
    body: "A GitHub template: use it, get a private repo, dispatch the first release. Ships the skills and the backing-CLI monorepo pattern. Git-native, no service to run.",
  },
  {
    tag: "git",
    icon: GitFork,
    title: "Your git origin",
    body: "The origin is your own private repo, and trust is PR review. Auth is your existing git access. skillrig owns no credentials and stores nothing outside your control.",
  },
];

export function HowItShips() {
  return (
    <section id="ship" className="bg-paper-dim dark:bg-white/[0.03]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <h2 className="max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          A framework, not a single-org tool.
        </h2>
        <p className="mt-4 max-w-2xl text-ink-soft dark:text-paper/60">
          Three separately distributed pieces. The only thing fetched externally is the generic
          binary. Everything an org owns lives together in its own repo.
        </p>

        <ol className="mt-14 grid gap-y-12 sm:grid-cols-3 sm:gap-x-10">
          {pieces.map(({ tag, icon: Icon, title, body }, i) => (
            <li key={tag} className="relative">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber text-ink">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="font-mono text-sm text-dim">{tag}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink-soft dark:text-paper/70">{body}</p>
              {i < pieces.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-5 top-5 hidden font-mono text-dim sm:block"
                >
                  &rarr;
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
