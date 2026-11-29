# Fuusio 80

Website for Fuusio 80, the 80th annual ball of the Guild of Physics (13.3.2027), and for the
jubilee year around it. Built on a stripped-down copy of
[fk-web](https://github.com/fyysikkokilta/fk-web): Next.js, Payload CMS, Base UI, Tailwind CSS,
PostgreSQL, next-intl (fi/en).

## What is in it

- **Pages** (Payload collection): free content with a localized path, optional table of contents.
  The page with the path `home` is the front page, shown at `/fi` and `/en`.
- **Content blocks**: Events (list, tabs or calendar), Section Cards (3D link cards), Link Buttons,
  Team, Card, Collapsible, Two Columns, PDF Viewer, Rotatable Plane (an image with a front and a
  back side that can be turned around).
- **Main Navigation**: the menu, the header logo and an optional floating logo for wide screens.
  With a logo set, the header shows the logo alone and the site title is its alt text.
- **Site Design**: the background image and side graphic shared by every page.
- **Sponsors**: the Partner Section global is shown at the bottom of every page.
- **Media** and **Documents** (PDF) uploads, stored on disk in `public/media` and
  `public/documents`.

### Events

Events are added by hand in the Events block, with a title, description and optional image. Each
event is one of two kinds:

- **Linked to Ilmomasiina**: give the link to the event (e.g.
  `https://ilmo.fyysikkokilta.fi/events/fuusio-80`). Date, location, price and the signup state are
  read from the public API of Ilmomasiina (`ILMO_URL`, default `https://ilmo.fyysikkokilta.fi`),
  using its English translation on the English site when one exists.
- **Doesn't have signup**: the date, location and price are entered in the block.

Events are sorted into upcoming and past by their date. Ilmomasiina only lists past events for a
limited time, so the details of old linked events eventually disappear.

### Link buttons

Buttons that open external sites. A button is an oval, green by default. Each button can have its
own color: green, dark blue, gold, beige, light blue or orange. The text and the border get colors that
suit the chosen color.

A button can have its own graphic instead of the oval, e.g. a hand-drawn PNG with a transparent
background:

- With the label on top, the graphic is stretched to the size of the button, so draw it wide.
- With **The graphic already contains the text** ticked, the graphic is shown alone in its own
  proportions. The label is still needed, as screen readers read it.

## Design

The look follows the Fuusio 80 design rules. Colors and fonts are set in
`src/app/(frontend)/globals.css` and `src/app/fonts.ts`.

| Color        | Hex       | Token              | Used for                            |
| ------------ | --------- | ------------------ | ----------------------------------- |
| Dark blue    | `#00274f` | `fuusio-darkblue`  | Page background, panels             |
| Yellow       | `#d8b435` | `fuusio-gold`      | Headings, lines, highlights         |
| Light yellow | `#ddd3a3` | `fuusio-beige`     | Body text, button text              |
| Green        | `#7c9767` | `fuusio-green`     | Buttons                             |
| Blue         | `#60878a` | `fuusio-lightblue` | Links, menu hover and active states |
| Orange       | `#b26f00` | `fuusio-orange`    | A color choice of the link buttons  |

- **Headings**: Glass Antiqua. It has one weight only, so headings cannot be bold.
- **Body text**: Fraunces, ExtraLight 200.

The `fk-*` colors left in `globals.css` come from fk-web. They remain for the color pickers of the
admin panel (Card block, text color).

## Development

Requires Node 26, pnpm 12 and PostgreSQL. PDF uploads also need Ghostscript.

### With Docker

The simplest way: Postgres and the dev server in containers, nothing else to install.

```bash
cp .env.example .env   # fill in PAYLOAD_SECRET (e.g. openssl rand -hex 32)
docker compose -f docker-compose.local.yml up
```

The site is at http://localhost:3000. The dev server creates the tables by itself. The database
is only reachable from inside the containers, so run database commands through the app container.

### Without Docker

```bash
cp .env.example .env   # fill in DATABASE_URI and PAYLOAD_SECRET
pnpm install
pnpm migrate           # create the tables
pnpm dev
```

### Seeding

The seed fills an **empty** database with placeholder content in both languages. It uses every
block at least once, so a seeded site doubles as a visual test of the theme: events in all three
layouts, a style sample page (`/fi/tyylinayte`) with every rich text feature, team photos, partner
logos, a PDF and button graphics. The placeholder images and the PDF are drawn in code. The
Fuusio 80 logo and the page background are real, from `src/seed/assets`.

```bash
# Database created with pnpm migrate
pnpm seed

# Database created by the dev server, as in the Docker setup
docker exec -e NODE_ENV=development fuusio80-website-app-1 pnpm exec payload run src/seed.ts
```

`pnpm seed` runs in production mode. On a database that the dev server created, it stops at a
question about running migrations and waits forever, so use the second command there. Without
Ghostscript the seed logs a warning and leaves out the PDF content.

### Admin panel

The admin panel is at `/admin`. Login is Google OAuth only, like in fk-web: set
`GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, and allow the redirect URI
`<NEXT_PUBLIC_SERVER_URL>/api/users/oauth/google/callback` in Google Cloud. To create the first
user, set `ALLOW_NON_EXISTING_USERS=true`, log in once, and set it back to `false`. After that,
add more users by email in the admin panel.

### Checks

After changing collections, globals or blocks run `pnpm generate:payload` and commit the result.
Run it with the Google keys set, or as `IS_CI=true pnpm generate:payload`: without them the login
fields of the users drop out of the generated types.

```bash
pnpm test        # unit tests for the event helpers
pnpm typecheck   # run pnpm typegen first on a fresh checkout
pnpm lint
pnpm format
pnpm build
```

## Deployment

`Dockerfile` builds a standalone image and `docker-compose.yml` runs it. Uploaded files live in
the `public/media` and `public/documents` volumes, so back those up together with the database.
