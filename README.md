# company-ponten

Web profile of the company Ponten.

A single static page: `index.html`, `styles.css` and `assets/`. There is no build step, no JavaScript and no request to any other site.

## Run it locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## Before it goes live

Every unconfirmed fact on the page sits in a `<mark>` element, which shows as yellow highlighted text. Replace the text and remove the `<mark>` tags:

- Services listed under cybersecurity, IT and robotics
- Why Ponten was started
- Target customers
- Founder name and background
- City and country
- Email address (also in the `mailto:` link), phone number and office address

When none are left, delete the draft notice at the top of the page, the sentence under "What we do" that calls the lists examples, and the `noindex` line in the `<head>`.

This repository is public, so only add details that may be published.

## Licences

The Archivo typeface is under the SIL Open Font License, see `assets/fonts/OFL.txt`.
