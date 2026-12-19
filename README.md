# Kirkland JP Limo Services website

A black, cinematic, multi-page website for Kirkland JP Limo Services, a luxury chauffeur and airport transfer company serving all of California.

- Next.js 16 (App Router), TypeScript strict, Tailwind CSS v4, Framer Motion, GSAP + ScrollTrigger, Lenis, Embla carousel
- No 3D, no WebGL, no maps. Every visual is a real photo or video (or a placeholder for one).
- No backend and no database. Forms go to Formspree.
- The site looks finished with zero media files. Missing photos and videos show a black and gold placeholder.

## Contents

1. [Setup guide (Windows, beginner)](#setup-guide-windows-beginner)
2. [How to add media](#how-to-add-media)
3. [Media slot table](#media-slot-table)
4. [How to edit content](#how-to-edit-content)
5. [Content to confirm with the client](#content-to-confirm-with-the-client)
6. [Project structure](#project-structure)
7. [Troubleshooting](#troubleshooting)
8. [Client handover checklist](#client-handover-checklist)

## Setup guide (Windows, beginner)

### 1. Install the requirements

Install these three programs (accept the defaults):

- Node.js LTS: https://nodejs.org
- Git: https://git-scm.com
- VS Code: https://code.visualstudio.com

Open PowerShell and check each one works:

```powershell
node -v
npm -v
git --version
```

Each command should print a version number.

### 2. Open the project

Unzip the project, then in VS Code choose **File > Open Folder** and pick the unzipped folder. Open the terminal with **Terminal > New Terminal**.

### 3. VS Code extensions

VS Code will offer the recommended extensions from `.vscode/extensions.json`. Click **Install All**. They are: ESLint, Prettier - Code Formatter, Tailwind CSS IntelliSense, Error Lens, Auto Rename Tag, Path Intellisense, Pretty TypeScript Errors and GitLens (optional). `.vscode/settings.json` turns on format on save.

### 4. Install and run

```powershell
npm install
Copy-Item .env.example .env.local
```

Open `.env.local` and fill in:

| Variable                   | What it is                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_FORMSPREE_ID` | Create a free form at https://formspree.io and paste its ID (the part after `/f/`).                                 |
| `NEXT_PUBLIC_BOOKING_URL`  | The booking link. Default: `https://customer.moovs.app/kirkkland-jp-services/new/info` (keep it exactly like this). |
| `NEXT_PUBLIC_SITE_URL`     | The live website address, for example `https://www.example.com`. Use `http://localhost:3000` while developing.      |

Then start the site:

```powershell
npm run dev
```

Open http://localhost:3000.

### 5. Add videos and photos

See [How to add media](#how-to-add-media).

### 6. Edit content

See [How to edit content](#how-to-edit-content).

### 7. Before you push

Both commands must finish with no errors:

```powershell
npm run lint
npm run build
```

### 8. Git and GitHub

1. Create an **empty** repository on https://github.com/new (no README, no .gitignore).
2. In the VS Code terminal:

```powershell
git init
git add .
git commit -m "First version"
git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

`.gitignore` already excludes `node_modules`, `.next` and `.env.local`, so your secrets and build files are never uploaded.

**Warning:** GitHub blocks any single file over 100 MB, and big videos slow the repository. Keep each video under about 10 MB, or host videos elsewhere (see below).

### 9. Deploy on Vercel (free)

1. Sign in at https://vercel.com with your GitHub account.
2. **Add New > Project**, then import your repository.
3. Open **Environment Variables** and add `NEXT_PUBLIC_FORMSPREE_ID`, `NEXT_PUBLIC_BOOKING_URL` and `NEXT_PUBLIC_SITE_URL` (use the final live address).
4. Click **Deploy**. Every later `git push` redeploys automatically.

Custom domain: in Vercel open the project, then **Settings > Domains**, add the domain, and follow the DNS instructions. Usually you add an `A` record for the root domain and a `CNAME` record for `www` at the company where the domain was bought. Then update `NEXT_PUBLIC_SITE_URL` to the new address and redeploy.

## How to add media

All photos and videos are defined in one file: `src/data/media.ts`. Components never contain file paths.

### 1. Compress each video first

Install ffmpeg (https://ffmpeg.org, or `winget install ffmpeg`). Then run these in PowerShell in the folder with your original video:

```powershell
ffmpeg -i input.mov -vf "scale=1920:-2" -an -c:v libx264 -crf 28 -preset slow -movflags +faststart hero.mp4
ffmpeg -i input.mov -vf "scale=1280:-2" -an -c:v libx264 -crf 30 -preset slow -movflags +faststart hero-mobile.mp4
ffmpeg -i hero.mp4 -frames:v 1 hero-poster.jpg
```

What each part does:

- `-i input.mov` is the video you start with.
- `-vf "scale=1920:-2"` resizes it to 1920 pixels wide and keeps the shape (use 1280 for the phone version).
- `-an` removes the sound (background videos are silent).
- `-c:v libx264` makes a standard H.264 MP4 that plays on every phone, including iPhone.
- `-crf 28` sets quality and size. A higher number means a smaller, softer file (30 for mobile).
- `-preset slow` takes longer to make a smaller file.
- `-movflags +faststart` lets the video start playing before it has fully downloaded.
- `-frames:v 1 hero-poster.jpg` saves one frame as the poster photo.

`brand-film.mp4` keeps its sound, so leave out `-an` for that one:

```powershell
ffmpeg -i film.mov -vf "scale=1920:-2" -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 128k -movflags +faststart brand-film.mp4
```

**HandBrake settings** (https://handbrake.fr): Preset "Fast 1080p30", Format MP4, Video Encoder H.264, Constant Quality RF 28, tick "Web Optimized", and on the Audio tab remove all tracks (except for the brand film).

### 2. Rename files

Names must match the table below exactly: lowercase, same extension.

### 3. Drop the files in

Videos go in `public/videos`. Photos go in `public/images`. Photos should be JPG or WebP, about 2400 px wide, under 400 KB.

### 4. Check them

Restart `npm run dev`, open http://localhost:3000/dev/media and check every slot turns green ("Found"). This page works only while developing and returns a 404 in production.

### 5. Use a different file name or an external URL

Change only `src/data/media.ts`. The `src` field can be a local path like `/videos/hero.mp4` or a full URL like `https://res.cloudinary.com/.../hero.mp4`. For external photo hosts, also add the host to `images.remotePatterns` in `next.config.ts`.

### 6. Large videos

GitHub blocks files over 100 MB. Choose one:

- **(a)** Keep each video under about 10 MB and put it in `public/videos`.
- **(b)** Upload it to a video host (Cloudinary, Bunny, Mux or a Vimeo direct file link) and paste the full URL into `src/data/media.ts`.

### 7. Where to find free footage

If the client has no footage: Pexels, Pixabay, Coverr and Unsplash. The client's own footage is best. Check every license, and do not use car-brand promotional videos or anything you do not have the rights to. The client's current website already has airport and service photos. They may be reused only if the client confirms they own them (OWNER_TO_CONFIRM).

### How videos behave

- Background videos are always muted, looping, inline and `preload="metadata"` (the hero uses `preload="auto"` on desktop).
- They play only while visible and pause when the tab is hidden. No more than 2 play at once.
- Visitors with reduced motion, Save-Data on, or a 2g/3g connection see the poster photo only.
- Phones use the smaller `mobileSrc` file when one is set.
- Hover previews on cards load on first hover, on desktop only. Touch screens show the photo.
- The hero has a visible Pause/Play button.
- `brand-film.mp4` opens in a lightbox with sound and controls. Captions go in `public/captions/brand-film.en.vtt`.

## Media slot table

All files the site expects (generated from `src/data/media.ts`). A video slot also lists its poster photo.

| Slot                       | File                                        | Where it appears                                                  | Recommended size / what to look for                                                                                                                                            |
| -------------------------- | ------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| hero                       | `videos/hero.mp4`                           | Home page: full-screen hero background                            | 1920x1080 MP4 (H.264), no audio, 8 to 15 seconds, seamless loop, under 10 MB. Black sedan at dusk, a chauffeur opening a door, city lights, an airport arrival. Seamless loop. |
| hero                       | `videos/hero-mobile.mp4`                    | Home page: full-screen hero background                            | 1920x1080 MP4 (H.264), no audio, 8 to 15 seconds, seamless loop, under 10 MB. Black sedan at dusk, a chauffeur opening a door, city lights, an airport arrival. Seamless loop. |
| hero                       | `images/hero-poster.jpg`                    | Home page: full-screen hero background                            | 1920x1080 MP4 (H.264), no audio, 8 to 15 seconds, seamless loop, under 10 MB. Black sedan at dusk, a chauffeur opening a door, city lights, an airport arrival. Seamless loop. |
| journey-book               | `videos/journey-book.mp4`                   | Home page: How It Works, step 1                                   | 1280x720 MP4 (H.264), no audio, 5 to 8 seconds, under 6 MB. Hands on a phone choosing a ride, soft light.                                                                      |
| journey-book               | `images/journey-book.jpg`                   | Home page: How It Works, step 1                                   | 1280x720 MP4 (H.264), no audio, 5 to 8 seconds, under 6 MB. Hands on a phone choosing a ride, soft light.                                                                      |
| journey-confirm            | `videos/journey-confirm.mp4`                | Home page: How It Works, step 2                                   | 1280x720 MP4 (H.264), no audio, 5 to 8 seconds, under 6 MB. A phone showing a confirmed ride, or a calm moment before the trip.                                                |
| journey-confirm            | `images/journey-confirm.jpg`                | Home page: How It Works, step 2                                   | 1280x720 MP4 (H.264), no audio, 5 to 8 seconds, under 6 MB. A phone showing a confirmed ride, or a calm moment before the trip.                                                |
| journey-chauffeur          | `videos/journey-chauffeur.mp4`              | Home page: How It Works, step 3                                   | 1280x720 MP4 (H.264), no audio, 5 to 8 seconds, under 6 MB. Chauffeur in a suit greeting a guest and opening the door.                                                         |
| journey-chauffeur          | `images/journey-chauffeur.jpg`              | Home page: How It Works, step 3                                   | 1280x720 MP4 (H.264), no audio, 5 to 8 seconds, under 6 MB. Chauffeur in a suit greeting a guest and opening the door.                                                         |
| experience-band            | `videos/experience-band.mp4`                | Home page: cinematic video band                                   | 1920x1080 MP4 (H.264), no audio, 10 to 15 seconds, loop, under 10 MB. City lights through a car window, slow and cinematic.                                                    |
| experience-band            | `images/experience-band.jpg`                | Home page: cinematic video band                                   | 1920x1080 MP4 (H.264), no audio, 10 to 15 seconds, loop, under 10 MB. City lights through a car window, slow and cinematic.                                                    |
| brand-film                 | `videos/brand-film.mp4`                     | Home page lightbox, About page, VideoObject schema                | 1920x1080 MP4 (H.264) WITH audio, 30 to 90 seconds, under 20 MB. The brand film. Keeps its audio. 30 to 90 seconds.                                                            |
| brand-film                 | `images/brand-film-poster.jpg`              | Home page lightbox, About page, VideoObject schema                | 1920x1080 MP4 (H.264) WITH audio, 30 to 90 seconds, under 20 MB. The brand film. Keeps its audio. 30 to 90 seconds.                                                            |
| cta-band                   | `videos/cta-band.mp4`                       | Final call to action background (every page)                      | 1920x1080 MP4 (H.264), no audio, 8 to 12 seconds, loop, under 8 MB. A calm closing shot: car leaving at dusk or a door closing.                                                |
| cta-band                   | `images/cta-band.jpg`                       | Final call to action background (every page)                      | 1920x1080 MP4 (H.264), no audio, 8 to 12 seconds, loop, under 8 MB. A calm closing shot: car leaving at dusk or a door closing.                                                |
| testimonial-poster         | `images/testimonial-poster.jpg`             | Home page and Reviews page: video testimonial poster              | 1600x900 JPG, under 250 KB. A still from the optional video testimonial, or a portrait of the client.                                                                          |
| testimonial-video          | `videos/testimonial.mp4`                    | Home page and Reviews page: optional video testimonial            | 1280x720 MP4 (H.264) WITH audio, 15 to 40 seconds, under 8 MB. Optional short client testimonial. Plays in a lightbox with sound.                                              |
| service-airport-transfers  | `videos/service-airport-transfers.mp4`      | Services: Airport Transfers (hover preview, page hero)            | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Traveler with luggage at the airport curb, car waiting.                                                         |
| service-airport-transfers  | `images/service-airport-transfers.jpg`      | Services: Airport Transfers (hover preview, page hero)            | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Traveler with luggage at the airport curb, car waiting.                                                         |
| service-corporate-travel   | `videos/service-corporate-travel.mp4`       | Services: Corporate Travel (hover preview, page hero)             | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Business passenger on a call or working in the back seat.                                                       |
| service-corporate-travel   | `images/service-corporate-travel.jpg`       | Services: Corporate Travel (hover preview, page hero)             | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Business passenger on a call or working in the back seat.                                                       |
| service-private-chauffeur  | `videos/service-private-chauffeur.mp4`      | Services: Private Chauffeur (hover preview, page hero)            | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Chauffeur opening the car door for a guest outside a building.                                                  |
| service-private-chauffeur  | `images/service-private-chauffeur.jpg`      | Services: Private Chauffeur (hover preview, page hero)            | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Chauffeur opening the car door for a guest outside a building.                                                  |
| service-events             | `videos/service-events.mp4`                 | Services: Events and Special Occasions (hover preview, page hero) | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Formal arrival: wedding, gala or a night out.                                                                   |
| service-events             | `images/service-events.jpg`                 | Services: Events and Special Occasions (hover preview, page hero) | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Formal arrival: wedding, gala or a night out.                                                                   |
| fleet-premium-sedan        | `videos/fleet-premium-sedan.mp4`            | Fleet: Premium Sedan (hover preview, page hero)                   | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Sedan driving or turning at dusk. Mercedes E-Class.                                                             |
| fleet-premium-sedan        | `images/fleet-premium-sedan-cover.jpg`      | Fleet: Premium Sedan (hover preview, page hero)                   | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Sedan driving or turning at dusk. Mercedes E-Class.                                                             |
| fleet-luxury-suv           | `videos/fleet-luxury-suv.mp4`               | Fleet: Luxury SUV (hover preview, page hero)                      | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. SUV driving or arriving at dusk.                                                                                |
| fleet-luxury-suv           | `images/fleet-luxury-suv-cover.jpg`         | Fleet: Luxury SUV (hover preview, page hero)                      | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. SUV driving or arriving at dusk.                                                                                |
| fleet-executive-sprinter   | `videos/fleet-executive-sprinter.mp4`       | Fleet: Executive Sprinter (hover preview, page hero)              | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Mercedes Sprinter arriving at an event at dusk.                                                                 |
| fleet-executive-sprinter   | `images/fleet-executive-sprinter-cover.jpg` | Fleet: Executive Sprinter (hover preview, page hero)              | 1920x1080 MP4 (H.264), no audio, 5 to 10 seconds, under 10 MB. Mercedes Sprinter arriving at an event at dusk.                                                                 |
| fleet-premium-sedan-1      | `images/fleet-premium-sedan-1.jpg`          | Fleet: Premium Sedan gallery                                      | 2400 px wide, JPG or WebP, under 400 KB. Side view.                                                                                                                            |
| fleet-premium-sedan-2      | `images/fleet-premium-sedan-2.jpg`          | Fleet: Premium Sedan gallery                                      | 2400 px wide, JPG or WebP, under 400 KB. Interior, rear seats.                                                                                                                 |
| fleet-premium-sedan-3      | `images/fleet-premium-sedan-3.jpg`          | Fleet: Premium Sedan gallery                                      | 2400 px wide, JPG or WebP, under 400 KB. Detail shot: wheel or grille.                                                                                                         |
| fleet-premium-sedan-4      | `images/fleet-premium-sedan-4.jpg`          | Fleet: Premium Sedan gallery                                      | 2400 px wide, JPG or WebP, under 400 KB. Luggage loading or trunk space.                                                                                                       |
| fleet-luxury-suv-1         | `images/fleet-luxury-suv-1.jpg`             | Fleet: Luxury SUV gallery                                         | 2400 px wide, JPG or WebP, under 400 KB. Side view.                                                                                                                            |
| fleet-luxury-suv-2         | `images/fleet-luxury-suv-2.jpg`             | Fleet: Luxury SUV gallery                                         | 2400 px wide, JPG or WebP, under 400 KB. Interior, seating rows.                                                                                                               |
| fleet-luxury-suv-3         | `images/fleet-luxury-suv-3.jpg`             | Fleet: Luxury SUV gallery                                         | 2400 px wide, JPG or WebP, under 400 KB. Detail shot: wheel or grille.                                                                                                         |
| fleet-luxury-suv-4         | `images/fleet-luxury-suv-4.jpg`             | Fleet: Luxury SUV gallery                                         | 2400 px wide, JPG or WebP, under 400 KB. Luggage space or family loading.                                                                                                      |
| fleet-executive-sprinter-1 | `images/fleet-executive-sprinter-1.jpg`     | Fleet: Executive Sprinter gallery                                 | 2400 px wide, JPG or WebP, under 400 KB. Side view.                                                                                                                            |
| fleet-executive-sprinter-2 | `images/fleet-executive-sprinter-2.jpg`     | Fleet: Executive Sprinter gallery                                 | 2400 px wide, JPG or WebP, under 400 KB. Interior, group seating.                                                                                                              |
| fleet-executive-sprinter-3 | `images/fleet-executive-sprinter-3.jpg`     | Fleet: Executive Sprinter gallery                                 | 2400 px wide, JPG or WebP, under 400 KB. Detail shot: wheel, grille or seats.                                                                                                  |
| fleet-executive-sprinter-4 | `images/fleet-executive-sprinter-4.jpg`     | Fleet: Executive Sprinter gallery                                 | 2400 px wide, JPG or WebP, under 400 KB. A group arriving or boarding.                                                                                                         |
| airport-ambient            | `videos/airport-ambient.mp4`                | Airports grid hover preview, airport pages hero                   | 1920x1080 MP4 (H.264), no audio, 6 to 10 seconds, under 8 MB. Optional default airport clip: terminal at dusk, lights, traffic. Used on any airport card without its own clip. |
| airport-ambient            | `images/airport-ambient.jpg`                | Airports grid hover preview, airport pages hero                   | 1920x1080 MP4 (H.264), no audio, 6 to 10 seconds, under 8 MB. Optional default airport clip: terminal at dusk, lights, traffic. Used on any airport card without its own clip. |
| airport-lax                | `images/airport-lax.jpg`                    | Airports grid, LAX page                                           | 2400 px wide, JPG or WebP, under 400 KB. The LAX sign or terminal at dusk or evening.                                                                                          |
| airport-vny                | `images/airport-vny.jpg`                    | Airports grid, VNY page                                           | 2400 px wide, JPG or WebP, under 400 KB. The Van Nuys private-aviation terminal.                                                                                               |
| airport-sna                | `images/airport-sna.jpg`                    | Airports grid, SNA page                                           | 2400 px wide, JPG or WebP, under 400 KB. The John Wayne terminal at dusk.                                                                                                      |
| airport-lgb                | `images/airport-lgb.jpg`                    | Airports grid, LGB page                                           | 2400 px wide, JPG or WebP, under 400 KB. The Long Beach terminal or sign, evening light.                                                                                       |
| airport-bur                | `images/airport-bur.jpg`                    | Airports grid, BUR page                                           | 2400 px wide, JPG or WebP, under 400 KB. The Hollywood Burbank terminal or sign, evening light.                                                                                |
| airport-san                | `images/airport-san.jpg`                    | Airports grid, SAN page                                           | 2400 px wide, JPG or WebP, under 400 KB. The San Diego terminal or skyline approach, dusk.                                                                                     |
| airport-psp                | `images/airport-psp.jpg`                    | Airports grid, PSP page                                           | 2400 px wide, JPG or WebP, under 400 KB. The Palm Springs terminal with mountains, golden hour or dusk.                                                                        |
| about-1                    | `images/about-1.jpg`                        | About page                                                        | 2400 px wide, JPG or WebP, under 400 KB. Chauffeur in a suit beside the vehicle.                                                                                               |
| about-2                    | `images/about-2.jpg`                        | About page                                                        | 2400 px wide, JPG or WebP, under 400 KB. Luggage loading.                                                                                                                      |
| about-3                    | `images/about-3.jpg`                        | About page                                                        | 2400 px wide, JPG or WebP, under 400 KB. City lights through a car window.                                                                                                     |
| reel-1                     | `videos/reel-1.mp4`                         | Gallery preview and Gallery page (Videos)                         | 1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB. Short vertical or square reel, 5 to 10 seconds.                                                     |
| reel-1                     | `images/reel-1.jpg`                         | Gallery preview and Gallery page (Videos)                         | 1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB. Short vertical or square reel, 5 to 10 seconds.                                                     |
| reel-2                     | `videos/reel-2.mp4`                         | Gallery page (Videos)                                             | 1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB. Short vertical or square reel, 5 to 10 seconds.                                                     |
| reel-2                     | `images/reel-2.jpg`                         | Gallery page (Videos)                                             | 1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB. Short vertical or square reel, 5 to 10 seconds.                                                     |
| reel-3                     | `videos/reel-3.mp4`                         | Gallery preview and Gallery page (Videos)                         | 1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB. Short vertical or square reel, 5 to 10 seconds.                                                     |
| reel-3                     | `images/reel-3.jpg`                         | Gallery preview and Gallery page (Videos)                         | 1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB. Short vertical or square reel, 5 to 10 seconds.                                                     |
| reel-4                     | `videos/reel-4.mp4`                         | Gallery page (Videos)                                             | 1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB. Short vertical or square reel, 5 to 10 seconds.                                                     |
| reel-4                     | `images/reel-4.jpg`                         | Gallery page (Videos)                                             | 1080x1350 or 1080x1920 MP4 (H.264), no audio, 5 to 10 seconds, under 5 MB. Short vertical or square reel, 5 to 10 seconds.                                                     |
| gallery-01                 | `images/gallery-01.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. Fleet hero shot at dusk.                                                                                                              |
| gallery-02                 | `images/gallery-02.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. A door opening.                                                                                                                       |
| gallery-03                 | `images/gallery-03.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. Luggage loading.                                                                                                                      |
| gallery-04                 | `images/gallery-04.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. Airport arrival.                                                                                                                      |
| gallery-05                 | `images/gallery-05.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. City lights through a car window.                                                                                                     |
| gallery-06                 | `images/gallery-06.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. SUV at a hotel entrance.                                                                                                              |
| gallery-07                 | `images/gallery-07.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. Sprinter at an event.                                                                                                                 |
| gallery-08                 | `images/gallery-08.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. Gala or wedding arrival.                                                                                                              |
| gallery-09                 | `images/gallery-09.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. Interior detail.                                                                                                                      |
| gallery-10                 | `images/gallery-10.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. Terminal curb at dusk.                                                                                                                |
| gallery-11                 | `images/gallery-11.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. Chauffeur portrait.                                                                                                                   |
| gallery-12                 | `images/gallery-12.jpg`                     | Gallery                                                           | 2400 px wide, JPG or WebP, under 400 KB. Detail shot.                                                                                                                          |
| og-default                 | `images/og-default.jpg`                     | Open Graph and Twitter default image                              | 1200x630 JPG, under 200 KB. A strong wide image for link previews.                                                                                                             |
| logo                       | `images/logo.svg`                           | Navbar, footer, preloader                                         | SVG preferred, transparent background. Gold logo for dark backgrounds. A text wordmark ships by default. Replace with the client's logo.                                       |
| logo-light                 | `images/logo-light.svg`                     | Alternate logo for light surfaces and print                       | SVG preferred, transparent background. Ivory version of the logo. A text wordmark ships by default.                                                                            |

## How to edit content

All content lives in typed files in `src/data`. Components only read from them.

| To change                                                                                              | Edit                                                                             |
| ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| Phone, email, booking link, social links, service area, hero text, closing call to action, blog on/off | `src/data/site.ts` (the blog switch is `features.blog`)                          |
| Phone number shown on the site and the `tel:` link                                                     | `site.phone` in `src/data/site.ts` (keep `display`, `href` and `e164` matching)  |
| Email and the `mailto:` link                                                                           | `site.email` in `src/data/site.ts`                                               |
| Booking link                                                                                           | `NEXT_PUBLIC_BOOKING_URL` in `.env.local` (or the default in `src/data/site.ts`) |
| Menu and footer links                                                                                  | `src/data/nav.ts` (service, fleet and airport links are built automatically)     |
| Photos and videos                                                                                      | `src/data/media.ts`                                                              |
| Services (text, best vehicles, relevant airports, FAQs)                                                | `src/data/services.ts`                                                           |
| Vehicles (name, passengers, luggage, features)                                                         | `src/data/fleet.ts`                                                              |
| Airports (name, intro, destinations, neighbours, SEO text)                                             | `src/data/airports.ts`                                                           |
| How It Works steps                                                                                     | `src/data/steps.ts`                                                              |
| Reviews                                                                                                | `src/data/testimonials.ts`                                                       |
| FAQ                                                                                                    | `src/data/faqs.ts`                                                               |
| Trust strip and "Why choose us"                                                                        | `src/data/highlights.ts`                                                         |
| Gallery                                                                                                | `src/data/gallery.ts`                                                            |
| Blog posts                                                                                             | `src/data/posts.ts`                                                              |
| Privacy and Terms text                                                                                 | `src/app/privacy/page.tsx` and `src/app/terms/page.tsx`                          |
| About page text                                                                                        | `src/app/about/page.tsx`                                                         |
| Colors                                                                                                 | `src/app/globals.css`, in the `@theme` block (the only place)                    |

### Add an airport

1. Add a photo slot `airport-xyz` in `src/data/media.ts` (copy an existing airport slot).
2. Add an object to `airports` in `src/data/airports.ts`. Add its slug to the type at the top and to the `neighbours` of nearby airports.
3. Done. The menu, footer, grid, sitemap and page are created automatically.

### Add a vehicle

1. Add a cover photo slot, 4 gallery slots and a video slot in `src/data/media.ts`.
2. Add the slug to `VehicleSlug` and an object to `fleet` in `src/data/fleet.ts`.
3. Add the slug to `vehicles` in any service that suits it.

### Add gallery items

Add a photo or video slot in `src/data/media.ts`, then add a line to `galleryItems` in `src/data/gallery.ts` with a category (`fleet`, `airports`, `events` or `videos`).

### Change colors

Edit the `@theme` block at the top of `src/app/globals.css`. The same colors also exist as plain CSS variables just below it (`:root`). The gold has a full 50 to 900 scale (`--color-gold-50` to `--color-gold-900`).

## Content to confirm with the client

Everything below was written by the developer, not taken from the client's current website. It is marked `// OWNER_TO_CONFIRM` in the code. Nothing here states a year, a ride count, an award, a license, insurance, a price, a plate number or a statistic.

- **Reviewer titles** (`src/data/testimonials.ts`): blank on the current site. Names and quotes are the client's own.
- **Events and Special Occasions** service page and its occasion list: weddings, proms, nights out, concerts, sports games, wine country trips (`src/data/services.ts`).
- **Service page text** for all four services: intro, who it is for, what is included, best vehicles, airports and SEO text (`src/data/services.ts`).
- **Vehicle text**: introductions, "best for" lines and features (`src/data/fleet.ts`). The Luxury SUV has no model name because the client did not give one.
- **Airport text**: introductions, "How pickups work" steps (kept generic, with no terminal rules), popular destinations and SEO text (`src/data/airports.ts`).
- **"Why choose us" extras**: flight monitoring, meet-and-greet, bottled water and child seats on request (`src/data/highlights.ts`).
- **FAQ answers** marked suggested: booking, pricing ("request a quote"), flight details, delays, changes and cancellations, payment, child seats, events (`src/data/faqs.ts`). Waiting-time, cancellation and payment terms must be filled in by the client.
- **Blog**: all four posts, titles and dates (`src/data/posts.ts`). Switch the blog off with `features.blog` in `src/data/site.ts` if not wanted.
- **About page**: mission, promise, "what to expect" and the two clearly marked placeholder blocks for the owner's story and the team (`src/app/about/page.tsx`).
- **Privacy and Terms**: generic templates. The client must review them with a qualified professional (`src/app/privacy/page.tsx`, `src/app/terms/page.tsx`).
- **Brand film upload date** for search engines (`src/lib/seo.ts`).
- **Homepage lines** "Calm. Elegant. On time." and the short band text (`src/components/home/CinematicBand.tsx`).
- **Photos**: the client's current site has airport and service photos. They may be reused only if the client confirms they own them.
- **Brand name**: the current site says both "Kirkland JP Limo Services" and "Kirkland JP Limo Services". This site uses "Kirkland JP Limo Services" everywhere.
- **Booking link**: the URL contains `kirkkland` with three k's, exactly as the client gave it. It is the real link, so keep it, but confirm it works.

### Problems on the old site that are fixed here

- The footer phone and email links now match what is shown: `tel:+18182121071` and `mailto:kirklandjpservices@gmail.com`.
- Typos fixed: "Passengers", "Van Nuys Airport (VNY)" (once, with its bracket), "Hollywood Burbank Airport", and no stray comma after John Wayne (SNA).
- One menu, not four. Reviewer titles no longer say "Designation".
- The full page structure replaces the old two-page site.

## Project structure

```
src/
  app/            Pages (routes), layout, sitemap, robots, 404, error, loading, opengraph-image, dev/media
  components/
    cards/        Service, vehicle and airport cards, airport photo grid
    forms/        Contact and quote forms
    gallery/      Masonry grid, filter tabs, photo gallery
    home/         Home page sections
    layout/       Navbar, mobile menu, footer, breadcrumbs, preloader, sticky mobile bar
    media/        MediaSlot, BackgroundVideo, VideoModal, Lightbox, HoverVideo
    sections/     Page hero, call to action, related row, FAQ
    ui/           Buttons, reveals, headings, icons
  data/           All content (see above)
  fonts/          Cormorant Garamond and Inter (SIL Open Font License), bundled so builds work offline
  lib/            Helpers: GSAP, Lenis, SEO, forms, video manager
public/
  images/         Photos and logo.svg, logo-light.svg (replace with the client's logo)
  videos/         Videos
  captions/       brand-film.en.vtt
```

Animation rules followed: reduced motion is respected, GSAP uses contexts and `ctx.revert()`, plugins are registered once, ScrollTrigger refreshes after route changes, fonts and page load, no element is animated by both GSAP and Framer Motion, and only transform and opacity are animated.

## Troubleshooting

- **Port 3000 in use:** run `npm run dev -- -p 3001` and open http://localhost:3001.
- **Clear the cache:** stop the server, then `Remove-Item -Recurse -Force .next` and run `npm run dev` again.
- **Case-sensitive file names:** Vercel is case-sensitive, Windows is not. A file called `Hero.mp4` will not match `hero.mp4`. Use lowercase for every media file.
- **Video does not play on iPhone:** it needs muted, `playsInline` and an H.264 MP4. The site sets the first two. Re-export with the ffmpeg command above.
- **Video does not autoplay:** autoplay is off by design for reduced motion, Save-Data and 2g/3g connections. Low Power Mode on iPhone can also block it. The poster photo shows instead.
- **Video shows the placeholder:** the file is missing or the name is wrong. Open `/dev/media` to see which file is missing.
- **Images not updating:** hard refresh with Ctrl+F5. If it persists, clear `.next` (above).
- **Formspree not receiving:** check `NEXT_PUBLIC_FORMSPREE_ID` is set, restart `npm run dev` after changing `.env.local`, and on Vercel redeploy after adding the variable. Confirm your Formspree email address.
- **Vercel build errors:** run `npm run lint` and `npm run build` locally first. Fix any error, then push again. Check file name casing.
- **Large video slow to load:** compress it more (higher `-crf`), shorten it, or host it on a video service and paste the URL into `src/data/media.ts`.

## Client handover checklist

- [ ] Confirm every item in "Content to confirm with the client"
- [ ] Replace `public/images/logo.svg` and `logo-light.svg` with the client's logo
- [ ] Add the client's videos and photos and check `/dev/media` is all green
- [ ] Test the Book Now link (it opens in a new tab)
- [ ] Test both forms (Contact and Request a quote) and check the Formspree emails arrive
- [ ] Check the phone link (`tel:+18182121071`) on a phone and the email link (`mailto:kirklandjpservices@gmail.com`)
- [ ] Add real brand film captions to `public/captions/brand-film.en.vtt`
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the live address and redeploy
- [ ] Submit `https://YOUR-DOMAIN/sitemap.xml` to Google Search Console
