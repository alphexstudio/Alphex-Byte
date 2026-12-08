// Builds feed.xml from articles.js. Run after adding articles:
//   node make-feed.js https://your-website-address
const fs = require('fs'), vm = require('vm');
const site = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https?:\/\//.test(site)) { console.error('Usage: node make-feed.js https://your-website-address'); process.exit(1); }
const list = vm.runInNewContext(fs.readFileSync(__dirname + '/articles.js', 'utf8') + ';ARTICLES');
const esc = s => String(s || '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const slug = s => String(s).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const items = [...list].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30).map(a => {
  const url = esc(site + '/article.html?slug=' + encodeURIComponent(a.slug || slug(a.title)));
  return `<item><title>${esc(a.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(a.date + 'T00:00:00+05:30').toUTCString()}</pubDate><description>${esc(a.summary)}</description></item>`;
});
fs.writeFileSync(__dirname + '/feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>Alphex Byte</title><link>${esc(site)}</link><description>Daily tech news, gadget launches and AI articles.</description>
${items.join('\n')}
</channel></rss>
`);
console.log('feed.xml written with ' + items.length + ' stories');
