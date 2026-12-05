# Teklay Gereziher - Portfolio

Personal portfolio for Teklay Gereziher, Senior Full-Stack Engineer (.NET & React).

Live site: https://teklay-gereziher.vercel.app

## Stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Hand-written CSS design system with light and dark themes (`app/globals.css`)
- Deployed on Vercel

## Structure

```
app/
  layout.tsx        Root layout, metadata, theme bootstrap
  page.tsx          Server Component that composes the sections
  content.ts        All site copy and data (edit this to change content)
  components/       One component per section, plus three small client components:
                    ThemeToggle, CopyEmail and CardGlow
  globals.css       Design tokens and styles
public/
  tk.jpg                        Portrait
  Teklay_Gereziher_Resume.pdf   Resume served by the "Download Resume" buttons
```

Only the theme toggle, the copy-email button and the card glow effect run on the
client. Everything else is server-rendered.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
```
