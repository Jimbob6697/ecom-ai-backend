# Dog Barn Yorkshire — Shopify theme

A minimal, gallery-style Online Store 2.0 theme for Dog Barn Yorkshire, styled to the brand guide: the Midnight, Bark, Beige, Lawn and White palette, Big Caslon headings, Nord labels and Poppins Light text. Square edges, edge-to-edge photography, split navigation around a centred logo, a two-up category grid, tight product rows and an image-grid product page. Products, orders, customers and checkout stay in Shopify exactly as they are now.

## Install

1. Shopify admin → **Online Store → Themes → Add theme → Upload zip file**.
2. Upload `dist/dog-barn-yorkshire-theme.zip`.
3. **Customize** to review it, then **Publish**. Your current theme stays in the library as a fallback.

Rebuild the zip after editing files with `npm run theme:zip:dogbarn`.

## Already wired to the store

The default content points at things that already exist in the Dog Barn Yorkshire store, so it should look populated on first preview:

- **Images** — the logo, hero and lifestyle shots are referenced from *Content → Files* by filename (for example `Bnner10.png`). If a file has been renamed or removed, that slot shows a placeholder until you pick an image.
- **Collections** — category tiles, product rows and colourway swatches use the current collection handles (`sherpa-jacket`, `dachshund-collections`, `best-sellers`, `chestnut-trail-brown`, and so on).
- **Menus** — the header uses *Main menu*, the footer uses *Main menu* and *Footer*.
- **Copy** — delivery prices and times, the returns summary, washing advice, the award and the story text are taken from the current site.

## To do before publishing

| What | Where | Why |
| --- | --- | --- |
| Set up the two header menus | Content → Menus, then Theme editor → Header | Navigation sits either side of the centred logo. Use up to five grouped links on the left (for example Dog Wear, Dachshund, Harnesses, Collars & Leads, Leather) and create a short second menu for the right (for example Colourways, Our Story). The current main menu has too many top-level links, so until it is regrouped the theme shows a menu button on desktop instead. |
| Add real reviews | Theme editor → Customer reviews | Paste genuine reviews into the review blocks, or add your Trustpilot widget as an app block. Empty review blocks never appear on the live store. |
| Check the review score | Theme settings → Reviews and trust | Defaults to “4.9 Excellent on Trustpilot”, as shown on the current site. Keep it in line with your live profile and add the profile link. |
| Upload customer videos | Theme editor → Customer videos | Add vertical 9:16 clips to each block (Shopify-hosted). Until then the blocks show photos. Link a product to each for “shop the look”. |
| Choose a size guide page | Theme editor → Product → Size guide page | Adds a “Size guide” link beside the size options that opens in a slide-out panel. |
| Tune the swatch colours | Theme editor → Shop by colourway | The swatch colours are approximations. Adjust them, or add a fabric close-up to each. |
| Confirm the Klarna line | Theme settings → Reviews and trust | “Pay in 3 interest-free payments with Klarna.” shows under product prices. Edit or clear it to match what your checkout offers. |
| Award logo | Theme editor → Award | Shows a simple ringed emblem by default. Upload the official finalist badge if you have permission to use it. |
| Filters | Shopify Search & Discovery app | Enables the filter panel on collection pages. |

## Collections page

The page at `/collections` shows eight category tiles. Fleeces, Rain Jackets and Harnesses open in place to show their sub-collections; the others link straight to their collection.

| Tile | Opens to |
| --- | --- |
| Fleeces | 2 Leg Zip Up Fleeces, 4 Leg Zip Fleeces, 2 Legged Fleeces (plus “Shop all Fleeces”) |
| Sherpa Fleeces | its collection |
| Rain Jackets | Lightweight, Fleece Lined |
| Harnesses | Adjustable Harnesses, Adventurer Harnesses |
| Drying Robes, Snoods, Daxie Collection, Leather Collection | their collections |

To edit it, open Customize and choose **Collections list** from the page picker at the top. Each tile is a **Category** block. A category becomes expandable when **Sub-collection** blocks sit directly beneath it in the list; drag blocks to reorder or regroup. Tiles use the collection's own image, or its first product photo, unless you pick one.

