#!/usr/bin/env node
// Shows which helper tools are present and which installed skills match the given words.
// Read-only: starts no programs, uses no network, writes nothing.
// Usage: node local-skills.mjs [words...]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const MAX_RESULTS = 12;
const home = os.homedir();
const roots = [
  path.resolve('.claude/skills'),
  path.resolve('.agents/skills'),
  path.join(home, '.claude/skills'),
  path.join(home, '.agents/skills'),
];

// Reads one top-level value, including folded (>), literal (|) and wrapped text.
function field(frontmatter, key) {
  const lines = frontmatter.split(/\r?\n/);
  const start = lines.findIndex((l) => l.startsWith(`${key}:`));
  if (start < 0) return '';
  const parts = [lines[start].slice(key.length + 1).trim().replace(/^[>|][+-]?$/, '')];
  for (let i = start + 1; i < lines.length && (/^\s/.test(lines[i]) || !lines[i]); i++) parts.push(lines[i].trim());
  return parts.join(' ').replace(/\s+/g, ' ').trim().replace(/^(["'])(.*)\1$/, '$2');
}

const skills = new Map();
for (const root of roots) {
  let names = [];
  try { names = fs.readdirSync(root); } catch { continue; }
  for (const dir of names) {
    let text;
    try { text = fs.readFileSync(path.join(root, dir, 'SKILL.md'), 'utf8'); } catch { continue; }
    const frontmatter = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const name = field(frontmatter, 'name') || dir;
    if (!skills.has(name)) skills.set(name, { name, folder: path.join(root, dir), description: field(frontmatter, 'description') });
  }
}

const binDirs = [...(process.env.PATH ?? '').split(path.delimiter), path.join(home, '.local/bin')];
const onPath = (tool) => binDirs.some((d) => d && ['', '.exe', '.cmd'].some((ext) => fs.existsSync(path.join(d, tool + ext))));

console.log('Tools');
for (const tool of ['git', 'npx', 'uv', 'skillspector']) console.log(`  ${tool}: ${onPath(tool) ? 'found' : 'not on PATH'}`);
console.log(`  find-skills: ${skills.has('find-skills') ? 'found' : 'missing'}`);

const words = process.argv.slice(2).flatMap((w) => w.toLowerCase().split(/[^\p{L}\p{N}]+/u)).filter(Boolean);
if (!words.length) {
  console.log(`\n${skills.size} installed skills\n  ${[...skills.keys()].sort().join(', ')}`);
} else {
  const starts = (text, word) => text.toLowerCase().split(/[^\p{L}\p{N}]+/u).some((t) => t.startsWith(word));
  const matches = [...skills.values()]
    .filter((s) => s.name !== 'rule-1')
    .map((s) => ({ ...s, score: words.reduce((n, w) => n + (starts(s.name, w) ? 3 : 0) + (starts(s.description, w) ? 1 : 0), 0) }))
    .filter((s) => s.score)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  console.log(`\n${matches.length} of ${skills.size} installed skills match: ${words.join(', ')}`);
  for (const s of matches.slice(0, MAX_RESULTS)) console.log(`\n${s.name}\n  ${s.folder}\n  ${s.description}`);
  if (matches.length > MAX_RESULTS) console.log(`\n${matches.length - MAX_RESULTS} weaker matches not shown: ${matches.slice(MAX_RESULTS).map((s) => s.name).join(', ')}`);
}
