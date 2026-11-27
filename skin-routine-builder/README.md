# Skin Routine Builder (UK)

A small web app that helps you work out which skincare products you need. Answer seven quick questions about your skin, goals and budget, and it builds:

- **What you’re aiming for**: your goals, the ingredients that help, and realistic timelines
- **A weekly treatment plan** so strong products (retinoids, acids) go on separate nights
- **Morning and night routines** with two or three UK product options per step, matched to your skin type, sensitivity and budget
- **A shopping list** with a running total you can copy
- **A “leave out” list** for brands, products or ingredients you don’t want recommended

Everything runs in the browser. There’s no server, no build step and no tracking. Answers, picks and exclusions are saved in your browser’s local storage only.

## Run it locally

Download or clone the repo, then open `index.html` in any modern browser. That’s it.

```bash
git clone https://github.com/YOUR-USERNAME/skin-routine-builder.git
cd skin-routine-builder
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

## Put it online with GitHub Pages

1. Create a new repository on GitHub and upload these files (or push them with git).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute your site will be live at `https://YOUR-USERNAME.github.io/skin-routine-builder/`.

## Project structure

```
skin-routine-builder/
├── index.html        Page shell
├── css/styles.css    All styling, including dark mode
├── js/products.js    The product library (edit this to add or change products)
└── js/app.js         Questions, routine logic and interface
```

## Editing products

All products live in `js/products.js`. Each row looks like this:

```js
['CeraVe','Hydrating Cleanser','cleanser',12,'dn',1,['dehydration'],'Creamy, non-foaming wash…','ceramides hyaluronic'],
```

| Field | Meaning |
|---|---|
| brand | Brand name |
| name | Product name |
| category | `cleanser`, `acnecleanser`, `moist`, `spf`, `vitc`, `retinoid`, `bha`, `aha`, `azelaic`, `niacin`, `spots`, `hydra`, `barrier`, `eye`, `spot` |
| price | Approximate price in £ (price tier is worked out automatically: under £15, £15–£35, over £35) |
| skin types | `'a'` for all, or a mix of `d` dry, `o` oily, `c` combination, `n` normal |
| gentle | `1` if suitable for sensitive skin, `0` if not |
| concerns | Any of `acne`, `darkspots`, `aging`, `redness`, `dullness`, `texture`, `dehydration`, `darkcircles` |
| note | One-line description shown on the card |
| key ingredients | Words the “leave out” filter matches, e.g. `'salicylic bha niacinamide'` |

## Notes

- Prices are approximate UK retail and change often. Check before buying.
- This is general information, not medical advice. For painful, scarring or persistent skin problems, speak to your GP, a pharmacist or a dermatologist.
- The page uses Google Fonts (Young Serif and Bricolage Grotesque). Without an internet connection it falls back to system fonts.

## Licence

MIT. See [LICENSE](LICENSE).
