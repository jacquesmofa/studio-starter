# Studio starter

The studio's engine for new client websites, with three ready-made kits. Every site made from it
shares the plumbing (editors, SEO, share previews, forms, photos, publishing) and gets its own look.

| Kit | For | Pages |
|---|---|---|
| `community` (installed) | charities, community organisations, associations | Home, About, Programs, Events, Gallery, Get involved, Contact, Privacy |
| `salon` | salons, beauty, barbers, personal services | Home, Services & prices, Book, Gallery, About, Contact, Privacy |
| `ministry` | churches, ministries, faith groups | Home, About, Sermons, Ministries, Events, Give, Visit, Privacy |

## Start a new client site (2 minutes)
1. On this page, click the green **Use this template** button → **Create a new repository**.
2. Owner: `jacquesmofa` · Name: the client's site name (e.g. `bright-futures-website`) · **Public** → **Create repository**.
3. Tell your developer the new repo's name and which kit. They run, once:
   ```
   npm ci
   npm run kit -- salon            # or community / ministry
   npm run domain -- https://the-domain.org jacquesmofa/the-repo-name
   ```
   then fill `brand-dna.md`, give the site its own look, and replace everything in `PLACEHOLDERS.md`.
4. Free preview before the domain exists: repo **Settings → Pages → Source: GitHub Actions**.
   The site then appears at `https://jacquesmofa.github.io/<repo-name>/` (hidden from Google).
5. Going live: `docs/DEPLOY.md`.

## Commands
- `npm run dev`: local preview · `npm run build`: builds into `out/` (share pages + prerendered text included)
- `npm run kit -- <name>`: install a kit (once) · `npm run domain -- <url> [owner/repo]`: set the address everywhere
- `npm run cms:config`: regenerate the two editor configs after adding content files

Notes for the developer: `DEVELOPMENT.md`.
