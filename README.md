<div align="center">

<p align="center">
  <img src="./app/opengraph-image.png" alt="Grotesk Icons library preview" />
</p>

# GROTESK ICONS

*A focused collection of crisp, customizable SVG icons for modern web products.*

[![Live site](https://img.shields.io/badge/live-icon.razeev.com-8ad7eb?style=for-the-badge&logo=vercel&logoColor=D9E0EE&labelColor=1E202B)](https://icon.razeev.com)
[![Last commit](https://img.shields.io/github/last-commit/ascx-labs/Grotesk-Icons?style=for-the-badge&logo=git&logoColor=D9E0EE&labelColor=1E202B&color=86dbd7)](https://github.com/ascx-labs/Grotesk-Icons/commits/main)

**Built with:**

![Next.js](https://img.shields.io/badge/Next.js-1E202B?style=for-the-badge&logo=nextdotjs&logoColor=ffffff)
![React](https://img.shields.io/badge/React-1E202B?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-1E202B?style=for-the-badge&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-1E202B?style=for-the-badge&logo=tailwindcss&logoColor=06B6D4)
![Motion](https://img.shields.io/badge/Motion-1E202B?style=for-the-badge&logo=framer&logoColor=ffffff)

</div>

## Overview

Grotesk Icons is a browsable SVG icon library with live style, color, and size controls. It is built for designers and developers who want consistent icon language across a product, with React-ready exports and direct shadcn registry installation.

## Features

- **Seven visual styles** — Compare Outline, Solid, Tonal, Duotone, Glass, Pixelated, and Dotted treatments.
- **Live customization** — Preview supported colors and sizes before copying or downloading an icon.
- **React-ready exports** — Copy clean SVG markup or install an icon as a component.
- **shadcn registry support** — Install an individual icon directly from `icon.razeev.com` with your preferred package manager.
- **Categories and liked icons** — Browse the collection by category and save favorites locally in the browser.
- **Streamed library loading** — Load icons progressively through the variant API instead of blocking on the complete collection.

## Live site

Browse the collection at [icon.razeev.com](https://icon.razeev.com).

## Getting started

### Prerequisites

- Bun 1.4+
- Node.js 20+ (used by the Next.js toolchain)

### Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/ascx-labs/Grotesk-Icons.git
   ```

2. **Enter the project directory**

   ```bash
   cd Grotesk-Icons
   ```

3. **Install dependencies**

   ```bash
   bun install
   ```

4. **Start the development server**

   ```bash
   bun dev
   ```

5. **Open the app**

   Visit [http://localhost:3000](http://localhost:3000).

### Production commands

```bash
bun run lint
bun run build
bun start
```

## Install an icon with shadcn

Choose an icon name and style, then run the command for your package manager. For example, to install the outline camera icon:

```bash
# Bun
bunx shadcn@latest add https://icon.razeev.com/r/camera?variant=outline

# npm
npx shadcn@latest add https://icon.razeev.com/r/camera?variant=outline

# pnpm
pnpm dlx shadcn@latest add https://icon.razeev.com/r/camera?variant=outline

# Yarn
yarn dlx shadcn@latest add https://icon.razeev.com/r/camera?variant=outline
```

The registry accepts `outline`, `solid`, `tonal`, `duotone`, `glass`, `pixelated`, and `dotted` variants. Generated components are written to `components/icons/` by shadcn.

## Icon generation

The conversion script creates style treatments from an SVG source while preserving its geometry and `viewBox`.

```bash
# Convert one source icon
python3 scripts/convert-icon.py icons/outline/navigation/arrow-up.svg --output generated-icons

# Convert a folder and preserve category directories
python3 scripts/convert-icon.py icons/outline --output generated-icons --color '#38bdf8'
```

Generated output includes Solid, Tonal, Duotone, Glass, Pixelated, and Dotted treatments. Existing files require `--force` to be replaced. Pixelated conversion uses the masks in `scripts/pixelated-masks.json`; new source icons may need a matching mask.

## Project structure

- `app/` — Next.js routes, homepage, library, docs, and icon registry endpoint.
- `components/` — Navigation, hero, library controls, modal, and shared UI.
- `icons/` — Source and generated SVG assets grouped by style and category.
- `lib/icons.ts` — Filesystem-backed icon catalog loader and normalization.
- `scripts/` — Icon extraction and style-conversion utilities.

## Registry endpoint

The browser library streams one style at a time from:

```text
GET https://icon.razeev.com/api/icons?variant=outline
```

Individual shadcn registry items are available at:

```text
GET https://icon.razeev.com/r/{icon-name}?variant=outline&color=%230ea5e9&size=96
```

Supported sizes are integers from 1 to 1024. Colors accept `currentColor`, safe hexadecimal values, and the built-in gradient names.

## Contributing

Keep new SVGs inside the appropriate style and category directory, use descriptive lowercase filenames, and run the lint check before opening a pull request.

```bash
bun run lint
```
