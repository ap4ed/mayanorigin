// Pings IndexNow (Bing, Yandex, Seznam, Naver; feeds ChatGPT search + DuckDuckGo)
// with every URL in the live sitemap, or only the URLs passed as arguments.
//
//   npm run indexnow                                         -> all sitemap URLs
//   npm run indexnow -- https://mayanorigin.com/blog/x/      -> just those URLs
//
// Run it after a deploy has finished, since the key file must be live.

const HOST = 'mayanorigin.com';
const KEY = 'a922236301d30c6a62b2f25c40b2f9a0'; // matches public/<KEY>.txt

async function sitemapUrls() {
  const index = await (await fetch(`https://${HOST}/sitemap-index.xml`)).text();
  const maps = [...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const urls = [];
  for (const map of maps) {
    const xml = await (await fetch(map)).text();
    urls.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  }
  return urls;
}

const urlList = process.argv.length > 2 ? process.argv.slice(2) : await sitemapUrls();

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
});

console.log(`Submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`);
if (res.status >= 300) console.log(await res.text());
