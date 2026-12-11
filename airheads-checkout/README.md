# AirHeads — branded checkout (no Shopify Plus needed)

This kit brands the Shopify checkout using only what standard plans allow. `airheads-checkout-design.jpg` shows the target look; `airheads-checkout-banner.png` is the header image to upload.

Nothing here is installed by the theme. Checkout branding is set in Shopify admin, separately from the theme, so it takes about 15 minutes by hand.

## 1. Brand the checkout

Shopify admin → **Settings → Checkout → Customise** (opens the checkout editor), then the settings (cog) panel. Menu names can differ slightly between Shopify versions.

| Setting | Value |
| --- | --- |
| Logo | The white AirHeads logo already in Files (`Logo.png`) |
| Logo position | Centre |
| Logo size | Large |
| Header banner / background image | `airheads-checkout-banner.png` from this kit |
| Main area background colour | `#fffdfb` |
| Form fields | White |
| Order summary background colour | `#f5f3fa` |
| Accent colour | `#363c5c` |
| Button colour | `#363c5c` |
| Heading font | Nunito |
| Body font | Work Sans |

Notes:

- The logo is white, so it needs the peach banner behind it. If you prefer no banner, use a dark version of the logo instead.
- The brand heading font cannot be loaded in checkout on a standard plan. Nunito is the closest rounded font in Shopify's list; if it is not offered, pick Quicksand.
- Save, then place a test order to check it on desktop and a phone.

## 2. Shopify settings worth switching on

| Where | What | Why |
| --- | --- | --- |
| Settings → Payments | Shop Pay, Apple Pay, Google Pay and Klarna | Express buttons appear first; these keep their own colours. |
| Settings → Checkout → Marketing options | Show the email sign-up tick box | Grows the list at the point of purchase. |
| Settings → Policies | Refund, shipping, privacy and terms | Adds policy links to the checkout footer, including the 21 day returns promise. |
| Settings → Checkout | Address autocomplete on; company name and second address line hidden or optional | Fewer fields to fill in. |

## 3. Upsells without Plus

Apps cannot add anything inside the checkout steps on a standard plan. There are three places they can go:

1. **Before checkout.** The bag in the new AirHeads theme already offers matching brushes with one-tap Add and shows progress to free delivery at £50. No app needed.
2. **Post-purchase offer page (app).** Shown after payment and before the thank-you page. The customer adds the item with one tap and does not re-enter card details. Suggested first offer: the Detangle Hairbrush to dryer buyers; the dryer's set upgrade is not suitable here because it would duplicate the dryer.
3. **Thank-you and order status pages (app blocks).** Suggested blocks: warranty registration (the 2 year warranty depends on it), links to the hair routine guides, and optionally a short "how did you hear about us" survey.

Apps that offer both the post-purchase page and thank-you page blocks include AfterSell and ReConvert. Check current pricing and features in the Shopify App Store before choosing; I have not tested them on this store. Post-purchase offers only show for card and some wallet payments, so not every order will see one.

To place thank-you page blocks: checkout editor → page selector at the top → **Thank you** → add the app's block.

## 4. What needs Shopify Plus

- Upsells, trust badges, banners or custom fields inside the information, shipping and payment steps.
- The brand's own fonts, and custom button shapes or corner rounding.
- Changing the purple Shop Pay screen that returning Shop Pay customers see. That screen is Shop's own on every plan.
