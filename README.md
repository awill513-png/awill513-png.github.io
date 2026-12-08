# Ashlyn Willis — Portfolio Website

A hand-built static website (HTML + CSS + a little JavaScript). No WordPress, no paid
plugins, no build tools. You can edit every file in any text editor
(VS Code is free and recommended: https://code.visualstudio.com).

## What's in this folder

```
ashlyn-willis-portfolio/
├── index.html      ← Home
├── about.html      ← About
├── resume.html     ← Resume
├── work.html       ← Creative Work
├── contact.html    ← Contact
├── css/style.css   ← ALL colors, fonts, and layout
├── js/main.js      ← mobile menu, image viewer, click-to-play reels
├── files/Ashlyn-Willis-Resume.pdf
├── images/
│   ├── home/  about/  crave/  kash/  salt/  contact/  reels/
│   └── favicon.svg
└── .nojekyll       ← tells GitHub Pages to serve files as-is (leave it)
```

Every image has two versions: `name-sm.jpg` (shown on the page, loads fast) and
`name.jpg` (opens full size when someone clicks it).

---

## Preview on your computer

Videos (YouTube) won't play if you just double-click an .html file, so preview with a
tiny local server. Open **Terminal** and run:

```
cd ~/ashlyn-willis-portfolio
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. Press `Ctrl + C` in Terminal to stop.

---

## Publish with GitHub Pages (free)

1. Create a free account at https://github.com (if you don't have one).
2. Click **New repository**. Name it exactly **`YOUR-USERNAME.github.io`**
   (replace with your GitHub username). This gives you the cleanest web address.
   Set it to **Public**, then click **Create repository**.
3. On the new repo page, click **uploading an existing file**.
4. Open the `ashlyn-willis-portfolio` folder in Finder, select **everything inside it**
   (press `Cmd + Shift + .` first so the hidden `.nojekyll` file shows up), and drag it
   all into the browser window. Wait for the upload to finish, then click **Commit changes**.
   - GitHub's web uploader accepts up to 100 files at a time. This site has fewer, so one drag works.
5. Go to **Settings → Pages**. Under "Build and deployment" choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
6. After 1–2 minutes your site is live at `https://YOUR-USERNAME.github.io`.

Your WordPress site is untouched. You can keep both running while you decide, then
update the link on your resume/LinkedIn whenever you're ready.

*(Optional)* GitHub Desktop (https://desktop.github.com) makes future uploads
drag-and-drop-free: edit files on your Mac, then click "Commit" and "Push".

---

## Updating the site yourself

**Change text:** open the page's `.html` file, find the sentence, edit it, save, and upload
the file to GitHub again (repo → **Add file → Upload files**, drag the changed file in,
and commit). It replaces the old version.

**Change colors or fonts:** open `css/style.css`. The top block (`:root`) holds every
color and both font names. Change a hex code once and it updates everywhere.

**Header & footer:** these are copied into each of the 5 pages. If you change a nav
link or footer link, change it in all 5 files.

**Add a photo to a gallery:**
1. Save two copies of the image: a full one (about 1800px on the long side) as
   `images/kash/product-07.jpg` and a small one (about 900px) as
   `images/kash/product-07-sm.jpg`. (Preview on Mac: Tools → Adjust Size.)
2. In `work.html`, copy an existing line in that gallery, for example:
   ```html
   <a class="gallery__item" href="images/kash/product-06.jpg" data-lightbox="kash-product"><img src="images/kash/product-06-sm.jpg" alt="..." width="675" height="900" loading="lazy" decoding="async"></a>
   ```
   Paste it below, and change the file names and the `alt` description (what the image shows).

**Add a reel:** upload the video to YouTube (as a Short or regular video), copy its ID
(the letters after `/shorts/` or `v=`), then copy an existing `<div class="reel" ...>` block
in `work.html` and change the ID in `data-video="..."`. For the cover image, save a vertical
still as `images/reels/THE-ID.jpg`, or use YouTube's:
`https://i.ytimg.com/vi/THE-ID/oardefault.jpg` (download it into `images/reels/`).

**Add another Instagram Story phone:** save the 1080×1920 story as
`images/salt/story-02.jpg` and `story-02-sm.jpg`, then copy the whole
`<a class="phone" ...> ... </a>` block in `work.html`, change `story-01` to `story-02` and
the caption. Phones line up side by side automatically.

**Replace the resume:** save the new PDF as `files/Ashlyn-Willis-Resume.pdf` (same name)
and upload it. Every download button keeps working. Also update the text in `resume.html`.

## How the videos work
Reels show a still cover image with a small "Play" label. YouTube loads only when someone
clicks, so the page stays fast. Nothing autoplays on page load and nothing loops.
The videos themselves still live on your YouTube channel, so keep them public or unlisted there.

## Things that come from outside services
- **Fonts**: Google Fonts (free, permanent).
- **Videos**: your YouTube uploads.
Everything else (all images, the resume, the telephone) is stored in this folder.
