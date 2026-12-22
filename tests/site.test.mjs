import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
const source=readFileSync('src/College.tsx','utf8');
const programs=readFileSync('src/programs.ts','utf8');
const html=readFileSync('index.html','utf8');
test('public site contains no review-only interface or fake submissions',()=>{
  assert.doesNotMatch(source,/prototype|demo enquiry|sample name|design review|simulated enquiry/i);
  assert.match(source,/© \{new Date\(\).getFullYear\(\)\} Mississauga College of Technology/);
  assert.doesNotMatch(html,/noindex/i);
  assert.match(source,/mailto:info@mississaugacollege\.com/);
  assert.match(source,/tel:\+19052328626/);
});
test('all 15 program slugs and local photographs are present',()=>{
  const slugs=[...programs.matchAll(/slug:\s*'([^']+)'/g)].map(m=>m[1]);
  assert.equal(slugs.length,15);assert.equal(new Set(slugs).size,15);
  for(const match of programs.matchAll(/asset\('([^']+)'\)/g)) assert.ok(existsSync('public/media/'+match[1]),match[1]);
  assert.ok(existsSync('public/media/college-crest.png'));
});
test('the published policy remains accessible after domain switch',()=>{
  const content=readFileSync('src/sexual-violence-policy.html','utf8');
  assert.match(content,/1\. Policy Statement/);assert.match(content,/StudentComplaint@mississaugacollege\.com/);
  assert.match(content,/14\. Roles and Responsibilities/);
  assert.match(source,/#policy\/sexual-violence-and-harassment/);
});
test('built site provides static artifacts and legacy routes',()=>{
  assert.ok(existsSync('docs/index.html'));assert.ok(existsSync('docs/.nojekyll'));
  assert.ok(readdirSync('docs/assets').some(name=>name.endsWith('.js')));
  for (const m of programs.matchAll(/slug:\s*'([^']+)'/g)) assert.ok(existsSync('docs/programs/'+m[1]+'/index.html'));
  assert.ok(existsSync('docs/policies/sexual-violence-and-harassment/index.html'));
});
test('original college content is preserved with zero omissions',()=>{
  const all=source+programs;
  for(const phrase of ['Ontario Career Colleges Act, 2005','Certified Ontario Career College by the Ontario Ministry of Education','Ontario PSW Registry-eligible','Embedded in Mississauga','Adult learners, treated as colleagues','Catalogue · Phase I · 2026','Full Name*','Email Address*','Programme of Interest','Your Message','Send Enquiry','General Enquiry','one business day','9:00 am to 6:00 pm','Saturday · by appointment','The College, in figures','promises modest']) assert.ok(all.includes(phrase),phrase);
  assert.doesNotMatch(all,/1 programs|admissions advisor|Personalised learning|portfolio-oriented/);
});
