# arjundosajh.github.io

Personal research website of Arjun Dosajh, served with GitHub Pages at
<https://arjundosajh.github.io>.

It's a plain static site with no build step. Edit the HTML and push.

```
index.html               all page content (about, research interests, publications, timeline)
assets/css/style.css     styles; colours for both themes are CSS variables at the top
assets/js/main.js        light/dark theme toggle
assets/img/              avatar placeholder and favicon
assets/Arjun_Dosajh_CV.pdf
.nojekyll                tells GitHub Pages to serve files as-is
```

## Common edits

- **Profile photo:** add `assets/img/profile.jpg` and change the avatar `src` in `index.html`.
- **Timeline:** copy an `<li>` in the `#timeline` list (newest first). Add `class="current"` for
  ongoing positions to get a filled dot.
- **Publications:** copy an `<article class="card pub">` block. The thumbnail is an inline SVG,
  which you can replace with `<img src="assets/img/...">`.
- **Google Scholar / LinkedIn:** uncomment the icons in the sidebar and fill in the URLs.
- **CV:** replace `assets/Arjun_Dosajh_CV.pdf`.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.
