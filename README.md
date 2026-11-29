# Color Scheme Generator

A small web app that turns one color into a full five-color palette. Pick a seed color, choose a scheme mode, and the app fetches a matching palette from [The Color API](https://www.thecolorapi.com/).

**Live demo:** [color-scheme-picker-alex.netlify.app](https://color-scheme-picker-alex.netlify.app/)

## Features

- Choose any seed color with the native color picker
- 7 scheme modes: Monochrome, Monochrome Dark, Monochrome Light, Analogic, Complement, Analogic Complement, Triad
- Shows 5 colors with their hex codes
- **Click a hex code to copy it** to the clipboard, with a short "Copied!" confirmation
- Loads a default palette as soon as the page opens
- Responsive down to 320px screens, with no horizontal scrolling
- Form controls have `aria-label`s for screen reader users

## Built with

- HTML5
- CSS3 (Flexbox, `rem` units)
- Vanilla JavaScript (`fetch`, Promises, `map()`, template literals, event delegation)
- [The Color API](https://www.thecolorapi.com/docs) — `/scheme` endpoint
- Clipboard API (`navigator.clipboard.writeText`)
- Google Fonts (Inter)
- Deployed on Netlify

## How it works

1. The app reads the seed color and the selected mode from the form.
2. It removes the `#` from the hex value, because `#` has a special meaning in URLs.
3. It sends a request to `https://www.thecolorapi.com/scheme` with the query parameters `hex`, `mode` and `count=5`.
4. It uses `map()` over `data.colors` to build the HTML for each color, then renders it with `join("")`.
5. Each hex code stores its value in a `data-color` attribute. One click listener on `document` checks `e.target.dataset.color` and copies that value.

## What I learned

- **Query parameters:** building an API URL with template literals, and why `#` has to be removed from a hex value before it goes into a URL.
- **Promises:** `fetch()` resolves with a Response that has to be unpacked with `.json()`. `clipboard.writeText()` resolves with nothing, so its `.then()` callback takes no parameter: `() =>`.
- **Event delegation:** one listener on `document` plus `data-*` attributes works for any number of elements, even ones rendered later by JavaScript.
- **Parameters vs arguments:** a parameter is the placeholder name in the function declaration; an argument is the real value passed in when the function is called.
- **`setTimeout`:** showing "Copied!" now and restoring the hex code after one second.
- **Flexbox sizing:** fixed widths break on small screens. Five bars at 110px each are 550px wide, which is wider than a 375px phone. Replacing the fixed width with `flex: 1` on the children let the container share the space equally.
- **`rem` is not responsive:** `rem` follows the root font size, not the screen width. It helps accessibility (users who enlarge their font) but does not make a layout adapt to the screen.
- **Fallback fonts:** a web font has to be loaded (Google Fonts `<link>`), and a generic family like `sans-serif` is the backup if it fails.
- **Testing on real widths:** checking the layout in DevTools at 320px and 375px instead of trusting my own screen.

## Run locally

```bash
git clone https://github.com/AlexEmeretlis/color-scheme-generator.git
cd color-scheme-generator
```

Open `index.html` with the VS Code **Live Server** extension. The Clipboard API only works on `https://` or `localhost`, so opening the file directly may block copying.

## Next steps

- [ ] Show an error message if the API request fails
- [ ] Make the color bars clickable for copying too, not only the hex codes

## Credits

- Design: [Scrimba](https://scrimba.com/) Frontend Developer Path, solo project
- Color data: [The Color API](https://www.thecolorapi.com/)
- Mentoring and code reviews: Claude (Anthropic). I wrote the code myself with guidance; the "Copied!" feedback snippet was provided on request and explained line by line.

## Author

**Alex** — aspiring full-stack developer with a background in crypto trading, focused on fintech.
[GitHub](https://github.com/AlexEmeretlis)