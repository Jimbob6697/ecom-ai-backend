# Elansu — redesigned product page

A new product page for the high-impact sports bra, built to add to Elansu's existing Shopify theme (Stiletto). It carries the same information as the current page, reorganised around trust, education and buying.

It is a set of files to add to the theme, not a new theme: nothing in the current theme is changed or replaced.

## What's in it

| File | What it is |
|---|---|
| `templates/product.elansu.json` | The page: which sections, in what order, with Elansu's copy filled in |
| `sections/elansu-product.liquid` | Photos, price, colour, band and cup picker, size finder, add to bag |
| `sections/elansu-proof.liquid` | The 62% bounce reduction result and headline facts |
| `sections/elansu-features.liquid` | How the bra works: the photo stays in view while each selling point appears as you scroll |
| `sections/elansu-compare.liquid` | What you may be used to, against Elansu |
| `sections/elansu-story.liquid` | Photo or video beside text (used for activities and the founder story) |
| `sections/elansu-reviews.liquid` | Customer quotes, customer photos and a slot for a reviews app |
| `sections/elansu-fit.liquid` | The four fit checks |
| `sections/elansu-faq.liquid` | Questions and answers |
| `snippets/elansu-icon.liquid` | Icons |
| `assets/elansu-pdp.css`, `assets/elansu-pdp.js` | Styles and behaviour |

Everything is prefixed `elansu-` / `epdp-`, so it cannot clash with the theme's own files or styles. Colours and fonts are taken from the theme's settings.

## Install

Work on a copy so the live site is untouched until you are happy.

1. **Online Store → Themes**. On the current theme choose **… → Duplicate**.
2. On the copy choose **… → Edit code**.
3. Add each file to the folder of the same name. For Assets use **Add a new asset → Upload**. For Sections, Snippets and Templates use **Add a new section / snippet / template**, give it the same name, and paste the file's contents. For the template choose type **product**, format **JSON**, name **elansu**.
4. **Customize** the copy, open the product, and at the top of the editor switch the template to **elansu**. Or in **Products → the sports bra → Theme template** choose `elansu` (this takes effect once the copy is published).
5. Check it, then **Publish** the copy.

## How the buy area works

- **Band, then cup.** The 40 sizes become two short rows. Sizes that exist but are out of stock are shown dashed with a dot and switch the button to "Coming soon" with a **Join the waitlist** link. Cups a band does not come in are struck through. Without JavaScript it falls back to a normal size menu.
- **Find my size** opens a pop-up with a two-measurement size finder (inches or centimetres) above your size guide page. The suggestion follows your size chart: bands are even numbers, and each inch of bust over the band adds a cup, starting at DD for band + 3. Both numbers are settings (*Cup order*, *Inches between band size and bust for the first cup*). The result can be selected with one tap. It is worded as a starting point, as on your current page.
- **Stock line** uses Shopify's real stock figure, and only says "Only N left" at or below the number you set.
- **Dispatch** has its own panel, so the product name no longer needs "(ships in 1-2 weeks)" in it. Anything in brackets at the end of the product name is left out of the heading automatically.
- **Add to bag** is a standard Shopify product form, so it works with the theme's bag as any product form does. A bar with the chosen size and the button follows the page once the main button scrolls away.

## The scrolling features section

In "Big bust, big challenges? Not anymore" the photo stays pinned while each selling point appears and takes focus in turn, with a counter and progress line. Each feature has a **Photo to show** setting, so the front photo is shown for front features and the back photo for back ones. Untick **Reveal features on scroll** for a plain list. Visitors who have reduced motion turned on always get the plain list.

## Things to set after installing

- **Proof section video.** The current page has a side-by-side clip (Elansu 62% against a competitor's 48%). Choose it in the *Elansu proof* section's **Video** setting; it replaces the photo. Add who ran the test in **Where the figure comes from**.
- **Virtual fitting and waitlist links** point to the Contact and Newsletter pages, as on the current page. Change them in the *Elansu product* section.
- **Reviews.** If you use a reviews app, add its block to the *Elansu reviews* section, and its star-rating block to the *Elansu product* section. A star rating also appears beside the title automatically once the app saves ratings on the product.
- **Klarna or other pay-later messaging:** add the app's block to the *Elansu product* section; it sits under the price.
- **Swatch colours** for Aurora rose and Nova noir are approximations set in the *Elansu product* section.

## Editing

Every heading, paragraph, image, quote, question and link is a setting or a block in the theme editor. Sections can be reordered, hidden or reused on other templates.
