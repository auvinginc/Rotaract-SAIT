# Rotaract Club of SAIT website

This site introduces the Rotaract Club of SAIT, a student-led community service and leadership organization at the Southern Alberta Institute of Technology in Calgary, Alberta. The homepage covers the club’s work, campus life, community projects, and how to join through SAITSA Rubric.

## Local development

Install Node.js 22 or newer and npm. Run these commands from the project root.

```bash
npm ci
npm run dev
```

Open the [local homepage](http://127.0.0.1:3001) or the [About page](http://127.0.0.1:3001/about).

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
  app/            Homepage, About page, site metadata, and theme styles
  components/     Logo, shared navigation and footer, photo slots, and scroll effects
  data/           Club content, executive profiles, and Instagram configuration
AGENTS.md         Project conventions for future Codex sessions
```

## Updating content

- Edit homepage copy in `src/app/(public)/page.tsx` and About copy in `src/app/(public)/about/page.tsx`. Update common links, activities, projects, and events in `src/data/club.ts`.
- Update the executive term, roster, and About photo slots in `src/data/about.ts`. Add approved portrait files under `public/images/` and set each portrait’s `name` and `alt`. Include bios, programs of study, and LinkedIn URLs once approved. Visitors can reach the directory at `/about#our-team`.
- Manage Community Impact initiatives and organizations in `src/data/impact.ts`. The directory includes published initiatives and loads additional results in batches. The showcase uses featured initiatives in display order. Set each initiative’s organization IDs to connect the records. Put approved photos under `public/images/` and include a source and period for any verified metric. Add a current organization logo and set its approval to `approved` once permission is confirmed.
- Before public launch, confirm Rotaract SAIT’s Ronald McDonald House Alberta dinner volunteering details with the club. The organization’s public site verifies its volunteer program.
- When dates are confirmed, replace sample event entries with approved titles, categories, dates, times, venues, and Rubric links. Remove the `sample` flag from confirmed entries. Add an optional image with descriptive alt text.
- To add photos, place approved club photographs in `public/images/`. Set the relevant `image` entry in `src/data/club.ts` for activities, projects, and events. For the hero and Club Life galleries, set the `image.name` and `image.alt` fields in `src/data/club.ts`. Use optimized JPEG or WebP files and check the crop on mobile and desktop.
- Theme variables are in `src/app/(public)/globals.css`. The official PNG is in `public/logos/`. Its sampled cranberry is `#D22163`. The darker interface cranberry is `#BC1653`.

## Hero photo carousel

Set the three entries in `heroPhotos` in `src/data/club.ts` in their intended order. Add authentic photos under `public/images/` and set each entry’s `image.name` and `image.alt`. Entries without images use labeled placeholders.

The desktop arrangement makes one rotation when it comes into view, then rests on the first photo. Afterward, click a card or select it with the keyboard to bring it to the front. Adjust `--rotation-duration` and the hold points in `orbit` in `src/components/hero-photo-carousel.module.css` to change the pacing. Set the duration to `0s` to skip the automatic rotation. The mobile slider uses scroll snap and does not rotate automatically.

## Instagram homepage preview

The Instagram section links to the club’s official profile. It displays a profile card whenever no posts are available. Use [`src/data/instagram.ts`](src/data/instagram.ts) to change the preview limit (one to four), switch to manual mode, or exclude a post by its permalink or shortcode.

### Curated posts

Add club-approved Instagram permalinks to `curated` in display order. Set `kind` to `photo`, `carousel`, or `reel`.

- Place approved stills in `public/images/instagram/`. Set `thumbnail` to the corresponding `/images/instagram/...` path and provide descriptive `alt` text. For a carousel, use the first image or the approved cover.
- For a Reel, set `video` to a club-owned `/videos/instagram/...` file in `public/videos/instagram/`. Use a small, web-optimized H.264 MP4 or WebM. Pair it with a cover or a still from the video so the card has a reliable preview while off-screen, in reduced-motion or data-saving mode, or when playback is blocked.
- Cards without a still or with a failed image are omitted. If a curated post is archived or deleted, remove its entry or add it to `excluded`. Any separately stored local media can be removed from the project as well.

The four curated posts use locally stored media supplied by the club. The gallery plays the full recruitment Reel in a silent, web-optimized version. Its cover uses a matching still, and the card links to the original Reel on Instagram.

### Automatic feed with Meta Instagram Login

1. Confirm that **@rotaractsait** is an Instagram Business or Creator account. This login method requires a Professional account. A linked Facebook Page is optional.
2. Set up the Instagram product with **Instagram Login** in a Meta app. Add the club’s account to the app and authorize `instagram_business_basic`. Meta documents Standard Access for accounts you own or manage and have added to the app. Use Advanced Access and follow Meta’s review process if the app serves accounts outside that scope.
3. Use Meta’s app setup or Business Login flow to generate an Instagram user access token for the club. If using Business Login, use the app’s configured HTTPS redirect URI and exchange the authorization code on a trusted server. Exchange the short-lived token for a long-lived one. Copy the Instagram-scoped user ID for the same account.
4. Set `INSTAGRAM_USER_ID` and `INSTAGRAM_ACCESS_TOKEN` in `.env.local` or the host’s private server environment. Keep `mode` set to `automatic`. Restart local development or rebuild and redeploy with these variables available at build and runtime. Keep the token out of source control, browser code, and public environment variables.
5. Refresh or replace the long-lived token before it expires. Meta describes a 60-day lifetime and a refresh endpoint for eligible, unexpired tokens. The site reads the token from server configuration and does not renew it.

[Meta Instagram Login overview](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login) · [Business Login and token setup](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login/business-login)

The server reads the app-authorized account’s latest media from version `v26.0` of the Instagram Graph API. It refreshes on the next homepage request after 15 minutes and replaces the previous snapshot with the successful response. Posts that Meta stops returning drop out at that point. The media feed cannot tell whether a missing post was deleted, archived, or otherwise became unavailable. The cache is per server instance. Transient failures retry after two minutes and can serve the last successful snapshot for up to two hours from its original fetch. Access errors clear the snapshot when detected. After expiry, the page shows the profile card. With no credentials, automatic mode can display curated posts. Once connected, automatic mode selects posts only from the API feed, so a curated entry cannot reintroduce a removed post. Configured local media can supply a cover or a missing video for a matching post while Meta still returns that post.

Cards link directly to the originals in a new tab. Only one mostly visible Reel can start a muted inline preview at a time. It loops while in view and pauses when it leaves view or a visitor selects Pause Reel previews. Reduced motion, supported data-saving preferences, and background tabs disable playback. The cover remains available if playback is blocked.

For automatic posts, Meta provides photo URLs and carousel covers when available. Meta can omit Reel video URLs, including for licensed audio. API media requests go directly to Meta's CDN because signed URLs can expire. The gallery shows a cover-only card if Meta omits the video and skips entries without a usable still. [Meta media fields and limitations](https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media)

## Status and next steps

The Events page is available at `/events`, with shareable details at `/events/<slug>`. Add confirmed events and editable categories in `src/data/events.ts`. Keep each slug and internal ID stable when the title or schedule changes. Store timed events as ISO timestamps with offsets or UTC and supply their display timezone. All-day events use local date strings and an exclusive end date. Local development fixtures demonstrate the layouts without entering production listings or downloads. The homepage uses real upcoming events when available and falls back to its labeled editorial previews.

The server-side event repository is the boundary for replacing the current data source. Its public projections exclude private, unpublished, excluded and source-deleted records. External calendar snapshots, provider identities, sync history and website overrides are separate from public content. Store one identity per connected calendar and provider occurrence, with the original occurrence key retained on reschedule. A future backend can enforce that key as unique and use it for idempotent updates without replacing website-managed fields. Manual and automatic publication policies belong in the administration layer, independently of automatic sync. Individual ICS files are event snapshots. A future subscription feed should use the repository’s public calendar projection.

The homepage and About page are ready for local review. Some photo slots and event previews are marked as placeholders. The About page lists the executive team and includes the club’s contact email. Membership and the event-list link point to the club’s Rubric URL. Verify the public Rubric flow before launch.

Planned additions include event details, a project gallery, volunteer opportunities, announcements, and contact information. Membership can continue through Rubric. Member resources and ClubRunner integration can be evaluated separately.

## Local administration workspace

Start the normal development server and open [the dashboard](http://127.0.0.1:3001/admin). The development script binds to loopback. The admin server boundary also requires development mode and a loopback host. A scoped request guard returns 404 for production admin URLs, including client navigation requests. The local workspace label represents the preview environment.

Public pages use the `(public)` route group and admin has its own root layout. Both keep their existing URL conventions. The overview reads the current executive roster, event repository, yearbook catalog, club resources, and on-disk media inventory. Upcoming totals exclude development event examples. Section links reserve editor destinations. Draft counts reflect current records, while the activity panel awaits revision storage.

### Before connecting a backend

- Select an identity provider and define how invitations are issued, accepted, revoked, and transferred between executive terms. Require authenticator-app MFA using TOTP, with a recovery process. Enforce roles and MFA on the server for every protected read and write, including previews and assets that are private.
- Choose the content store and media storage. Preserve existing stable IDs and event slugs. Define drafts, approvals, published snapshots and revision restoration before introducing editing. Keep schema-controlled content and visibility separate from the public components that control layout and motion.
- Decide who can edit, approve, publish, restore or manage access. Record these actions in a durable audit history. Connect integrations through scoped server-side credentials and keep synchronized data separate from intentional editorial overrides.

## Deployment

A hosting platform has yet to be selected. On a Node.js host, install with `npm ci`, build with `npm run build`, and start with `npm start`. On a platform with a Next.js preset, select it and use the project root. Test the public homepage and outbound links after deployment.
