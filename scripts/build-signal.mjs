// Regenerates assets/signal.svg from live GitHub data.
//
// Run by .github/workflows/stats.yml on a schedule. Needs GITHUB_TOKEN in the
// environment — the Actions-provided token is enough for public profile data.
//
// The numbers on the card are therefore never typed by hand. If they are wrong,
// the API is wrong, and that is a better failure than a stale brag.

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const USER = process.env.GH_USER ?? 'sweetesty';
const TOKEN = process.env.GITHUB_TOKEN;
if (!TOKEN) {
  console.error('GITHUB_TOKEN is not set — refusing to write a card with no data.');
  process.exit(1);
}

// Every tile is ALL-TIME. GitHub's contributionsCollection defaults to a rolling
// 12 months, and a card that mixes a 12-month commit count with an all-time PR
// count is quietly comparing two different things. So we ask which years the
// account has activity in, then sum them.

async function gql(query, variables = {}) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `bearer ${TOKEN}`,
      'Content-Type': 'application/json',
      'User-Agent': `${USER}-profile-stats`,
    },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) {
    console.error(`GitHub API returned ${res.status}`);
    process.exit(1);
  }
  const body = await res.json();
  if (body.errors) {
    console.error('GraphQL errors:', JSON.stringify(body.errors));
    process.exit(1);
  }
  return body.data;
}

const base = await gql(
  `query($login:String!){
     user(login:$login){
       contributionsCollection { contributionYears }
       pullRequests(states: MERGED) { totalCount }
       repositoriesContributedTo(contributionTypes:[COMMIT, PULL_REQUEST]) { totalCount }
     }
   }`,
  { login: USER },
);

const years = base.user.contributionsCollection.contributionYears;

// One query per active year — the API caps a contributionsCollection window at 12 months.
let contributions = 0;
let commits = 0;
for (const y of years) {
  const d = await gql(
    `query($login:String!,$from:DateTime!,$to:DateTime!){
       user(login:$login){
         contributionsCollection(from:$from, to:$to){
           totalCommitContributions
           contributionCalendar { totalContributions }
         }
       }
     }`,
    { login: USER, from: `${y}-01-01T00:00:00Z`, to: `${y}-12-31T23:59:59Z` },
  );
  const c = d.user.contributionsCollection;
  contributions += c.contributionCalendar.totalContributions;
  commits += c.totalCommitContributions;
}

const stats = {
  contributions,
  mergedPRs: base.user.pullRequests.totalCount,
  commits,
  repos: base.user.repositoriesContributedTo.totalCount,
};

// Sanity floor: a zero means the query shape changed or the token lost scope.
// Writing zeroes onto the profile would be worse than failing loudly.
for (const [k, v] of Object.entries(stats)) {
  if (!Number.isFinite(v) || v <= 0) {
    console.error(`Refusing to write: ${k} came back as ${v}`);
    process.exit(1);
  }
}

const fmt = (n) => n.toLocaleString('en-GB');

// All four are all-time totals — see the comment above the queries.
const TILES = [
  { x: 34,  w: 196, value: fmt(stats.contributions), label: 'TOTAL CONTRIBUTIONS',       colour: '#6fcf97', grad: 't1' },
  { x: 248, w: 196, value: fmt(stats.mergedPRs),     label: 'MERGED PULL REQUESTS',      colour: '#5aa9e6', grad: 't2' },
  { x: 462, w: 196, value: fmt(stats.commits),       label: 'COMMITS AUTHORED',          colour: '#E8A33D', grad: 't3' },
  { x: 676, w: 190, value: fmt(stats.repos),         label: 'REPOSITORIES CONTRIBUTED TO', colour: '#a98cf0', grad: 't4' },
];

const FONT = 'Segoe UI, Inter, Helvetica, Arial, sans-serif';

const tile = (t, i) => {
  const begin = (0.3 + i * 0.12).toFixed(2);
  const barBegin = (0.5 + i * 0.12).toFixed(2);
  return `  <g opacity="0" transform="translate(0,10)">
    <animate attributeName="opacity" from="0" to="1" begin="${begin}s" dur="0.5s" fill="freeze"/>
    <animateTransform attributeName="transform" type="translate" from="0 10" to="0 0" begin="${begin}s" dur="0.5s" fill="freeze" calcMode="spline" keySplines="0.22 1 0.36 1" keyTimes="0;1"/>
    <rect x="${t.x}" y="80" width="${t.w}" height="82" rx="10" fill="#0c131b" stroke="#223243"/>
    <rect x="${t.x}" y="80" width="0" height="3" rx="1.5" fill="url(#${t.grad})">
      <animate attributeName="width" from="0" to="${t.w}" begin="${barBegin}s" dur="0.9s" fill="freeze"/>
    </rect>
    <text x="${t.x + 16}" y="124" font-family="${FONT}" font-size="30" font-weight="700" fill="${t.colour}">${t.value}</text>
    <text x="${t.x + 16}" y="146" font-family="${FONT}" font-size="11" fill="#8d9fae" letter-spacing="0.8">${t.label}</text>
  </g>`;
};

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="190" viewBox="0 0 900 190" role="img" aria-label="${stats.contributions} contributions in the last year, ${stats.mergedPRs} merged pull requests, ${stats.commits} commits, ${stats.repos} repositories contributed to.">
  <defs>
    <linearGradient id="card" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#101822"/>
      <stop offset="100%" stop-color="#16222e"/>
    </linearGradient>
    <linearGradient id="t1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2E7D52"/><stop offset="100%" stop-color="#6fcf97"/></linearGradient>
    <linearGradient id="t2" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2B5C8A"/><stop offset="100%" stop-color="#5aa9e6"/></linearGradient>
    <linearGradient id="t3" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#B8720E"/><stop offset="100%" stop-color="#E8A33D"/></linearGradient>
    <linearGradient id="t4" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#6a4bab"/><stop offset="100%" stop-color="#a98cf0"/></linearGradient>
  </defs>

  <rect width="900" height="190" rx="14" fill="url(#card)"/>
  <rect x="0.5" y="0.5" width="899" height="189" rx="13.5" fill="none" stroke="#223243" stroke-width="1"/>

  <text x="34" y="40" font-family="${FONT}" font-size="17" font-weight="700" fill="#e9eef2" opacity="0">Profile signal
    <animate attributeName="opacity" from="0" to="1" dur="0.5s" fill="freeze"/>
  </text>
  <text x="34" y="60" font-family="${FONT}" font-size="12.5" fill="#728594" opacity="0">Live from GitHub — every figure is on the profile below
    <animate attributeName="opacity" from="0" to="1" begin="0.2s" dur="0.6s" fill="freeze"/>
  </text>

${TILES.map(tile).join('\n\n')}
</svg>
`;

const out = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'signal.svg');
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, svg, 'utf8');

console.log('signal.svg written:', JSON.stringify(stats));
