# Clairezworld website

A responsive static fashion showcase website with locally stored image assets.

## Open locally
1. Extract the `Clairezworld-Website-Project.zip` file.
2. Open the `clairezworld` folder in VS Code.
3. Open `index.html` in a browser (or use the Live Server extension).

## Change the WhatsApp number
Open `config.js` and edit `whatsappNumber`. Use the international format without `+` or spaces. For 08067658142, enter `2348067658142`.

## Replace pictures easily
All current artwork is inside `images/`. The HTML uses ordinary image tags such as:

```html
<img src="images/hero-fashion.svg" alt="Clairezworld editorial fashion illustration">
```

To change a picture, replace the corresponding file in `images/` and keep the same filename, or update the `src` in `index.html` / image path in `app.js`. Keep image file names simple and use `.jpg`, `.png`, `.webp`, or `.svg` as appropriate. These are original local SVG fashion illustrations included as starter artwork; you can replace them with your own product photography.

## Edit products
Open `app.js` and edit the `products` array. Each item has a name, category, price in naira, image path, and description. Add or remove objects to change the catalogue.

## Publish on Vercel
Upload the contents of this folder to a GitHub repository and import that repository into Vercel. Framework preset: Other. Build command: leave blank. Output directory: leave blank (or `.` if required). No environment variables are needed for this static version.

## Current scope
This version is a static catalogue and WhatsApp enquiry website. Product information is edited in `app.js`. It does not include connected customer accounts, a private online admin dashboard, online database, payment checkout, or real newsletter subscriptions. Those require a backend service and secure configuration before launch.
