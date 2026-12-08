# ASME BSACIST Student Section Website

Official multi-page web application for the **ASME BSACIST Student Section** at the **Department of Mechanical Engineering, B.S. Abdur Rahman Crescent Institute of Science and Technology, Chennai**.

Built with **React + TypeScript + Vite + Tailwind CSS**.

---

## Local Setup & Commands

```powershell
# 1. Install dependencies (on Windows PowerShell if npm.ps1 is restricted, use npm.cmd)
npm.cmd install

# 2. Start local development server
npm.cmd run dev

# 3. Run TypeScript & production build
npm.cmd run build

# 4. Run ESLint checks
npm.cmd run lint

# 5. Re-generate optimized WebP/AVIF copies and favicons from public/assets originals
npm.cmd run optimize:assets
```

---

## Pages & Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About, team photo, leadership (`#team`) and member interests |
| `/events` | INDUSTRIX 2026 report and the 8 planned competitions |
| `/achievements` | Verified milestones by student members |
| `/newsletter` | Newsletter, Issue 01 (Dec 2026) |
| `/updates` | Guest lecture and team meeting (coming soon), event news |
| `/gallery` | INDUSTRIX 2026 photos from Google Drive |
| `/contact` | Contact details and mailto composer |

## Branding

- ASME logo: top-left of the navigation and the favicon (`npm run optimize:assets` regenerates both from `public/assets/branding/ASME-BSACIST 1x1.jpg`).
- Crescent logo: bottom-left of the footer.
- INDUSTRIX wordmark/emblem: used only for event content (Home, Events).

## Gallery, events and team photo

- Gallery flow: academic year, then event, then photos. `src/data/gallery.ts` lists each event with its `academicYear`; years with no photos never appear.
- INDUSTRIX 2026 photos load from the shared Drive folders (`d('IMG_xxxx', 'driveId')`). IMG_6033 is the inauguration photo (first in the event, also shown on Events). Archive photos (2017-2023) are local files in `public/assets/archive/`.
- To add a new event, add an object to `galleryEvents` (and an entry in `src/data/pastEvents.ts` for the Events page). To re-sort a Drive photo, move its line between events.
- For production, download the Drive originals into `public/assets/gallery/` so the site no longer depends on Drive links.
- Team photo: `public/assets/team/industrix26-organising-team.webp` (set in `teamPhoto`, `src/data/gallery.ts`).
- Leadership and ASME technical divisions: `src/data/leadership.ts`.
- Contact and mail links use web-mail compose links (`src/lib/mail.ts`): Gmail or Outlook in the visitor's browser, sent from their own signed-in account.
- The source PDFs contain attendance sheets with student names and roll numbers. Keep them out of `public/`.

## Updating Content

- **Organization, Advisor & Confirmed Leadership**: Edit [`content/site-content.json`](content/site-content.json). Blank leadership roles are automatically omitted from public officer cards until a confirmed name is entered.
- **Events & INDUSTRIX Archive**: Edit [`src/data/events.ts`](src/data/events.ts). Event classification (`upcoming` vs `past`) is driven automatically by comparing the ISO `date` against `2026-12-07` (or the current calendar date, whichever is later).
- **Updates, Projects, Achievements & Activity Areas**: Edit [`src/data/updates.ts`](src/data/updates.ts), [`src/data/projects.ts`](src/data/projects.ts), [`src/data/achievements.ts`](src/data/achievements.ts), and [`src/data/activities.ts`](src/data/activities.ts). Leaving `latestUpdates` empty automatically hides the Latest Updates section on Home.

---

## Photo Replacement & Optimization

All original supplied files in `public/assets/` are preserved untouched. Web-optimized `.webp` and `.avif` derivatives live in `public/assets/optimized/`.

Follow [`docs/PHOTO_INTAKE_CHECKLIST.md`](docs/PHOTO_INTAKE_CHECKLIST.md) before publishing any new photographs:
1. **Team Banner**: Place the selected high-resolution full-team group photograph under `public/assets/team/`, then update `teamBannerMedia` in [`src/data/gallery.ts`](src/data/gallery.ts) (including `objectPosition` if mobile cropping needs adjustment).
2. **Event / Workshop / Project / Campus Photos**: Place approved high-resolution photos in `public/assets/events/industrix/`, `public/assets/projects/`, or `public/assets/campus/`, and register entries in `galleryItems` inside [`src/data/gallery.ts`](src/data/gallery.ts) with accurate `width`, `height`, `alt`, and `caption`.
3. **Optimize New Assets**: Add entries to [`scripts/optimize-assets.mjs`](scripts/optimize-assets.mjs) and run `npm.cmd run optimize:assets` to produce WebP/AVIF copies without overwriting source originals.

---

## Leadership & Student Roster Privacy

- **Private Roster Handling**: Keep student registration spreadsheets (such as `docs/student responds-INDUSTRIX.xlsx` or exported `.csv`/`.xlsx` Google Sheets) outside `public/` and never commit or publish raw student emails, phone numbers, or personal academic records to the live site.
- **Updating Leadership Privately**: Confirm publish consent with each officer before adding their name, role, or email to `content/site-content.json`. Keep internal roster spreadsheets in a private, access-controlled repository or Google Drive folder separate from the deployed static bundle (`dist/`).
- **Aggregate Counts**: Only publish an aggregate membership count once verified from the official roster.
- **No Tracking**: This application includes no backend, analytics scripts, tracking cookies, or external database.

---

## Deployment

Run `npm.cmd run build` to output the static production bundle into `dist/`.

- **Vercel**: Supported via [`vercel.json`](vercel.json) SPA rewrites (`"/(.*)" -> "/index.html"`).
- **Netlify / Cloudflare Pages**: Supported via [`public/_redirects`](public/_redirects) (`/* /index.html 200`).
- **Other Static Hosts**: Serve `dist/` with a fallback rewrite to `/index.html` for client-side routes, and ensure `docs/` and `content/` are not served as public directory listings.
