import { readFile, writeFile } from 'node:fs/promises';

const DISCORD_ID = '693428744622309418';
const HISTORY_FILE = new URL('../history.json', import.meta.url);
const endpoint = `https://api.lanyard.rest/v1/users/${DISCORD_ID}`;

const response = await fetch(endpoint, { headers: { 'User-Agent': 'geennukubu-github-history/1.0' } });
if (!response.ok) throw new Error(`Lanyard API returned HTTP ${response.status}`);
const payload = await response.json();
if (!payload.success || !payload.data) throw new Error('Lanyard did not return a presence. Is this Discord user in the Lanyard server?');

let history = { spotify: [], games: [], updatedAt: null };
try {
  history = { ...history, ...JSON.parse(await readFile(HISTORY_FILE, 'utf8')) };
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

function prependUnique(list, item) {
  if (!item?.key) return list;
  if (list[0]?.key === item.key) return list;
  return [item, ...list.filter(old => old.key !== item.key)].slice(0, 5);
}

const data = payload.data;
if (data.listening_to_spotify && data.spotify) {
  const track = data.spotify;
  const title = track.song || track.track_name || 'Unknown track';
  const artist = track.artist || track.artist_name || 'Unknown artist';
  history.spotify = prependUnique(history.spotify, {
    key: String(track.track_id || `${title}|${artist}`),
    title,
    subtitle: artist,
    image: track.album_art_url || ''
  });
}

for (const activity of (data.activities || []).filter(item => item.type === 0)) {
  const title = activity.name || activity.details || 'Unknown game';
  const subtitle = activity.details && activity.details !== title
    ? activity.details
    : (activity.state || 'Played on Discord');
  const key = `${title}|${activity.application_id || ''}`;
  history.games = prependUnique(history.games, { key, title, subtitle });
}

history.updatedAt = new Date().toISOString();
await writeFile(HISTORY_FILE, `${JSON.stringify(history, null, 2)}\n`);
console.log(`Saved shared history: ${history.spotify.length} Spotify tracks, ${history.games.length} games.`);
