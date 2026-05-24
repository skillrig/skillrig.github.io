# Product

## Register

brand

## Users

Platform, staff, and infrastructure engineers evaluating how to distribute, version, and
verify a library of agent "skills" across their teams. They arrive from a README, a Show HN,
a colleague's link, or a search for "agent skills registry / private skill distribution." They
are technical, skeptical of hype, and allergic to lock-in. Their job on this page: understand
in one fold what skillrig is and why "verify, not just install" matters, then decide whether to
open the repo and adopt it. Secondary audience: agents and CI authors who will read the same
words the humans do (no separate marketing voice).

## Product Purpose

skillrig is a git-native framework for an organization to stand up a private agent-skills
library it controls. One generic CLI (consume-only) operates on the org's own git repo as the
source of truth: no registry service, no daemon, no telemetry, and no auth of its own. Its
defining promise is integrity, not just delivery: every vendored skill records the upstream
version label, its git tree SHA (label honesty), and the originating commit (provenance), so the
skill an agent runs is provably the version that was approved. The landing page exists to make
that promise legible and credible to a technical evaluator and to route them to the GitHub org
and the origin template. Success = an evaluator who can restate "verify, not just install" and
clicks through to the repo.

## Brand Personality

Exact, archival, and quietly confident. The voice of a system of record: precise, verifiable,
unshowy. Three words: **provenance, exact, git-native**. It should feel like a ledger entry, not
a billboard: the reader trusts it because it states mechanics plainly (tree SHA, commit, PR) and
never oversells. Calm authority over excitement. No marketing froth, no fear-of-missing-out.

## Anti-references

- **Generic SaaS-cream landing pages** (rounded-corner icon above every heading, three identical
  feature cards, a gradient hero, a "trusted by" logo wall). The AI-template look.
- **The saturated "dev-tool dark terminal" reflex** (neon-on-black, mono everywhere as costume).
  skillrig is CLI-native, but mono is used where it is literal, not as decoration.
- **The editorial-magazine lane** the project's own logo-spec page uses (display-serif headline +
  tiny uppercase tracked mono labels above every section + ruled broadsheet columns). That is a
  second-order reflex; the site must not replicate it.
- Registry-service marketing (publish/login/sync flows) — skillrig deliberately has none of that.

## Design Principles

1. **Show the mechanism.** Trust comes from naming the primitives (commit + tree SHA + PR), not
   from adjectives. Concrete provenance beats "secure" and "enterprise-grade".
2. **Subtraction is the pitch.** The strongest claims are the things skillrig does NOT have
   (no registry, no daemon, no telemetry, no auth). Let the absences carry weight.
3. **Practice what you preach.** A page about provenance and craft must itself be exact,
   fast, and accessible. Sloppiness here is a credibility leak.
4. **One dominant idea per fold.** Don't crowd. The evaluator should never wonder what to read next.
5. **Own amber.** A committed, distinctive color is the brand's moat in a blue/black category;
   commit to it rather than hedging with neutrals.

## Accessibility & Inclusion

Target WCAG 2.1 AA. Body text in ink/paper (never amber-on-paper for small text); amber used for
large display, surfaces, and UI where contrast clears AA/3:1. Full keyboard operability with
visible `:focus-visible` outlines, a skip link, semantic landmarks, and correct SVG labelling.
Honor `prefers-reduced-motion`. Light and dark themes both meet contrast; default light, user
toggle persists. Tap targets meet the 24px (2.2) minimum, 48px where practical.
