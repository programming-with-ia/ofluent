<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Workspace layout

The Next.js app lives in `apps/gallery`. Resolve Next.js guides from `apps/gallery/node_modules/next/dist/docs/`. Shared components and the complete stylesheet live in `packages/ui`; the gallery imports them through `@ofluent/ui`.

## Class names

- Use `clsxLite()` when you only need to join class names or include classes conditionally.
- Use `clsxLite()` at call sites when the receiving component already uses `cn()` to merge its classes.
- Reserve `cn()` for reusable components that accept a `className` prop and need callers to override their default Tailwind classes. Merge defaults first and the caller's `className` last.
- Never add `motion-reduce:*` classes or `prefers-reduced-motion: reduce` queries.

## Portable references

- Use repository-relative paths in documentation, comments, examples, and fixtures.
- For external checkouts, use a clearly labeled placeholder. Never include machine-specific absolute paths, usernames, or private checkout locations.
