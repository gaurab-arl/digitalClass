# Project memory

## Product intent & audience

- **DigitalClass**: educational platform with role-based dashboards for Student, Teacher, Head of Department (HOD), Parent, and Administrator.
- Each role has distinct views (e.g., HOD Academic analytics, Student AI study tools, Admin AI management, Parent academic summary).
- Landing page serves as the aesthetic reference for all dashboard redesigns.

## Brand personality & voice

- Calm, editorial, academic readability — not flashy or "AI-themed."
- Avoid dark neon/cyberpunk/glowing sci-fi tropes; keep AI tools structured and practical.
- Twilight daylight-to-dusk atmosphere: periwinkle/lavender with sky tones.

## Visual design & UX direction

- **Palette**: twilight lavender/periwinkle-and-sky; tokens already defined in `styles.css` (`--ink: #1b1744`, `--canvas: #f7f6ff`, `--soft`, `--blue`, etc.), consumed via `workspace.css`.
- **Surfaces**: crisp elevated light surfaces, subtle borders, calm gradients matching the landing hero's dusk treatment.
- **Component libraries**: `shadcn/ui` for primitives (tables, tabs, dialogs, badges, inputs, sheets); Aceternity UI selectively for tactile surfaces/transitions; LottieFiles for micro-animations; p5.js/PixiJS/Shaders/Babylon.js only lazy-loaded where ambient backdrops genuinely fit — never on tables/forms.
- **Sidebar**: workspace switcher and account block fonts bumped to 10–12px (were 8–10px, clipping); ellipsis overflow retained.
- **Responsive & accessible**: accessible primitives via shadcn/ui; core pages must stay fast (no heavy visual libs on critical path).

## Decisions, constraints & rationale

- **Routing architecture**: centralized at `/app/:role/*` via `WorkspacePage`; board specs in `boards.ts` resolved by `boardFor()` lookup. All AI sub-routes (`ai/assistant`, `ai/roadmap`, `ai/planner`, `ai/quiz`, `ai/exam`, `ai/performance`, `ai/notes`, `ai/tools`, `ai/summary`, `ai/management`) and HOD `analytics` confirmed to resolve to real views — no redirects to landing page.
- **Directory structure**: `components/<role>/`, `sections/<role>/`, `components/shared/`, `components/ui/` — already in place for student and admin; teacher/parent to follow.
- **Build hygiene**: unused variables block Vite build and cause stale dev-server pages — treat as P0 fix.
- **Batch plan**: Batch A (routes/architecture/tokens) ✅ complete; Batch B (Student/HOD-Analytics/Admin restyle) next; Batch C (Teacher/Parent/animation accents/route verification) after.
- **Execution rule**: finish high-priority structural work fully per turn; keep code concise; end every turn with "Completed" and "Left to Do / Next Step" sections.

## Open questions & assumptions

- Assuming landing page gradient treatment (dusk hero band) is the specific target for dashboard hero bands — to be confirmed visually during Batch B.
- Teacher and Parent `components/<role>/` and `sections/<role>/` directories may not yet exist; verify and scaffold during Batch C.
- Exact Aceternity UI / LottieFiles accent placements deferred to Batch C; no specific components chosen yet.
- No `.bolt/prompt` file exists; all global instructions are currently inline in user requests.