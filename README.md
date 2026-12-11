This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Generate solid, tonal, duotone, and glass variants

Convert one SVG:

```bash
python3 scripts/convert-icon.py icons/outline/navigation/arrow-up.svg --output generated-icons
```

Convert a folder while preserving its category subfolders:

```bash
python3 scripts/convert-icon.py icons/outline --output generated-icons --color '#38bdf8'
```

Outputs are written under `solid/`, `tonal/`, `duotone/`, and `glass/`. Existing outputs require
`--force` to replace. Geometry, transforms, and viewBox are preserved.
Solid fills closed shapes with opaque color while retaining open strokes.
Tonal adds translucent fills to closed outlines; glass adds translucent gradients.
These are automatic styling treatments, not reconstructions of the handcrafted
source variants. Open strokes remain open; complex CSS-based SVGs may need cleanup.

Duotone applies a diagonal split between translucent and opaque paint of the selected color.
