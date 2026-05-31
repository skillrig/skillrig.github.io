type Line = { comment: string; cmd: string };

const lines: Line[] = [
  { comment: "bind a repo to your org's origin", cmd: "skillrig init --origin my-org/skills" },
  { comment: "search your origin's catalog, offline and deterministic", cmd: "skillrig search commit" },
  { comment: "vendor a skill, pinning its commit and tree SHA", cmd: "skillrig add commit-writer" },
  { comment: "offline, deterministic, a CI-usable exit code", cmd: "skillrig verify" },
  { comment: "cron opens a reviewable PR when upstream advances", cmd: "skillrig bump --pr" },
];

export function Workflow() {
  return (
    <section id="workflow" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            The same binary for you, your agents, and CI.
          </h2>
          <p className="mt-4 max-w-md text-ink-soft dark:text-paper/60">
            Consume-only and config-driven. No login, no publish step, no standing service. Your
            git access is the only credential, and verify is just an exit code.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-ink/15 bg-ink text-paper shadow-xl shadow-ink/10 dark:border-white/10">
          <div className="border-b border-white/10 px-5 py-3 font-mono text-xs text-paper/50">
            ~/repo
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-loose">
            <code>
              {lines.map((line, i) => (
                <span key={line.cmd} className="block">
                  {i > 0 && <span className="block h-3" aria-hidden="true" />}
                  <span className="text-paper/45"># {line.comment}</span>
                  {"\n"}
                  <span className="text-amber">$ </span>
                  <span className="text-amber">skillrig</span>
                  <span className="text-paper">{line.cmd.replace("skillrig", "")}</span>
                </span>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
