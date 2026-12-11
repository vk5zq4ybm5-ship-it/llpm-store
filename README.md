# LLPM — Live Like Patrick Moore

This is the website for **LLPM — Live Like Patrick Moore**, a memorial merch store honoring Patrick Moore.

Harley Simon made it for his close friend Patrick, who died young. The lighthouse on the clothes is Harley’s drawing. The tagline is:

> Live fully. Live generously. Live like Patrick.

A portion of the money from the shop is meant to support the Golden Gate National Parks Conservancy, which cares for Stinson Beach and the Presidio. The exact share is still a blank for Harley to fill in, and the Conservancy should be asked, before the shop takes real orders, that they are comfortable being named and how the gift will actually be sent.

The site is a quiet place to show the collection. It is not a loud store.

## What the website does right now

Anyone who opens the site can:

- Look through the six LLPM pieces, pick a color, and flip between front and back on the shirts and the hoodie.
- Read a page that is only about Patrick: his story, a photo gallery, and memories from friends.
- Read the Mission page and the Contact page, which includes a short FAQ.
- Put pieces in a shopping bag, change how many they want, and take them out again.

The bag is remembered on that person’s own computer, in their browser. It is not sent anywhere.

**Checkout does not charge a real credit card yet.** The checkout page is a placeholder that says the shop is not open for payment. Nothing is printed or shipped. The email signup box thanks the person and then says the address was not saved. The contact form is the same kind of stand-in: it looks finished, and it does not send a message.

The six pieces, with the starter prices:

| Piece | Colors | Price |
| --- | --- | --- |
| LLPM Trucker Hat | Forest Green & White, Navy & White | $34 |
| LLPM Pocket Tee | White, Navy | $38 |
| LLPM Classic Tee | White, Navy | $36 |
| LLPM Heavyweight Hoodie | Forest Green, Navy | $68 |
| LLPM Canvas Tote | Natural canvas | $28 |
| LLPM Oval Sticker | Forest green | $4 |

The hat has LLPM embroidered on the front. The pocket tee has LLPM on the chest pocket. The classic tee has a small LLPM on the left chest and no pocket. The hoodie has a small LLPM on the chest. The shirts and the hoodie show Harley’s lighthouse on the back. The tote shows LLPM above the lighthouse. The sticker is a forest oval with white letters.

Shirts and the hoodie come in S through XXL. The hat, tote, and sticker are one size. These prices are starter numbers. Change them before anything is offered for sale.

Under the six pieces, the shop shows two blank spots for Patrick bracelets: “LLPM Bracelet — Style 1” and “Style 2.” Someone else already designed those bracelets, so this project does not include bracelet artwork. They are not part of the shopping bag. Each card is waiting for a photo and a link.

## What is inside this project

Think of the project as a folder of pages, pictures, and two lists you can edit with a normal text editor.

**The two lists you will edit most**

- `src/data/products.js` is the product list. Names, prices, colors, sizes, and which photo to show all live here. The two bracelet cards are at the bottom of the same file, in a separate list called `bracelets`, so they never get added to the bag.
- `src/data/content.js` is the writing that is not a product: Patrick’s story, the six photo spots, friends’ memories, the mission, Harley’s contact details, and the FAQ.

**Pictures**

- `public/assets/` holds the studio photos of the hat, tees, hoodie, tote, and sticker. The website shows a photo by its file name. Replacing a file with a new photo of the same name updates the site.
- `public/images/` is where Patrick’s photos go. The paper photo of Harley’s lighthouse sketch is already there, as `harley-sketch.jpg`.

**The lighthouse drawings**

- `designs/` holds the editable logo and lighthouse files. Each one is an SVG, which is a drawing you can open in Figma, Illustrator, or Inkscape and change. Next to each drawing is a PNG, which is a normal picture of that same drawing.
- `designs/lighthouse-line.svg` is the traced lighthouse.
- `designs/08-oval-sticker.svg` is the oval sticker in the shop.
- The other numbered files are extra starter marks (a badge, the letters LLPM alone, a crest, an earlier sticker, and so on).
- `designs/source/lighthouse-line-art.png` is the original ink scan.
- `designs/fonts/` holds the lettering used inside those drawings.

The shop photos are the studio pictures in `public/assets/`. The drawings in `designs/` are the artwork you would hand to a printer later. A quiet gallery of those drawings is on the site at `/designs`, linked from the footer. It is not in the main menu.

**The pages people click**

Each file in `src/pages/` is one screen:

- `Home.jsx` — the front page
- `Shop.jsx` — the six pieces, then the bracelet spots
- `Product.jsx` — one piece, with color and front/back
- `About.jsx` — Patrick’s story, photos, and memories
- `Mission.jsx` — the parks
- `Contact.jsx` — how to reach Harley, plus the FAQ
- `Cart.jsx` — the shopping bag
- `Checkout.jsx` — the “not open yet” page
- `Designs.jsx` — the drawing gallery

