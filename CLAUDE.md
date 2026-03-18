# CLAUDE.md

Linktree-style single-page site for César Flores (txusillo).

## Stack

- **Framework:** Next.js (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4 with CSS variables
- **Animation:** p5.js (instance mode, client-only dynamic import)
- **Analytics:** Vercel Analytics
- **Icons:** Lucide React
- **Fonts:** JetBrains Mono (Google Fonts)

## Commands

```bash
npm run dev      # Development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Project Structure

```
app/
  globals.css     # Theme variables and global styles
  layout.tsx      # Root layout (font, analytics, metadata)
  page.tsx        # The single page
components/
  P5Background.tsx  # Client-only p5.js canvas background
  LinkCard.tsx      # Single link row component
data/
  links.ts          # All link entries — edit this to add/remove links
public/
  foto-profile.png  # Profile photo
```

## Theme

Dark mode terminal aesthetic. CSS variables defined in `app/globals.css`:

| Variable          | Value     | Usage                  |
|-------------------|-----------|------------------------|
| `--background`    | `#111111` | Page background        |
| `--surface`       | `#1a1a1a` | Card background        |
| `--surface-hover` | `#222222` | Card hover background  |
| `--border`        | `#2a2a2a` | Borders, dividers      |
| `--foreground`    | `#f0f0f0` | Primary text           |
| `--muted`         | `#888888` | Secondary text         |
| `--green`         | `#4ade80` | Accent, hover states   |
| `--green-dim`     | `#16a34a` | Selection, dim green   |

## Coding Standards

- All code must pass `npm run lint` before committing
- TypeScript strict mode — avoid `any`, use proper types
- Prefer named exports for components (`export function LinkCard`)
- Use `const` over `let`; avoid `var`
- No ESLint rule overrides without justification
- Inline style hover transitions via `onMouseEnter`/`onMouseLeave` (matches the design pattern from txusillo_website)

## p5.js Rules

- **NEVER** import p5 at the top level of any file — it accesses `window` at import time and will crash SSR
- Always use `dynamic(() => import("@/components/P5Background"), { ssr: false })` at the call site in `page.tsx`
- Inside `P5Background.tsx`, import p5 via `import("p5")` inside `useEffect` only
- Always call `sketch.remove()` in the `useEffect` cleanup to avoid memory leaks (React Strict Mode safe)
- Use instance mode: `new p5(sketchFn, domElement)` — never global mode

## Adding or Editing Links

Edit `data/links.ts`. Each entry follows this shape:

```typescript
{
  label: string;       // display name, lowercase (e.g. "github")
  url: string;         // full URL or mailto: address
  icon?: IconName;     // string key: "globe" | "github" | "instagram" | "youtube" | "linkedin" | "mail"
  sublabel?: string;   // handle or secondary info (e.g. "@txusillo")
}
```

Icons are resolved inside `LinkCard.tsx` via `iconMap`. To add a new icon, add its key to the `IconName` type in `data/links.ts` and add its entry to `iconMap` in `components/LinkCard.tsx`. Available icons: `globe`, `github`, `instagram`, `youtube`, `linkedin`, `mail`.
