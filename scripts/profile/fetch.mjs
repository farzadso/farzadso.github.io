// Refreshes the numbers and the avatar behind the profile cards.
//   node scripts/profile/fetch.mjs
// Run it when the counts drift. The build never reaches the network itself,
// so an offline or CI build still works from what is committed here.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const LOGIN = 'farzadso';
const headers = { 'User-Agent': 'static-site-build', Accept: 'application/vnd.github+json' };

const res = await fetch(`https://api.github.com/users/${LOGIN}`, { headers });
if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
const user = await res.json();

const avatar = await fetch(`${user.avatar_url}&s=200`, { headers });
if (!avatar.ok) throw new Error(`Avatar returned ${avatar.status}`);
await writeFile(
  join(root, 'public', 'assets', 'profile', 'avatar.png'),
  Buffer.from(await avatar.arrayBuffer()),
);

await writeFile(
  join(root, 'src', 'data', 'github.json'),
  JSON.stringify(
    {
      login: user.login,
      repos: user.public_repos,
      followers: user.followers,
      checked: new Date().toISOString().slice(0, 10),
    },
    null,
    2,
  ) + '\n',
);

console.log(`Wrote avatar and github.json (${user.followers} followers, ${user.public_repos} repos)`);
