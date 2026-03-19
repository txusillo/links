# txusillo — links

A simple project that serves as a centralized way to show all the important links to your website.

Built with Next.js, TypeScript, Tailwind CSS v4, and a p5.js animated background. Deployed on Vercel.

## Stack

- **Framework:** Next.js (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** p5.js
- **Icons:** Lucide React
- **Font:** JetBrains Mono
- **Analytics:** Vercel Analytics

## Adding links

Edit [`data/links.ts`](data/links.ts). Each entry:

```typescript
{
  label: string;     // display name
  url: string;       // full URL or mailto:
  icon?: IconName;   // "globe" | "github" | "instagram" | "youtube" | "linkedin" | "mail"
  sublabel?: string; // handle or secondary info
}
```


## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## License

This project is released under [CC0 1.0 Universal](LICENSE) (Public Domain). You are free to use, copy, modify, and distribute this work for any purpose without asking permission or giving credit.


