# Andam

*Andam* is Telugu for "beauty". It is a working prototype of a makeup stylist for Indian skin tones: answer six questions about the occasion, your skin and your budget, and it builds one complete look with reasons, products, steps and lighting checks.

Designed by [Sriharsha Munnangi](https://www.linkedin.com/in/sriharsha97/).

> Independent portfolio concept. Not affiliated with or endorsed by Nykaa. Nothing can be bought here, and nothing here is medical advice.

## What it does

- Builds a look from six essential questions, then sharpens it with ten optional details.
- Scores 147 real products and picks the best set the budget allows. If a better product costs more, it says how much more.
- Uses what the shopper already owns first.
- Shows no product as safe when its ingredients could not be checked.
- Learns from feedback on the last look.

## How it is built

Plain HTML, CSS and JavaScript, with no framework and no server. All artwork is drawn in code. Answers are stored only in the visitor's own browser. Fonts load from Google Fonts.

| File | What it holds |
| --- | --- |
| `index.html` | Page shell and styles |
| `app.js` | Screens, navigation and interactions |
| `engine.js` | Rules, scoring and feedback |
| `data.js` | Every answer a shopper can choose |
| `catalogue.js` | Products, prices, the date each was read, and links |
| `art-*.js` | Faces, scenes and product drawings |
| `legacy.js`, `legacy.css` | The same app for older browsers, generated from the files above |
| `install.js`, `sw.js`, `manifest.webmanifest`, `icons/` | Home screen app and offline use |
| `tests/engine.test.js` | Random and grid tests of the engine |

## Run it

Open `index.html` in a browser. To test the engine:

```
cd tests && node engine.test.js
```

## Browsers

Built for phones, tablets and computers, upright or sideways. Checked in current Chrome, Firefox and WebKit (the engine family behind Safari), and in Firefox 85 (2021) and 68 (2019).

## Known limits

- Prices were read from Nykaa's public category pages between October and 31 December 2026, and will go out of date.
- Scores rest on what each product's listing name claims. Full ingredients and shade names are not included.
- Previews are drawings, not predictions of how someone will look.
- No shopper or makeup artist has tested the advice yet.
