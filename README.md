# ExuApplePie.github.io

My portfolio and resume site, built with [Astro](https://astro.build/) and Tailwind CSS on the
[DevPortfolio](https://github.com/RyanFitzgerald/devportfolio) template (MIT licence, see LICENSE.md).
It publishes to https://exuapplepie.github.io through GitHub Actions (started by hand for now, see `.github/workflows/deploy.yml`).

## What's where

```
src/config.ts                     Home page content: name, about, skills, projects, experience, education
src/pages/index.astro             Home page (resume)
src/pages/projects/*.astro        One case-study page per project
src/components/project/           Shared pieces for project pages (top bar, headings, picture zoom)
public/media/<project>/           Screenshots and videos for each project
public/js/dia.js                  Animated step-by-step diagrams used on project pages
public/js/sports-better.js        Diagram data for the Sports Better page
public/resume.pdf                 Your resume (add it)
.github/workflows/deploy.yml      Builds and publishes the site
```

## Run it locally

Needs Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the finished site to dist/
```

## Before publishing

Search the repo for `TODO`. The main ones are in `src/config.ts`: your full name, LinkedIn,
experience, education dates and the about text. Then add `public/resume.pdf`.

## Add a project

1. Put its pictures and videos in `public/media/<project-name>/`. Use JPG or WebP for screenshots,
   and MP4 or WebM for video. Keep each video under about 10 MB.
2. Copy `src/pages/projects/arknights-recruitment-optimizer.astro` to a new file and rewrite it.
3. Add the project to `projects` in `src/config.ts`, with `page: "/projects/<file-name>/"`.

## Animated diagrams

A diagram is a list of boxes, arrows and steps. Put `<div data-flow="name"></div>` where it should
appear, load `/js/dia.js`, then call `Dia.flow(element, definition)`. The Arknights page has a small
example at the bottom of its file.

## First-time GitHub setup

In the repo, go to Settings > Pages and set Source to **GitHub Actions**.
