# Avenqro Imports & Exports – Website

React + Vite website for Avenqro (Instagram: @Avenqro_Exim).

## Run locally
```
npm install
npm run dev
```

## Build for production (Hostinger or any static host)
```
npm run build
```
Upload the contents of the `dist/` folder to `public_html`.

## What to edit
All business content (contact details, products, team, markets) lives in `src/data.js`.
Replace the `[YOUR ...]` placeholders and set `CONTACT.email`, then add real photos
in `public/images/` and point the `image` fields in `src/data.js` to them (e.g. `/images/onions.jpg`).
