# Legends of the Craft - Podcast Website

A simple podcast website built with Astro and Tailwind CSS.

## Features

- **Landing page** – Hero, intro, and CTAs
- **Episodes** – Browse all episodes as clickable cards
- **Media player** – HTML5 audio player on episode detail pages
- **Contact form** – Simple form (replace action with Formspree or your handler)
- **Membership button** – Links to configurable URL in nav and hero

## Setup

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview production build

```bash
npm run preview
```

## Configuration

- **Membership URL**: Edit `src/data/config.ts` to set `membershipUrl`
- **Hero banner**: Add your image as `public/banner.jpg` (or another path and set `heroBannerUrl` in `src/data/config.ts`). Leave `heroBannerUrl` empty (`''`) to use a solid red background only.
- **Episodes**: Add markdown files to `src/content/episodes/` with frontmatter
- **Contact form**: Replace the form `action` in `src/components/ContactForm.astro` with Formspree or your preferred handler
