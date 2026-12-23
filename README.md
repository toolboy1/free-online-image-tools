# Free Online Image Tools

Free browser tools for creators and students. No sign-up, and image files are processed locally in the browser — they are never uploaded to a server.

**Live demo:** https://toolboy1.github.io/free-online-image-tools/

## Tools

- **Image Compressor** — reduce JPG/WebP file size with a quality slider
- **PNG / JPG Converter** — convert between PNG, JPG and WebP
- **Image Resizer** — exact sizes with presets, including 1280×720 YouTube thumbnails
- **QR Code Generator** — turn any link or text into a downloadable PNG QR code
- **Word Counter** — words, characters, sentences, paragraphs and reading time

## Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

This is a plain static site (HTML/CSS/JavaScript), so it works on GitHub Pages, Cloudflare Pages, Netlify or any static host.

1. Push this folder to a public GitHub repository, for example `free-online-image-tools`.
2. Add repository topics such as `image-compressor`, `free-tools`, `qr-code-generator`, `word-counter`, `javascript`.
3. Deploy the same repository with GitHub Pages for testing, or connect it to Cloudflare Pages with your own domain for the public site.
4. Put the live site link at the top of this README and in the repository's **About → Website** field.

## Advertising (Adsterra)

Ad placeholders are marked in every page with this comment:

```html
<!-- ADSTERRA: paste ONE banner/native ad code inside the div below when approved. -->
<div class="ad-slot" aria-label="Advertisement"></div>
```

After your domain is approved in Adsterra, paste **one** banner or native ad code inside that div. Start with banner/native only — popunders make tool users leave and hurt trust. Never click your own ads, buy traffic, or use bots/incentivized traffic; that can get the account banned and earnings withheld.

## Privacy

Image processing and word counting happen locally in the visitor's browser. See `privacy.html` on the site. Update the contact line in `privacy.html` before launch.

## License

MIT — see `LICENSE`.
