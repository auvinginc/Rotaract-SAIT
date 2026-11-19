<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Rotaract Club of SAIT website

- This project introduces a student-led club in Calgary and connects visitors with service, leadership, fellowship, events, and membership. The current scope is the homepage.
- Use Next.js App Router, strict TypeScript, React, Tailwind CSS, and npm. Follow existing formatting. Prefer server components and reserve client components for browser interaction.
- Keep routes and metadata in `src/app/`, shared UI in `src/components/`, and repeatable club data in `src/data/`. Keep the design editorial with bold typography, warm neutrals, and cranberry accents. Update theme tokens in `src/app/globals.css`.
- Preserve the official logo file and its aspect ratio. Use authentic club photography with permission when available. Keep clearly labeled placeholders until then. Do not use AI-generated imagery.
- Preserve logical heading structure, visible keyboard focus, meaningful image alt text, usable touch targets, reduced-motion support, and responsive layouts. Check the site at mobile, tablet, and desktop widths after layout changes.
- Use club-approved facts and links. Confirm dates, contacts, partners, and impact numbers before publishing them. Clearly mark sample events. Use Rubric for current membership and event workflows.
- Add future pages only as requested. Reuse shared layout and content, maintain stable homepage anchors, and update navigation once real destinations exist. Preserve existing interactions during refactors.
- Before handoff, run `npm run lint`, `npm run typecheck`, and `npm run build`. Preview changed UI locally and check affected links and keyboard interactions.
