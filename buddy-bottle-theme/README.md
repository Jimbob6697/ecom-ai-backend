# Buddy Bottle — Shopify theme

A bold, warm theme for Buddy Bottle, the insulated dog water bottle with two bowls built in. Built around trust (free delivery, 60-day guarantee, Lifetime Parts Guarantee, real reviews), a clear explanation of how the bottle works, and a short route to the bag.

## Install

1. In Shopify admin go to **Online Store → Themes → Add theme → Upload zip file** and choose `dist/buddy-bottle-theme.zip`.
2. It arrives as a draft. Click **Customize** to check it before publishing.

The theme refers to photos, products, collections and menus that already exist in the store (for example the `max-3-in-1-dog-water-bottle` product, the `buddy-bottle-pet-water-bottles` and `collars` collections, and the `main-menu` and `footer` menus). If a photo or product does not appear, pick it again in the theme editor.

## Fonts and colour

Headings use Bricolage Grotesque and text uses Inter. Both ship with the theme, so nothing loads from another site. To use Shopify's font picker instead, untick **Use the built-in fonts** in **Theme settings → Typography**.

The brand orange (`#f26419`) is the accent colour. All colours are in **Theme settings → Colours**.

## Bottle colours

Options named "Colour" show as round swatches on product pages, in the home page hero and in the featured product. The colour of each swatch comes from a list in **Theme settings → Reviews and trust → Swatch colours**, one per line:

```
Wildfire Orange: #f26419
Lagoon Teal: #1f9db0
```

A colour that is not in the list shows that variant's photo in the swatch instead. With **Tint the product page** ticked, the photo background and the add-to-bag button follow the chosen colour.

## Home page

| Section | What it does |
|---|---|
| Hero with photo | One photo fills the section, with the rating line, a short headline, one button showing the price and three reassurances. Photo position, darkening, text side and height are settings; it also takes a separate phone photo or a video. |
| Trust bar | Delivery, guarantee, parts guarantee and recycled steel. |
| Problem and answer | The "three times as thirsty" line, what the bottle replaces, then four benefits. |
| 3 in 1 explainer | An illustrated bottle comes apart as the visitor scrolls: bottle, water bowl, treat bowl. A row of facts counts up underneath. |
| Featured product | Colour swatches, price, pay later line, add to bag, delivery and guarantee. |
| Feature grid | The three guarantees. |
| Reviews | Customer quotes. The star rating beside the heading appears once your reviews app has saved ratings on the product. |
| Product shelves | Bottles and extras, then IRONDOG. |
| Image with text | The founder story, linking to Our Journey. |
| FAQ, newsletter | Questions dog parents ask, and the sign-up. |

## Product page

One template serves every product. Sections and blocks that are only about the bottle have an **Only show on products named** setting, filled in with `water bottle, bottle +`. They show when the product name contains "water bottle" or "bottle +" (the bottle, the bottle and bag set, and the bottle bundles) and stay hidden on leads, collars, supplements and spare parts. There is also **Hide on products named**, which works the other way round.

- **Pay later line:** "or 3 payments of £12.66 with Klarna" under the price. Wording and the minimum price it shows from are in **Theme settings → Reviews and trust**. Clear the text to remove it.
- **Delivery line and guarantee:** under the button, edited in the Product section.
- **Set upgrade:** a card linking to the Bottle + Bag Set. It hides itself on the set's own page.
- **Pairs well with:** uses each product's complementary products from Shopify's Search & Discovery app. Until those are set it shows the products chosen in the Product section (flask lid, extra bowl, Buddy Bag).
- **Trust badges, featured review, collapsible rows:** blocks in the Product section.
- **Sticky bar:** the name, price and button follow the page once the main button scrolls out of view.
- **Reviews app:** add your reviews app's block (Loox) to the **Apps** section on the product template. The star rating beside the title jumps to it.

## Bag

The slide-out bag shows the items, a row of one-tap extras and a guarantee line. The extras are chosen in **Theme settings → Cart drawer** (flask lid, extra bowl and Buddy Bag to start with); products already in the bag are skipped.

Delivery is free on every order, so the "spend £X more for free delivery" bar is switched off. To use it, set **Theme settings → Cart → Free delivery threshold** above 0.

## Motion

Sections fade up as they scroll into view, numbers count up, and the 3 in 1 illustration follows the scroll. Visitors who have asked their device for reduced motion get everything shown at once, with the bottle already apart. Animations can also be switched off in **Theme settings → Layout and motion**.

## Other sections available

Hero with colours (the bottle with a colour switcher), marquee, statement, promo tiles, press logos, customer videos, how-to steps, collection tiles, blog posts, rich text and a classic photo hero can all be added from **Add section** in the theme editor.

## Stock counter (built in)

The product page shows a stock line above the Add to bag button, using the real stock held in Shopify. No app is needed.

- **Low stock:** "Only 3 left in stock" with a small bar, shown when the chosen colour is at or below the number set in Theme settings → Stock counter. It only appears for products that track quantity and stop selling at zero.
- **Otherwise:** "In stock, ready to send". Clear that text in the settings to show nothing instead.
- It updates when the customer picks a different colour, and can be switched off in the same settings group.
