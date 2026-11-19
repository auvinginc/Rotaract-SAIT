# Rotaract Club of SAIT website

This site introduces the Rotaract Club of SAIT, a student-led community service and leadership organization at the Southern Alberta Institute of Technology in Calgary, Alberta. The homepage covers the club’s work, campus life, community projects, and how to join through SAITSA Rubric.

## Local development

Install Node.js 22 or newer and npm. Run these commands from the project root.

```bash
npm ci
npm run dev
```

Open [the local homepage](http://localhost:3000).

## Verification and production

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

The stack uses Next.js App Router, React, TypeScript, Tailwind CSS, Lucide icons, and locally bundled Manrope and Instrument Serif fonts.

## Project structure

```text
public/
  logos/          Official Rotaract Club of SAIT PNG
src/
  app/            Homepage, site metadata, and theme styles
  components/     Logo, navigation, photo slots, and scroll effects
  data/           Navigation, links, activities, projects, and events
AGENTS.md         Project conventions for future Codex sessions
```

## Updating content

- Edit page copy, team information, and the footer in `src/app/page.tsx`. Update links, activities, projects, and events in `src/data/club.ts`.
- When dates are confirmed, replace sample event entries with approved titles, categories, dates, times, venues, and Rubric links. Remove the `sample` flag from confirmed entries. Add an optional image with descriptive alt text.
- To add photos, place approved club photographs in `public/images/`. Set the relevant `image` entry in `src/data/club.ts` for activities, projects, and events. For the hero and gallery, pass an `image` with `name`, `alt`, and responsive `sizes` to the relevant `PhotoSlot` in `src/app/page.tsx`. Use optimized JPEG or WebP files and check the crop on mobile and desktop.
- Theme variables are in `src/app/globals.css`. The official PNG is in `public/logos/`. Its sampled cranberry is `#D22163`. The darker interface cranberry is `#BC1653`.

## Status and next steps

The homepage is ready for local review. Photo slots, event previews, executive profiles, the club email, and LinkedIn are marked as placeholders. Membership and the event-list link point to the club’s Rubric URL. Verify the public Rubric flow before launch.

After homepage review, planned additions include About and Executive Team pages, event details, a project gallery, volunteer opportunities, announcements, and contact information. Membership can continue through Rubric. Member resources and ClubRunner integration can be evaluated separately.

## Deployment

A hosting platform has yet to be selected. On a Node.js host, install with `npm ci`, build with `npm run build`, and start with `npm start`. On a platform with a Next.js preset, select it and use the project root. Test the public homepage and outbound links after deployment.