A link such as `/collections#fleeces` opens the page with that category already expanded — useful for menu links. The part after `#` is the category title in lower case with hyphens (`#rain-jackets`, `#harnesses`).

## Product tour (scroll animation)

The scroll-driven product tour is no longer on the home page. The section is still in the theme (Add section → Product tour) if you want it later with the right product and a matching 3D model or photos.

## Product page

**From your product metafields** (each is hidden on products where it is empty):

| Metafield | Where it shows |
| --- | --- |
| `custom.size_guide_image` | A full-width **Size guide** button directly above the add to bag button. It opens a pop-up with the image; tap the image to enlarge it. |
| `custom.materials` | Its own **Materials** row under Details. |
| `custom.care` | Its own **Care** row under Details. |
| `custom.video` | The second tile in the photo gallery, playing silently on a loop with controls. |

The theme accepts each metafield in whichever form it was created: text, multi-line text or rich text for care and materials; an uploaded file or a link for the size guide image; an uploaded video file, a link to a video file, or a YouTube or Vimeo link for the video. Products without a size guide image use the fallback page chosen in the Product section, if any.

**Upsells**

- **Pairs well with** — up to three add-ons under the add to bag button, each with a size picker and a one-tap Add. It uses the *complementary products* you set per product in Shopify's free Search & Discovery app. Until those are set, it shows other pieces from the same colourway automatically.
- **Complete the set** — a row below the product showing the rest of its colourway, each with a one-tap add. The colourway is found from the product's collections: the collection whose name the product title starts with (so “Chestnut Trail Adventurer Harness” matches the “Chestnut Trail” collection). It hides itself when nothing matches.
- **Add a little extra** — add-ons inside the bag, from the collection chosen in Customize → Cart drawer (set to Accessories). Items already in the bag are skipped.
- **You may also like** — Shopify's related products, further down the page.

**Trust**

- Live availability under the price: “In stock, ready to dispatch”, or “Only 3 left” when Shopify's real stock for the chosen size is at or below the number set in the Product section. It never invents scarcity: it only appears for sizes that track stock and cannot be oversold.
- A dispatch line, four trust badges, secure checkout with payment icons, and the review score beside the title.
- An optional **Featured review** block for one real customer quote; left empty, nothing shows.
- A secure checkout line in the bag.

## What's in it

**Trust** — rotating announcement bar with review score, a “Why Dog Barn” trust band, award band, product-page trust badges, secure checkout and payment icons, free-delivery progress in the bag.

**Reviews** — a reviews section with a large score on one side and one review at a time on the other (stars, headline, text, customer, photo, linked product), plus support for review-app blocks.

**Customer videos** — a carousel of vertical clips that play silently as they scroll into view and open in a full-screen viewer with sound, progress bar, previous/next and a “shop the look” link.

**Shopping** — split navigation with full-width dropdowns, live search suggestions, a full-bleed category grid, shop by colourway, an image-grid product page with a sticky details column, size squares that strike through sold-out sizes, slide-out size guide, sticky add-to-bag bar, slide-out bag.

**Hero on phones** — the home page Hero section has a *Phone imagery* group. Choose a **Phone video** or **Phone image** there and phones show it in place of the main image or video; larger screens keep the main imagery. Leave both empty to show the same imagery everywhere. Only the video for the visitor's screen size is downloaded.

**Motion** — hero images that ease in and drift on scroll, sections that fade up as they arrive, slow image zoom on hover, underlines that draw across links, a header that slides away on the way down and returns on the way up, and cross-page fades. Everything respects the visitor's reduced-motion setting and can be switched off in Theme settings → Layout and motion.

## Notes

