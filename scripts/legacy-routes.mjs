import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
const programSource = readFileSync('src/programs.ts','utf8');
const programSlugs = [...programSource.matchAll(/slug:\s*'([^']+)'/g)].map(match => match[1]);
const routes = new Map([
  ['programs', 'programs'],
  ['about', 'about'],
  ['contact', 'contact'],
  ['admissions', 'admissions'],
  ['student-services', 'student-services'],
  ['partnerships', 'partnerships'],
  ['policies', 'policies'],
  ['policies/sexual-violence-and-harassment', 'policy/sexual-violence-and-harassment'],
  ...programSlugs.map(slug => ['programs/' + slug, 'program/' + slug]),
]);
for (const [path, route] of routes) {
  const target = '../'.repeat(path.split('/').length) + '#' + route;
  const filename = join('docs', path, 'index.html');
  mkdirSync(dirname(filename), { recursive:true });
  writeFileSync(filename, `<!doctype html><html lang="en-CA"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Mississauga College of Technology</title><meta http-equiv="refresh" content="0; url=${target}"></head><body><p><a href="${target}">Continue to Mississauga College of Technology</a></p></body></html>\n`);
}
writeFileSync('docs/.nojekyll','');
console.log('Created '+routes.size+' legacy route redirects.');
