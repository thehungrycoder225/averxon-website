# AVERXON Studios and IT Solutions

The website of AVERXON, a Filipino team from Marinduque that makes games from Philippine folklore and builds websites and systems for schools, businesses and communities.

**Coding the culture. Creating the future.**

## The home page

The home page is one continuous 3D shot in 16 scenes. Every object is built from the same 5,206 triangles, baked from the AVERXON logo: the arrow becomes the Bakunawa, the Bakunawa circles a floating world of games, and that world becomes a network, a wireframe, a processor and a guarded signal that explain how we tackle an IT project.

It ends at the launch pad. Each completed field of the contact form lights a gate, and sending flies the arrow through them. Visitors then choose how to send the message: Gmail, their email app, or copy.

The page is complete without any of this. It falls back to an ordinary stacked document when there is no JavaScript or WebGL2, when the window is too short for the copy (under 560px, or 720px on phones), or when the visitor prefers reduced motion.

## Run it

Needs Node.js 22.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` then `npm start` | Production build and server |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | Browser and accessibility tests (Playwright, run `npx playwright install chromium` once) |
| `npm run verify:g3` | Checks that locked docs, routes and assets are intact |

On Windows, `verify:g3` fails if Git converted the docs to CRLF. Clone with `git clone -c core.autocrlf=false <url>`.

## Where things are

```
app/                      Routes. page.tsx and film.css are the home page
components/experience/
  FilmHome.tsx            Home page content. Edit copy here
  FilmRuntime.tsx         Starts and stops the film
experience/film/
  film.js                 Scrolling, navigation, the launch form
  scene.js                Three.js scene: shapes, camera, labels, shaders
  mark.json               The logo as triangles: positions and colors
content/                  Games, news and achievements for the other pages
components/site/          Header, footer and cards for the other pages
docs/                     Locked design and governance documents
tests/                    Unit and browser tests
```

### Change the home page

- **Text:** `components/experience/FilmHome.tsx`.
- **Camera for a scene:** the `shots` list in `scene.js` (position, dolly, rotation, scale).
- **A shape:** each entry in `KEYS` in `scene.js` is a blue half (engineering) and an amber half (imagination).
- **Add or remove a scene:** change the sections in `FilmHome.tsx`, then `keyOf` and `shots` in `scene.js`, the film height in `film.css`, the scene numbers in `film.js` and `scene.js`, and the list in `tests/e2e/acceptance.spec.ts`. The console warns if the counts disagree.

## Stack

Next.js 15, React 19, TypeScript, Tailwind CSS 4, Three.js, GSAP ScrollTrigger, Zod, Vitest and Playwright. Hosted on Vercel.

## Deploy

See [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md). Set `NEXT_PUBLIC_SITE_URL` to the production address. The governance gates in [docs/master-lock.md](docs/master-lock.md) require explicit approval before a production deployment.

## Known limits

- The launch form prepares a message for the visitor to send. It does not send or store anything itself.
- `components/site/ContactForm.tsx` and `app/connect/actions.ts` are not used by any page. That action reports success without delivering the message, so connect it to an email service before using it.
- The end-to-end test for the Connect form expects that unused form on `/connect`, so it fails until the form is restored or the test is removed.

## Contact

Barangay Bantad, Boac, Marinduque · 0907-452-7117 · averxonstudioassociation@gmail.com

Game art, characters and the AVERXON mark belong to AVERXON Studios. No license is granted for reuse.
