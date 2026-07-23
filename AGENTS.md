<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# AGENTS.md

## Project

This repository contains the portfolio website of Arman Shaikh, a 3D Artist
and Generalist based in Pune, India.

## Required documentation

Before implementing or modifying portfolio features, read:

- `docs/PORTFOLIO_SPEC.md` for design, routes, interactions and acceptance criteria.
- `docs/CONTENT.md` for verified biography, experience, skills and video content.
- `docs/ASSET_MAP.md` for supplied image filenames and destination paths.

Do not search the internet for additional personal or professional information.
Do not invent clients, awards, metrics, project details or qualifications.

## Development rules

- Preserve the existing Next.js App Router architecture.
- Use strict TypeScript.
- Use server components by default.
- Keep portfolio data separate from JSX.
- Use `next/image` for local images.
- Lazy-load YouTube players after user interaction.
- Respect `prefers-reduced-motion`.
- Maintain keyboard accessibility.
- Do not add Three.js, React Three Fiber or large UI libraries.
- Do not duplicate content across components.
- Do not imply that the RØDE microphone study was commissioned by RØDE.

## Validation

After meaningful changes, run:

```bash
npm run lint
npm run build