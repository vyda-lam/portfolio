# Vyda Lam portfolio

Plain HTML, CSS and JavaScript. No build step, no installs. Double-click `index.html` to preview.

## Where to edit
- `js/content.js`: almost everything. Name, email, LinkedIn, projects, artifact parts, timeline, skills, interests, number strip.
- `about.html`: the four "About" paragraphs (plain text, marked with a comment).
- `css/styles.css`: colors and fonts are in `:root` at the top.
- `assets/img/vyda.jpg`: add your photo (until then the initials show).

## Adding an artifact to a project part
1. Put the file in `assets/projects/<project-id>/` (create the folder), e.g. `assets/projects/nfl/media.pdf`.
2. In `js/content.js`, find the part and set `src: "assets/projects/nfl/media.pdf"`.
   - Images (png, jpg, webp, svg), PDFs and mp4/webm are detected automatically.
   - A list of images becomes a mini slideshow: `src: ["a.png", "b.png"]`.
   - Google Slides, Canva, Figma, Tableau Public: use the embed link and add `kind: "embed"`.
3. When all slots are filled, set `showHints: false` so visitors never see the "drop it here" notes.

## Adding a project
Copy any project block inside a `groups[].projects` list, change the `id`, text and `parts`. It appears on the Projects page, the index, and (if listed in `featured`) on Home.

## Publish free on GitHub Pages
1. Create a GitHub repo, upload everything in this folder (keep `index.html` at the top level).
2. Repo Settings > Pages > Deploy from a branch > `main` / root.
3. Your site is live at `https://<username>.github.io/<repo>/`.
Edit `js/content.js` on GitHub (pencil icon) and the site updates in a minute.

## Framer
Framer cannot import a multi-file HTML site directly. Options: host on GitHub Pages and embed or link it from Framer, or rebuild the layout in Framer using this site's colors, fonts (Fraunces, Figtree) and structure.

## Notes
- Phone number and resume link are blank on purpose (`phone`, `resumeUrl`) so they are not public. Fill them in if you want them shown.
- The contact form opens the visitor's email app (no server needed).
- Intro loader shows once per visit. Add `?intro` to the URL to replay it.
- Fonts are bundled (SIL Open Font License), so the site works offline.
