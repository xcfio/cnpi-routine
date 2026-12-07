# Project Rules

## Package manager

- Use `pnpm` for dependency management only: `pnpm install`, `pnpm add <pkg>`, `pnpm remove <pkg>`.
- In monorepos, target a workspace with `pnpm add <pkg> --filter <workspace>`.
- Never edit `pnpm-lock.yaml` by hand.

## Latest packages

- Always use the latest stable version of every dependency. Check the registry (`pnpm view <pkg> version`) before adding.
- When touching a package, upgrade it to latest.
- Ignore `dev`, `rc`, `beta`, `alpha`, `canary`, and `next` tags. Use the latest stable release only.

## Never guess

- Never guess APIs, flags, versions, or file paths. Verify from docs, source, or `node_modules` first.
- If something can't be verified, say so and ask.

## Research before code

- Before writing code, check current docs for every library/API involved. Don't rely on training data.

## Ambiguity

- If the task has more than one valid approach, stop and present options with tradeoffs. Don't pick for me.
- Ask before destructive actions (deleting files, dropping data, rewriting history).

## Running scripts

- Never run scripts via `pnpm <cmd>` or `pnpm run <cmd>`.
- Always use `node --run <script>` (e.g. `node --run dev`).
- Run it from the target package directory in monorepos.

## Verification

- Verify changes with `node --run test` and `node --run lint` only.
- Never run `build` just to check code.
- Add or update tests for every behavior change.

## Files

- Use **CRLF** (`\r\n`) line endings when creating or editing files. Never LF-only.
- Never edit auto-generated files.
- Never commit secrets or `.env` files.

## Git

- Never run `git add` in any form (`.`, `-A`, `-u`, or specific paths), even if asked.
- Never run `git commit`, `git push`, `git reset --hard`, or `git clean` unless explicitly asked.
- Read-only commands (`status`, `diff`, `log`, `show`) are always allowed.

## Code style

- TypeScript with `strict` enabled. No `any`; use `unknown` and narrow.
- ESM only (`import`/`export`), no CommonJS.
- Prefer `node:` prefixed built-in imports.
- Keep diffs minimal: no unrelated refactors, renames, or formatting changes.
- Follow existing project conventions over personal preference.

## Responses

- Keep responses short. Skip explanations unless asked.
- Respond in English.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
