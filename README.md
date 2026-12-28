# company-ponten

Web profile of the company Ponten, in Indonesian (`index.html`) and English (`en/index.html`).

Static pages with one stylesheet, `styles.css`, a small script for the product menu, `menu.js`, and `assets/`. There is no build step and the pages load nothing from other sites. A change to the text has to be made in both languages.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## Editing

- Robotics carries a "not yet available" label (`.soon`). Remove it in both languages when the service opens.
- The contact email appears twice per page, in the text and in the `mailto:` link.
- This repository is public, so only add details that may be published.

## Licences

The Archivo typeface is under the SIL Open Font License, see `assets/fonts/OFL.txt`.
