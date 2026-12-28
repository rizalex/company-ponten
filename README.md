# company-ponten

Web profile of the company Ponten, in Indonesian (`index.html`) and English (`en/index.html`).

**Website:** https://company.ponten.id

Static pages with one stylesheet, `styles.css`, a small script for the product menu, `menu.js`, and `assets/`. There is no build step and the pages load nothing from other sites. A change to the text has to be made in both languages.

## About Ponten

Ponten is a startup from Medan, North Sumatra, that helps consumers and small businesses in Indonesia secure and run their digital systems.

- **Services:** cybersecurity and IT. Robotics is planned and not yet available.
- **Product:** [ponten.id](https://ponten.id), a free tool for recognising scams. It is separate from this website.
- **Contact:** [halo@ponten.id](mailto:halo@ponten.id)

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## Editing

- Commits and pull requests go to the `dev` branch, not to `main`.
- Robotics carries a "not yet available" label (`.soon`). Remove it in both languages when the service opens.
- The contact email appears twice per page, in the text and in the `mailto:` link.
- This repository is public, so only add details that may be published.

## Licences

The Archivo typeface is under the SIL Open Font License, see `assets/fonts/OFL.txt`.

The repository is under the MIT License, see `LICENSE`.