**How the bag and the look work**

- `src/commerce/cart-context.jsx` is the shopping bag. It keeps the chosen piece, color, size, and quantity on that person’s computer.
- `src/commerce/checkout.js` is the single spot that would later hand the bag to a real payment system. Right now it answers “coming soon.”
- `src/index.css` is the look: forest green, cream, the spacing, and how the photos sit.
- `index.html` loads the two typefaces, Cormorant Garamond for headings and Source Sans 3 for the rest of the words.

Anything written in square brackets is waiting on Harley, for example `[Harley: write about Patrick here]`. The site only states three facts about Patrick: his name, that he was Harley’s friend, and that he died young. Fill in the rest yourself, in your own words.

## How to edit it yourself

Open the project in Cursor, or in any text editor. Save the file. If the site is already running on your computer (the next section), the page usually refreshes on its own.

### Change a price

1. Open `src/data/products.js`.
2. Find the piece. The pocket tee starts with `name: "LLPM Pocket Tee"`.
3. The next line is the price. It looks like `price: 38`.
4. Change `38` to the new dollar amount. Do not add a dollar sign. `price: 42` shows as $42.
5. Save the file.

### Change a color name, or which photo a color uses

Each piece has a `colors` list. The first color in the list is the one shown on the shop grid. A shirt color looks like this:

```js
{
  id: "navy",
  name: "Navy",
  hex: "#1C3058",
  front: "/assets/pocket-tee-navy-front.jpg",
  back: "/assets/tee-navy-back-llpm-top.jpg",
}
```

- `name` is the word next to the color dot (“Navy”, “White”).
- `hex` is the color of that little dot. `#1C3058` is navy. `#F7F7F5` is the white used on the tees. `#1E3D32` is forest green.
- `front` is the photo of the front. `back` is the photo of the back. The hat, tote, and sticker only have a front, so they have no back line.
- The path starts with `/assets/` because the file lives in `public/assets/`.

To use a new photo: drop the picture into `public/assets/`, then change the path to match the file name, for example `front: "/assets/my-new-navy-front.jpg"`. You can also replace the old file and keep the same name, and you will not have to edit this list.

To rename a color, change `name`. Leave `id` as it is if people might already have that color in a bag on their computer. The bag remembers colors by that short `id`.

### Add Patrick’s photos

1. Put each picture in `public/images/`. A clear name helps, such as `patrick-1.jpg`.
2. Open `src/data/content.js` and find `photos:`.
3. There are six frames. Fill one in like this:

```js
{
  id: "photo-1",
  src: "/images/patrick-1.jpg",
  alt: "Patrick smiling on the beach",
  label: "Photo of Patrick",
  caption: "Stinson, summer",
}
```

`src` is the path to the file. `alt` is a short description for someone who cannot see the picture. `caption` is the line under the photo. Leave `src` as `""` (two quotes with nothing between them) to keep that frame empty. To drop a caption, set `caption` to `""` as well.

### Add a friend’s memory

In the same file, find `memories:`. Each memory has three lines:

- `text` — their words
- `name` — their name
- `relation` — how they knew Patrick

Replace the bracketed lines. To add a fifth memory, copy one whole block (from `{` through `},`) and paste it after the fourth, then change the words and give it a new `id`, such as `"memory-5"`.

A little lower, `memoryEmail` is the address in “email it to Harley.” Replace `[Harley: add your email]` with your real address. The same kind of placeholder is on the Contact page, under `contact`.

### Add the two bracelet links

At the bottom of `src/data/products.js`, find `bracelets`. Each card looks like this:

```js
{
  id: "bracelet-style-1",
  name: "LLPM Bracelet — Style 1",
  photo: "",
  note: "[Harley: add bracelet photo & direct link]",
  url: "",
}
```

1. Put the bracelet photo in `public/images/`, for example `bracelet-1.jpg`.
2. Set `photo` to `"/images/bracelet-1.jpg"`. Leave it as `""` if you only have a link so far. An empty photo keeps the “Photo to come” frame.
3. Set `url` to the full link, including `https://`, for example `url: "https://example.com/the-bracelet"`.
4. Do the same for Style 2.

When `url` is a real web address, the button says “View Bracelet” and opens in a new tab. While `url` is `""`, the button stays “Link coming soon” and cannot be clicked. These cards never go into the shopping bag.

### Other words you will want to fill in

Still in `src/data/content.js`:

- `about.story` — Patrick’s story, in your words.
- `mission.percentage` — the share of proceeds, once you decide it.
- `mission.confirm` — a reminder to check with the Conservancy before launch. You can delete that reminder from the page once you have checked.
- `contact.email` and `contact.note` — how people should reach you.
- `faqs` — shipping, sizing, returns. Each answer is the `answer` line under its question.

Search the project for `[Harley:` to see every note that is still waiting.

## How to preview it on your own computer

