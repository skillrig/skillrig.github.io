import { GithubIcon } from "./icons";
import { Wordmark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { GITHUB_ORG } from "../content";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-sm dark:border-white/10 dark:bg-ink/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="rounded" aria-label="skillrig home">
          <Wordmark />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm md:flex">
          <a className="text-ink-soft transition-colors hover:text-ink dark:text-paper/70 dark:hover:text-paper" href="#why">
            Why it's different
          </a>
          <a className="text-ink-soft transition-colors hover:text-ink dark:text-paper/70 dark:hover:text-paper" href="#ship">
            How it ships
          </a>
          <a className="text-ink-soft transition-colors hover:text-ink dark:text-paper/70 dark:hover:text-paper" href="#workflow">
            Workflow
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={GITHUB_ORG}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-paper transition-colors hover:bg-ink-soft dark:bg-paper dark:text-ink dark:hover:bg-paper-dim"
          >
            <GithubIcon size={16} />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
