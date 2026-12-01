// Redraws the score parts of README.md from progress.json.
// Usage: npm run readme
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const readmePath = join(root, 'README.md');
const progress = JSON.parse(readFileSync(join(root, 'progress.json'), 'utf-8'));

const days = Object.entries(progress).sort(([dayA], [dayB]) => dayA.localeCompare(dayB));
const maxStars = days.length * 2;
const totalStars = days.reduce((sum, [, { stars }]) => sum + Math.min(Math.max(stars, 0), 2), 0);
const clearedDays = days.filter(([, { stars }]) => stars >= 2).length;
const percent = Math.round((totalStars / maxStars) * 100);

const STATUS = ['🔒', '🩷', '💖'];

const badge = (label, message, color) =>
  `<img src="https://img.shields.io/badge/${encodeURIComponent(label)}-${encodeURIComponent(message)}-${color}?style=for-the-badge&labelColor=3A3A3A" />`;

const badges = [
  badge('PLAYER 1', 'ANDREA', 'D97BA6'),
  badge('★ STARS', `${totalStars}/${maxStars}`, 'F7CFE0'),
  badge('DAYS', `${clearedDays}/${days.length}`, '8D9A93'),
].join('\n');

// Puzzles unlock at midnight US Eastern (05:00 UTC).
const isUnlocked = (day) => Date.now() >= Date.UTC(2026, 11, Number(day), 5);

const levelRows = days.map(([day, { title, stars }]) => {
  const solutionPath = `day${day}/solution.js`;
  const puzzleName = title ? title.replaceAll('|', '\\|') : `Day ${Number(day)}`;
  const puzzle = isUnlocked(day) ? `[${puzzleName}](https://adventofcode.com/2026/day/${Number(day)})` : '_???_';
  const solution = existsSync(join(root, solutionPath)) ? `[\`day${day}\`](./${solutionPath})` : '—';
  return `| ${day} | ${puzzle} | ${STATUS[Math.min(stars, 2)] ?? STATUS[0]} | ${solution} |`;
});

const levels = ['| day | puzzle | ★ | solution |', '| :-: | :-: | :-: | :-: |', ...levelRows].join('\n');

const replaceBlock = (text, name, content) => {
  const pattern = new RegExp(`(<!-- ${name}:START -->)[\\s\\S]*?(<!-- ${name}:END -->)`);
  if (!pattern.test(text)) throw new Error(`README.md is missing the ${name} markers`);
  return text.replace(pattern, (_match, start, end) => `${start}\n${content}\n${end}`);
};

// Fixed-width so the console art stays aligned.
const scoreLine = `>>>  ★ ${String(totalStars).padStart(2, '0')}/${maxStars}   ${String(percent).padStart(3, '0')}%`;

let readme = readFileSync(readmePath, 'utf-8');
readme = replaceBlock(readme, 'SCORE-BADGES', badges);
readme = replaceBlock(readme, 'LEVELS', levels);
readme = readme.replace(/>>> {2}★ \d{2}\/\d{2} {3}\d{3}%/, scoreLine);
writeFileSync(readmePath, readme);

console.log(`♡ README updated: ${totalStars}/${maxStars} stars, ${clearedDays}/${days.length} days cleared`);
