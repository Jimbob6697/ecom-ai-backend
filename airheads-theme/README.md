# AirHeads — Shopify theme

A soft, calm theme for AirHeads, the hairdryer for kids. Built around trust (delivery, returns, warranty, stockists, real reviews), clear proof (heat and sound compared with an adult hairdryer) and an easy route to the bag.

## Install

1. In Shopify admin go to **Online Store → Themes → Add theme → Upload zip file** and choose `dist/airheads-theme.zip`.
2. It arrives as a draft. Click **Customize** to check it before publishing.

The theme refers to photos, products, collections and menus that already exist in the store (for example the `hairdryer` product, the `gift-sets` and `styling-products` collections, and the `main-menu` and `footer` menus). If a photo does not appear, pick it again in the theme editor.

## Fonts

Headings use the brand's display font from its Adobe Fonts web project. The project link and font name are in **Theme settings → Typography**. If the project cannot load, headings fall back to Fredoka, a rounded open-licence font shipped with the theme. Text is set in Work Sans.

## Home page

| Section | What it does |
|---|---|
| Hero (soft) | Headline, two buttons (the main one shows the price), three reassurances, two floating facts and stockist logos. Takes a photo or a silent looping video. |
| Trust bar | Delivery, returns, warranty and age range. |
| Made for kids | The problem with adult hairdryers, then four benefits. |
| Compare (meters) | Animated bars for heat and sound, a short comparison table and a footnote saying how the figures were measured. |
| Featured product | Price, pay later line, add to bag, delivery cut-off and returns. |
| Comfort settings | Tap between the three settings; the airflow animation changes with each. The two stylers sit underneath. |
| Category grid | Four hair-routine guides linking to your guide pages. |
| Reviews | Customer quotes in a grid. The star rating beside the heading appears once your reviews app has saved ratings on the product. |
| Product shelves | Gift sets and hairbrushes. |
| FAQ, newsletter | Questions parents ask, and the "join the family" sign-up. |

### Hero with video

The home page opens on the **Hero with video** section: the brand's background video with a short heading, one priced button, one link and up to three reassurance lines.

- **Video:** choose a video file uploaded to Shopify, or paste a Vimeo or YouTube link. A chosen file is used in preference to the link.
- **Still image:** shown while the video loads, and in its place for visitors with reduced motion set. There is a separate still for phones.
- **Focus point:** slides the video left or right so the product stays in view when it is cropped.
- **Phones:** the video sits across the top with the heading and button beneath it.

The earlier image hero is still in the theme as **Hero (soft)** and can be added back from the theme editor.

## Product page

One template serves every product. Sections that are only about the hairdryer (the marquee, comparison, comfort settings, routines, reviews and FAQ) have a **Hide on products named** setting, filled in with `Hairbrush`, so brush pages stay short. Change or clear it in the theme editor.

- **Pay later line:** "or 3 payments of £22.67 with Klarna" under the price. Wording and the minimum price it shows from are in **Theme settings → Reviews and trust**.
- **Delivery line and returns:** under the button, edited in the Product section.
- **Set upgrade:** a card linking to a set. It hides itself on that set's own page.
- **Pairs well with:** uses each product's complementary products from Shopify's Search & Discovery app. Until those are set it shows products from the fallback collection (hairbrushes).
- **Trust badges, featured review, collapsible rows:** blocks in the Product section. Badges and the review can also be hidden by product name.
- **Reviews app:** add your app's block to the **Apps** section on the product template.
- **Sticky bar:** the product name, price and button follow the page once the main button scrolls out of view.

## Bag

The slide-out bag shows a free-delivery progress bar (threshold in **Theme settings → Cart**, set to £50), brush add-ons with a one-tap Add, and returns reassurance.

## Motion

Reveals, the hero's drifting clouds, the comparison bars and the settings switcher all respect the visitor's reduced-motion setting, and each can be turned off in **Theme settings → Layout and motion**. Everything is readable with JavaScript off.

## Colours

Peach, lilac, aqua and a deep slate for text, all in **Theme settings → Colours**. Text and buttons use the deep slate rather than white on peach so they stay readable.
