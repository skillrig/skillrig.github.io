import { GithubIcon } from "./icons";
import { Wordmark } from "./Logo";
import { GITHUB_ORG, LICENSE, ORIGIN_TEMPLATE } from "../content";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper dark:border-white/10 dark:bg-ink">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Wordmark />
            <p className="mt-4 max-w-sm font-mono text-sm text-dim">
              No registry. No daemon. No telemetry. Just a generic binary, git, and the version
              you approved.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-col gap-3 text-sm sm:items-end">
            <a
              href={GITHUB_ORG}
              className="inline-flex items-center gap-2 text-ink-soft transition-colors hover:text-ink dark:text-paper/70 dark:hover:text-paper"
            >
              <GithubIcon size={15} />
              github.com/skillrig
            </a>
            <a
              href={ORIGIN_TEMPLATE}
              className="text-ink-soft transition-colors hover:text-ink dark:text-paper/70 dark:hover:text-paper"
            >
              Origin template
            </a>
          </nav>
        </div>
        <p className="mt-10 font-mono text-xs text-dim">
          &copy; {new Date().getFullYear()} skillrig &middot;{" "}
          <a
            href={LICENSE}
            className="transition-colors hover:text-ink dark:hover:text-paper"
          >
            Apache-2.0
          </a>
        </p>
      </div>
    </footer>
  );
}
