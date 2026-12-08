# Alphex Byte

Static site: no build step. Hosted on Vercel, code on GitHub.

| File | What it is |
|---|---|
| `index.html` | Homepage |
| `article.html` | The page every story opens in (one template for all stories) |
| `articles.js` | The list of stories. **The file you edit every day.** |
| `articles/<slug>.html` | The full text of one story (body only) |
| `images/<slug>/…` | Images for that story |
| `site.css`, `site.js` | Shared design and code. Not part of daily work. |

## Add a story
1. Add a block to `articles.js` (copy an existing one, give it a unique `slug`).
2. Copy `articles/_template.html` to `articles/<slug>.html` and write the story.
3. Put images in `images/<slug>/` (cover 1600x900, lowercase file names, no spaces).
4. Commit and push to GitHub. Vercel publishes it automatically in about 30 seconds.

Preview locally: run `npx serve` (or `python3 -m http.server`) in this folder and open the address it prints.
Do not double-click the HTML files: browsers block loading story files that way.
