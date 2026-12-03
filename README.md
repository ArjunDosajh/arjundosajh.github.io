# arjundosajh.github.io

Personal research website of Arjun Dosajh, served with GitHub Pages at
<https://arjundosajh.github.io>.

It's a plain static site with no build step. Edit the HTML and push.

```
index.html               all page content (about, research interests, publications, timeline)
assets/css/style.css     styles; colours for both themes are CSS variables at the top
assets/js/main.js        light/dark theme toggle
assets/img/              profile photo, publication thumbnails and favicon
assets/Arjun_Dosajh_CV.pdf
.nojekyll                tells GitHub Pages to serve files as-is
```

## Common edits

- **Profile photo:** replace `assets/img/interlaken.jpg` (square, ~480px) or change the avatar `src`.
- **Timeline:** copy an `<li>` in the `#timeline` list (shown in the order written). Add `class="current"` for
  ongoing positions to get a filled dot.
- **Publications:** copy an `<article class="pub">` block and point the thumbnail `<img>` at a
  figure in `assets/img/` (~640px wide). Diagrams are letterboxed on white; add `cover` to the
  `pub-thumb` class for photos and heatmaps that should fill the frame.
- **CV:** replace `assets/Arjun_Dosajh_CV.pdf`.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
