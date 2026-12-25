// Fake Bing Webmaster API for testing the Indexing Report without a real key.
//   node scripts/mock-bing.mjs 3199
// Then run the app with BING_WEBMASTER_API_KEY=test and
// BING_API_BASE=http://localhost:3199/webmaster/api.svc/json
import http from 'node:http';

const port = Number(process.argv[2]) || 3199;
const day = 86400000;
const date = (ms) => `/Date(${ms}-0700)/`;
const EMPTY = '/Date(-62135568000000-0800)/';
const now = Date.now();
const submitted = [];
let infoCalls = 0;

/** The URL decides what Bing "knows", so every status can be tested. */
function urlInfo(url) {
  const n = url.length % 6;
  if (n === 0) return { fault: { ErrorCode: 11, Message: 'ERROR!!! NotFound' } };
  if (n === 1) return { Url: null, IsPage: false, HttpStatus: 0, DocumentSize: 0, AnchorCount: 0, DiscoveryDate: EMPTY, LastCrawledDate: EMPTY };
  if (n === 2) return { Url: url, IsPage: true, HttpStatus: 0, DocumentSize: 0, AnchorCount: 1, DiscoveryDate: date(now - 9 * day), LastCrawledDate: EMPTY };
  if (n === 3) return { Url: url, IsPage: true, HttpStatus: 404, DocumentSize: 0, AnchorCount: 1, DiscoveryDate: date(now - 90 * day), LastCrawledDate: date(now - 5 * day) };
  return { Url: url, IsPage: true, HttpStatus: 200, DocumentSize: 48213, AnchorCount: 7, DiscoveryDate: date(now - 80 * day), LastCrawledDate: date(now - 2 * day) };
}

/** Pages Bing has shown in search. The homepage is reported on both hosts, like the real API does. */
const PAGE_STATS = [
  { Query: 'https://www.studydex.io/', Impressions: 300, Clicks: 10, Date: date(now) },
  { Query: 'https://studydex.io/', Impressions: 40, Clicks: 2, Date: date(now - day) },
  { Query: 'https://studydex.io/blog', Impressions: 25, Clicks: 1, Date: date(now) },
];

http
  .createServer((req, res) => {
    let raw = '';
    req.on('data', (c) => (raw += c));
    req.on('end', () => {
      const u = new URL(req.url, 'http://x');
      const method = u.pathname.split('/').pop();
      const url = u.searchParams.get('url') || '';
      const send = (status, body) => {
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(body));
      };
      if (u.searchParams.get('apikey') !== 'test') return send(400, { ErrorCode: 3, Message: 'ERROR!!! InvalidApiKey' });
      if (method === 'GetUrlInfo') {
        // The real API allows about 10 calls a minute: every 7th call is refused, like Bing does.
        if (++infoCalls % 7 === 0) return send(400, { ErrorCode: 4, Message: 'ERROR!!! Throttle(User)' });
        const info = urlInfo(url);
        return info.fault ? send(400, info.fault) : send(200, { d: info });
      }
      if (method === 'GetPageStats') return send(200, { d: PAGE_STATS });
      if (method === 'GetUrlSubmissionQuota') return send(200, { d: { DailyQuota: 100, MonthlyQuota: 2800 } });
      if (method === 'SubmitUrl' || method === 'SubmitUrlBatch') {
        submitted.push(JSON.parse(raw || '{}'));
        console.log(method, raw.slice(0, 120));
        return send(200, { d: null });
      }
      if (method === 'GetUserSites') return send(200, { d: [{ Url: 'https://studydex.io/', IsVerified: true }] });
      if (method === 'GetFeeds') return send(200, { d: [{ Url: 'https://studydex.io/sitemap.xml', Status: 'Success', UrlCount: 818 }] });
      return send(200, { d: [] });
    });
  })
  .listen(port, () => console.log(`mock bing on ${port}`));
