# Daood Mughal — Portfolio website (Version 2)

This is a **static website** made with HTML, CSS and JavaScript. No login, database, Node server, or npm installation is needed. Open `index.html` in a browser or use the VS Code Live Server extension.

## What changed in version 2?

- Changed the colour palette to **dark navy + blue**.
- Removed the decorative graphic on the **right side of the homepage**.
- Added a **full case-study page for each project**.
- Added a placeholder picture to each case study so you can put in your **own photos**.

## Folder structure

```text
daood-portfolio-v2/
├── index.html                        ← Homepage / list of projects
├── styles.css                        ← Colours and styling (theme at the top)
├── script.js                         ← Contact links and mobile navigation
├── favicon.svg
├── README.md
├── images/
│   └── placeholder.svg              ← Temporary picture; replace per project
└── projects/
    ├── donation-kiosk.html           ← Detailed donation kiosk write-up
    ├── dm-tech.html                  ← Detailed DM Tech write-up
    ├── plastic-pelletizer.html        ← Detailed engineering prototype write-up
    └── nfconnect.html                ← Detailed NFConnect write-up
```

## Step 1: Open in VS Code (Windows)

1. Right-click the downloaded ZIP → **Extract All**.
2. Open **VS Code** → **File → Open Folder** → select the extracted `daood-portfolio-v2` folder.
3. In the VS Code Explorer on the left, click `index.html` to see the code.
4. To **view the site**: right-click `index.html` → **Open with Live Server** (if you have the Live Server extension), or right-click → **Reveal in File Explorer** and open the file with Chrome / Edge.
5. Click **Read the full case study** under any project to open its new detail page.

If you already have a GitHub repository or existing site: **save a copy of the old folder before replacing it**, and copy the *entire* new folder structure (including `projects/` and `images/`) into the repository. Don't upload just `index.html` or the project links will not work.

## Step 2: Add your own photo to a project

Let's use the donation kiosk as an example.

1. Put your photo in the site's `images` folder. Rename it to `kiosk-photo.jpg`. (Use `.png` instead if it's a PNG.)
2. In VS Code, expand **projects** on the left and open `donation-kiosk.html`.
3. Press **Ctrl+F** and search for: `../images/placeholder.svg`
4. Replace only that path with: `../images/kiosk-photo.jpg`
5. On the same line, edit the `alt="..."` description so it accurately describes your image.
6. Save with **Ctrl+S**, open the case study in your browser, and refresh.

**Why `../images/`?** The HTML file is inside the `projects` folder. The two dots (`..`) mean "go back up one folder", then open `images`.


### Optional: Put your photo on the homepage project card too

The homepage cards currently show CSS drawings. If you want an actual photo on a card:

1. In `index.html`, press **Ctrl+F** and search for `<div class="project-art kiosk-art" aria-hidden="true">`.
2. Right **under** that line, paste:

```html
<img class="project-cover" src="images/kiosk-photo.jpg" alt="Photo of the donation kiosk installation">
```

3. **On the line above**, remove `aria-hidden="true"` so the real image's description is available to screen readers. The opening line should then say `<div class="project-art kiosk-art">`.
4. Save and refresh. The photo will cover the illustrated drawing, with the project number remaining visible on top of it.

For the DM Tech card, find `project-art laptop-art` instead; for the pelletizer, `project-art pellet-art`; for NFConnect, `project-art nfc-art`. You can use a different image file for each.

### Add a second or third image

There is a ready-made *optional photo gallery* directly below the first picture in each project HTML file. It is currently inside an HTML comment (`<!-- ... -->`), so it won't be displayed.

1. Upload two pictures into `images/` named `donation-kiosk-2.jpg` and `donation-kiosk-3.jpg` (or use the names in the relevant file).
2. In `projects/donation-kiosk.html`, find `OPTIONAL PHOTO GALLERY`.
3. Delete the comment marker `<!--` before that section and `-->` after that section (but keep the HTML between them).
4. Edit the captions and image descriptions, and save.

The gallery will display your two photos side by side on desktop and stack them on mobile.

> **Privacy reminder:** Before sharing kiosk photos/screenshots, hide payment credentials, account IDs, personal donation records, device codes, private links, and any other sensitive information.

## Step 3: Write more under each project

Open `projects/donation-kiosk.html` (or another project page). Search for `PROJECT STORY`.

Every page has editable sections:

- Overview
- The problem
- What I worked on
- My process
- Challenges and decisions
- Outcome and lessons

To add a new paragraph, copy a nearby paragraph and change the text:

```html
<p>I started with a sketch before building a prototype.</p>
<p>My next step was to test the mechanism under load.</p>
```

To add a heading:

```html
<h3>Testing and revisions</h3>
<p>Here is what happened during testing and what I changed.</p>
```

Try to tell the story with **photos, challenges, trade-offs, and actual results**. Review all draft content and correct details that do not reflect your experience before publishing.

## Step 4: Change the colours further

Open `styles.css`. At the very top, find `:root`:

```css
:root {
  --bg: #060d1c;          /* Main navy background */
  --bg-raised: #0c1930;   /* Card background */
  --line: #293d5b;        /* Borders */
  --ink: #eef4ff;         /* Main text */
  --muted: #a0b4d1;       /* Secondary text */
  --accent: #8fbdff;      /* Highlight blue */
}
```

Edit these **existing values** at the top of your file. The remaining CSS uses those colour variables throughout the site. (The full `:root` includes some additional variables, so do not replace that whole block with this shorter example.)

## Step 5: Add LinkedIn, GitHub, email, resume

Open `script.js`. Change the empty quotes in `const PROFILE` to real links. Empty entries stay hidden.

```js
const PROFILE = {
  email: "",
  linkedin: "",
  github: "",
  resume: ""
};
```

If you set `resume: "resume.pdf"`, place that PDF in the same folder as `index.html`.

## Publishing later

This is a static website, so GitHub Pages is enough. If your previous deployment uses GitHub + Railway, you can still use that workflow, but it isn't required. Keep `index.html`, `styles.css`, `script.js` at the repository root, and upload the complete `projects/` and `images/` folders. All project links use relative paths so GitHub Pages subdirectory hosting works.

## Troubleshooting

- **A project page shows 404:** You may have copied only `index.html`. Ensure `projects/donation-kiosk.html` and the other pages are present.
- **Photo not showing:** Check filename spelling, extension (`.jpg` vs `.png`), and that the image is inside the `images` folder.
- **Styles missing from a project page:** It uses `../styles.css`, which means the detail page must stay inside `projects/`.
- **Browser not updating:** Press **Ctrl+S** to save, then **Ctrl+Shift+R** to reload in the browser.
- **Contact links missing:** Empty values in `script.js` intentionally hide the buttons.