- Fonts: headings use Big Caslon Medium, labels and buttons use Nord Medium, and text uses Poppins Light, as set out in the brand guide. Poppins is open-licence and is bundled. **Big Caslon and Nord are licensed fonts and are not included**: until their web font files are added, the theme shows close stand-ins (Libre Caslon Display and Lexend Giga). To switch to the real fonts, upload the licensed `.woff2` files under Content → Files, then paste each file's URL into Theme settings → Typography.
- Logo: the header is white and the current logo file is cream, so the header setting “Tint the logo to the text colour” recolours it to Midnight automatically. Untick it if you upload a dark logo. The footer shows the logo in its original cream on Bark.
- Colours follow the brand guide: White background, Midnight (#425563) for text, buttons and dark sections, Bark (#6F6259) for the footer and secondary text, Beige (#D2CCBE) for the announcement bar with a lighter tint of it behind product photos and quiet bands, and Lawn (#6F755C) for review stars, “New” labels and accent sections such as the award band. Each role can be changed in Theme settings → Colours.
- Photography: the minimal look is at its best with clean, consistent product shots on a plain background. The current lifestyle photos work, but studio-style images on light grey would lift the product grid further.
- The free-delivery bar counts the whole bag. Because free delivery applies to dog accessories only, the bag shows that caveat beside it.
- The theme assumes Shopify's current hosted customer accounts.

## Find your fit page (filter by dog)

A three-question finder: which dog, what size, which colours. It then shows only the matching products, each linking to the product with the right size already selected, plus a one-tap **Add** in that size.

**To switch it on**

1. Shopify admin → Online Store → Pages → Add page. Title it "Find your fit" (leave the content empty).
2. Under **Theme template** choose `finder`, then save.
3. Add the page to your menu (Online Store → Navigation).

**To edit the answers** open the page in the theme editor and select the **Find your fit** section.

- **Dog** blocks: the answer, an optional photo, and the words that decide which products show ("Show products containing" / "Hide products containing", matched against title, type and tags). The section setting **Suits every dog** lists words for products shown whichever dog is chosen (collars, leads and so on).
- **Size** blocks: the answer and the size labels it covers, exactly as they appear on your products (for example Small = `S, SS, SW`). A size answer is hidden automatically when the chosen dog has nothing in it.
- **Colour** blocks: the name, a swatch colour or fabric photo, and the words to match in the product title.

Products with a single size show as "One size". Products on a size scale no Size block covers (for example numbered sizes 1–8) still appear, labelled "Choose your size" and linking to the product without a size selected. To pre-select those as well, add the numbers to the relevant Size blocks (for example Small = `S, SS, SW, 3`).

The finder searches up to 250 products; pick a collection in **Products to search** to narrow it. The results link can be shared or bookmarked.

## Shop menu, categories and sub-collections

The header builds its own **Shop** menu, so it no longer depends on the Shopify navigation.

- In the theme editor open **Header**. Each **Category** block is one entry (Fleeces, Rain Jackets, Harnesses…). **Sub-collection** blocks placed directly beneath a category nest under it. **Link** blocks add plain links such as About us and Delivery & returns.
- Remove every Category block to go back to the Shopify menus.

Categories with sub-collections lead to a chooser rather than a long product list:

- A category that has its own collection (Fleeces, Daxie Collection) opens that collection page showing **sub-collection tiles only**. Set these up in the **Collection** section of the collection template: a Category block for the collection, with Sub-collection blocks beneath it. Switch "Tiles, then every product" on there if you would rather show both.
- A category with no collection of its own (Rain Jackets, Harnesses, Collars & Leads) opens that category on the Collections page.

The same grouping is used in three places (header, Collections page, collection template), so change it in each when you rename or add a category.

Products that sit in the wrong collection in Shopify (for example anything in "Fleeces" that is not a fleece) are a collection setting in Shopify admin, not the theme. The tiles above avoid showing that catch-all list.

## Upsells: "Pairs well with"

**Theme settings → Upsells** holds one rule per line:

    Drying Robe: Towel, Drying Gloves
    Harness: Lead, Collar, Fleece

For a product whose name contains the words before the colon, the theme offers one of each item after it. Each item is looked for in the **same colourway first**, so a Chestnut Trail robe gets the Chestnut Trail towel and gloves, then in a collection of that name (Leads, Collars). The first matching rule wins, so keep more specific names higher up.

- The same rules drive the product page and the slide-out bag. In the bag, items already added are not offered again.
- Dachshund products are paired with Dachshund products where they exist.
- Complementary products set in Shopify's Search & Discovery app still take priority on the product page when you have set them.
- With no matching rule, the product page shows other pieces from the same colourway and the bag uses its fallback collection.

## Size guide

A **Size guide** button now shows above Add to bag on every product sold in sizes. It opens the product's `custom.size_guide_image` (or `custom.size_guide`) image; without one, the page with the handle `size-guide` or the page chosen in the Product section; without either, your sizing help text.

## Klarna

The pay-later line under the price reads "Pay in 3 interest-free payments of £X" with a Klarna badge, and follows the selected size's price. Edit or remove it in **Theme settings → Reviews and trust**. Klarna also appears in the announcement bar, the home page trust row, the product trust badges and the bag.

## About page

If the About page has no text of its own in Shopify (it was built from sections in the old theme), the theme shows the brand story on it instead of a blank page. Edit the story and photo in the theme editor on that page, under **Page**.

## Menu items under every heading

Each heading in the Shop menu now has its items beneath it (for example Drying Robes: Drying Robes, Towels, Drying Gloves, Daxie Drying Robes). Edit them in the **Header** section: Sub-collection blocks sit under their Category block.

- A sub-item normally points at a collection. **Towels** and **Drying Gloves** have no collection in Shopify yet, so they link to a product search for those words. If you create collections for them, choose the collection in the block and clear its Link.
- On a collection page, a heading's other items show as tiles above the products (Towels and Drying Gloves above the robes). Where a heading has no products of its own to list (Fleeces, Leather Collection, Daxie Collection), the page shows the tiles only.

## Selling points on collection pages

Beneath the products, each collection shows a **Why you'll love it** panel with four benefits, then a row of delivery, returns and Klarna badges.

- Edit them in the theme editor on any collection page, in **Collection selling points**. Each **Group** block lists the collections it applies to (their handles, separated by commas) and is followed by its **Benefit** blocks.
- Groups are set up for Fleeces, Sherpa, Rain jackets, Adventurer harnesses, Drying robes, Leather and Snoods, written from your product descriptions. The group with no collections listed ("Everything else") is used on every other collection.

## The route from the menu to a product

Every heading follows the same three steps:

1. **Heading** (from the Shop menu or a home page tile) opens a page with that heading's name and its styles as tiles, and nothing else. The address is the Collections page with the heading on the end, for example `/collections#rain-jackets`. An "All collections" link leads back to the full list.
2. **Style** (a tile) opens that collection's products, with a trail above them (Collections / Rain Jackets / Lightweight) and a row of links to the other styles under the same heading.
3. **Product** has a link back to the collection it was opened from, above its name.

Notes:

- A heading's own collection can be one of its styles (Drying Robes sits under Drying Robes beside Towels and Drying Gloves).
- A collection listed under two headings (Daxie rain jackets appear under both Rain Jackets and Daxie Collection) shows the trail of the heading that is lower in the list, which is Daxie Collection.
- The headings and their styles are the Category and Sub-collection blocks in the **Header**, the **Collections page** section and the **Collection** section of the collection template. Keep the three in step when you add or rename a heading.

## Product photos: carousel or grid

In the **Product** section, **Photos on larger screens** chooses between a carousel (one photo at a time, with arrows and thumbnails) and a grid showing every photo. Carousel is the default. On phones the photos are always a swipe carousel.

## Size guide metafield

The Size guide button opens whatever is in the product's `custom.size_guide_image` metafield (or `custom.size_guide` if that one is empty), whichever way the metafield is set up:

| Metafield type | What the pop-up shows |
|---|---|
| File (image), or a list of files | The image (the first one in a list) |
| File (PDF or other) | An "Open the size guide" button |
| Page | That page's content |
| Rich text or multi-line text | The text |
| URL, link or single-line text ending in an image file name | The image |
| Any other URL or link | An "Open the size guide" button |

When a product has no value in the metafield, the pop-up falls back to the size guide page, then to the sizing help text.