The site runs in your browser, on your own machine. You need Node.js, which is a free program that runs the small tools this project uses. You do not need to learn those tools to change prices, photos, or words.

1. Install Node.js if you do not already have it. Download the current “LTS” version from [https://nodejs.org](https://nodejs.org). That install also gives you `npm`, the command that fetches this project’s pieces.
2. Open the Terminal app (on a Mac it is in Applications → Utilities). In Cursor you can use the built-in terminal.
3. Go to this project’s folder. If you downloaded it to your Desktop, that looks like:

```bash
cd ~/Desktop/llpm
```

Use the real folder name on your computer.

4. The first time, download the project’s pieces:

```bash
npm install
```

You only need to do this again if the project’s tool list changes.

5. Start the preview:

```bash
npm run dev
```

6. Open the address it prints. That is usually [http://localhost:5173](http://localhost:5173). “Localhost” just means “this computer.”

Click through Home, Shop, a shirt (try White and Navy, and Front and Back), About Patrick, Mission, Contact, and the bag. When you are done, click the terminal and press Control+C to stop it.

To make a finished copy you could upload somewhere, run:

```bash
npm run build
```

That writes the finished site into a folder called `dist/`. Then `npm run preview` shows that finished copy, usually at [http://localhost:4173](http://localhost:4173).

## How to turn this into a real store that ships orders

Three jobs are separate: showing the website to the world, taking payment and printing the orders, and picking the web address.

### 1. Put the website online

`npm run build` makes a folder of ordinary files (`dist/`). A host’s job is to hand those files to anyone who visits. You do not have to buy a server.

Friendly hosts for a site like this are [Netlify](https://www.netlify.com), [Cloudflare Pages](https://pages.cloudflare.com), and GitHub Pages. Each one lets you connect the project and publish the `dist/` folder. Netlify and Cloudflare have a free starting plan.

This project already includes a small file, `public/_redirects`, so Netlify opens pages like `/shop` correctly when someone refreshes. The build also copies the main page to `dist/404.html`, which lets GitHub Pages do the same thing.

Publishing the site does not, by itself, take payment. People will still see the “checkout is not open” page until you connect a store.

### 2. Connect a print-on-demand shop

Print on demand means you do not buy a pile of shirts first. When someone pays, a printer makes that one item and mails it. You set a price above their cost, and the difference is what the shop keeps.

The straightforward setup for one person is **Shopify** plus **Printful** or **Printify**.

- Shopify is the cash register and the order inbox. Customers pay there.
- Printful and Printify are the printers. You connect one of them to Shopify. They already stock blanks (tees, hoodies, hats, totes, stickers). You upload the artwork, pick the blank that matches the photo on this site, and set your price. When an order is paid, they print it and ship it. You are not holding inventory in a closet.

A simple order of work:

1. Create a Shopify store and a Printful or Printify account.
2. In Printful or Printify, connect the account to Shopify.
3. Build each of the six pieces there: upload the lighthouse and LLPM artwork from `designs/`, choose the blank, and add the colors and sizes this site already shows.
4. Set the real prices in both places, and set the same prices in `src/data/products.js` so the site and the checkout match.
5. Connect this website’s “Check out” button to Shopify. The usual ways are:
   - **Shopify’s Buy Button**, which drops Shopify’s own buy box onto each product page. This is the path that needs the least custom work.
   - **A checkout handoff.** A developer changes one function, `beginCheckout` in `src/commerce/checkout.js`, so it sends the bag to Shopify and then sends the shopper to Shopify’s payment page. Each color and size on this site needs to point at the matching Shopify variant (Shopify’s name for “navy, size L,” and so on). The pages themselves can stay as they are.
6. Decide shipping regions and a return policy, and write them into the FAQ in `src/data/content.js`.
7. Test with a real small order to your own address before you share the link widely.

There is a second path: Stripe for the card charge, and Printful for the printing. That needs a small separate program on a server, because the secret passwords for Stripe and Printful must never be pasted into this project. `beginCheckout` would then send the shopper to a Stripe payment page. Shopify plus Printful or Printify is the clearer path if you want the printer and the payments in one place.

The email box and the contact form still need their own connection (an email list such as Shopify’s customer list, or a form tool you control) before you count on them. Until then, they do not store what people type.

Before you take money:

- Write Patrick’s page, and only say what you want said.
- Replace every `[Harley: …]` note.
- Choose the donation percentage, and confirm with the Golden Gate National Parks Conservancy that they are comfortable being named and how you will actually send the gift.
- Replace the starter prices.
- Confirm the real blanks, sizes, and shipping times with the printer.

### 3. Pick a web address

Two names that fit: `livelikepatrickmoore.com` or `llpmshop.com`.

Buy the one you want from a domain registrar (Cloudflare, Namecheap, and similar). Then point that name at the host from step 1, using the instructions that host shows you. The site can stay on a free host address while you practice, and you can attach the real name when you are ready to share it.
