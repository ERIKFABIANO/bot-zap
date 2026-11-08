import { readFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { readPerfumeAsset } from './r2Asset.js';

const DATA = new URL('./data/', import.meta.url);
let catalogPromise;

export function normalize(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export async function loadCatalog() {
  if (!catalogPromise) {
    catalogPromise = (async () => {
      const [compressed, custom] = await Promise.all([
        readPerfumeAsset(new URL('catalog.json.gz', DATA)),
        readFile(new URL('custom.json', DATA), 'utf8')
      ]);
      const rows = JSON.parse(gunzipSync(compressed).toString('utf8'));
      const byId = new Map(rows.map(row => [String(row.id), row]));
      for (const row of JSON.parse(custom)) byId.set(String(row.id), row);
      return [...byId.values()].map(row => {
        const searchName = normalize(row.name);
        const searchBrand = normalize(row.brand);
        return { ...row, searchName, searchText: `${searchName} ${searchBrand}`,
          searchBrand, searchWords: [...new Set(`${searchName} ${searchBrand}`.split(' '))],
          nameWords: [...new Set(searchName.split(' '))] };
      });
    })().catch(error => { catalogPromise = undefined; throw error; });
  }
  return catalogPromise;
}

// Restricted Damerau-Levenshtein: also counts adjacent swapped letters as one typo.
function editDistance(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let previousPrevious;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(current[j - 1] + 1, previous[j] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        current[j] = Math.min(current[j], previousPrevious[j - 2] + 1);
      }
    }
    previousPrevious = previous;
    previous = current;
  }
  return previous[b.length];
}

function wordSimilarity(query, word) {
  if (query === word) return 1;
  // Short terms and numeric versions must match exactly to avoid unrelated perfumes.
  if (Math.min(query.length, word.length) < 3 || /\d/.test(query + word)) return 0;
  const length = Math.max(query.length, word.length);
  const limit = Math.min(2, Math.floor(length / 3));
  const distance = editDistance(query, word, limit);
  const typoScore = distance <= limit ? 1 - distance / length : 0;
  const prefixScore = word.startsWith(query) && query.length >= 3 && query.length / word.length >= .5
    ? .75 + .15 * query.length / word.length : 0;
  return Math.max(typoScore, prefixScore);
}

export async function searchPerfumes(query) {
  const text = normalize(query);
  if (!text) return [];
  const rows = await loadCatalog();
  if (/^#\d+$/.test(String(query).trim())) return rows.filter(row => String(row.id) === text);
  const tokens = [...new Set(text.split(' '))];
  const matches = rows.filter(row => tokens.every(token => row.searchWords.includes(token)));
  if (!matches.length && /^\d+$/.test(text)) return rows.filter(row => String(row.id) === text);
  // A unique exact name takes priority over its flankers (e.g. Sauvage vs Sauvage Elixir).
  const exact = matches.filter(row => row.searchName === text || row.searchText === text ||
    normalize(`${row.brand} ${row.name}`) === text);
  if (exact.length === 1) return exact;
  const byPopularity = (a, b) => Number(b.votes || 0) - Number(a.votes || 0) || a.name.localeCompare(b.name);
  if (matches.length) return (exact.length ? exact : matches).sort(byPopularity).slice(0, 8);

  const cache = new Map();
  const similarity = (token, word) => {
    const key = `${token}:${word}`;
    if (!cache.has(key)) cache.set(key, wordSimilarity(token, word));
    return cache.get(key);
  };
  const ranked = [];
  const orderedTokens = [...tokens].sort((a, b) => b.length - a.length);
  const compact = text.replace(/ /g, '');
  for (const row of rows) {
    const used = new Set(); let total = 0; let matchedNameWords = 0;
    // Each catalog word can explain only one query word.
    for (const token of orderedTokens) {
      let best = 0; let chosen;
      for (const word of row.searchWords) {
        if (used.has(word)) continue;
        const score = similarity(token, word);
        if (score > best) { best = score; chosen = word; }
      }
      if (best < .66) { total = 0; break; }
      total += best; used.add(chosen);
      if (row.nameWords.includes(chosen)) matchedNameWords++;
    }
    const coverage = matchedNameWords ? .78 + .22 * matchedNameWords / row.nameWords.length : 1;
    let score = total / tokens.length * coverage;
    // Also accept missing spaces: "bleudechanel" and "monarchorientica".
    if (compact.length >= 6) {
      for (const candidate of [row.searchName, row.searchText, `${row.searchBrand} ${row.searchName}`]) {
        const name = candidate.replace(/ /g, '');
        const distance = editDistance(compact, name, 2);
        if (distance <= 2) score = Math.max(score, 1 - distance / Math.max(compact.length, name.length));
      }
      // A complete perfume name plus a partial brand at a word boundary.
      // "monarchorientica" can omit the final brand word "Premium".
      const name = row.searchName.replace(/ /g, '');
      const brandWords = row.searchBrand.split(' ');
      if (brandWords.length > 1) {
        for (let i = 1; i < brandWords.length; i++) {
          if (compact === name + brandWords.slice(0, i).join('')) score = Math.max(score, .96);
        }
      }
    }
    if (score >= .5) ranked.push({ row, score });
  }
  ranked.sort((a, b) => b.score - a.score || byPopularity(a.row, b.row));
  if (!ranked.length) return [];
  // Send the card directly only when the best match is sufficiently clear.
  if (ranked[0].score >= .78 && (!ranked[1] || ranked[0].score - ranked[1].score >= .08)) return [ranked[0].row];
  return ranked.filter(item => item.score >= ranked[0].score - .12).slice(0, 8).map(item => item.row);
}
