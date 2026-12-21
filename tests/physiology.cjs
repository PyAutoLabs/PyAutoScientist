const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, '../scripts', name), 'utf8').split('// ---- browser startup ----')[0];
const ctx = vm.createContext({URL, Date});
vm.runInContext(read('overview.js') + read('physiology.js'), ctx);
const at = iso => Date.parse(iso);
const now = at('2026-12-21T16:00:00Z');
const feed = (extra = {}) => ({schema_version:1,status:'read',generated:'2026-12-21T15:00:00Z',live_for_minutes:60,
 headline:'One change needs your review',decisions:1,running:null,
 latest:{summary:'One fix merged.',put_off:178},...extra});
const labels = (f, when = now) => (ctx.processRows(f, when) || []).map(r => r.label).join();
test('decision first, then the last shift and what waits', () => assert.equal(labels(feed()), 'Your decision,Last shift,Waiting'));
test('a running shift needs a recent sign of life', () => {
 const run = (as_of, planned_end, state = 'running') => feed({running:{state,as_of,planned_end}});
 assert.match(labels(run('2026-12-21T15:30:00Z','2026-12-21T18:00:00Z')), /Now/);
 assert.doesNotMatch(labels(run('2026-12-21T14:59:00Z','2026-12-21T18:00:00Z')), /Now/);
 assert.doesNotMatch(labels(run('2026-12-21T15:30:00Z','2026-12-21T15:59:00Z')), /Now/);
 assert.doesNotMatch(labels(run('2026-12-21T15:30:00Z','2026-12-21T18:00:00Z','unconfirmed')), /Now/);
 assert.doesNotMatch(labels(run(null,null)), /Now/);
});
test('unread, unknown or malformed feeds are not presented', () => {
 for (const bad of [null, [], {}, feed({status:'unread'}), feed({schema_version:2}), feed({headline:''})])
  assert.equal(ctx.processRows(bad, now), null);
});
test('an old or undated page is marked', () => {
 assert.equal(ctx.processNote(feed(), now).old, false);
 assert.equal(ctx.processNote(feed({generated:'2026-12-20T15:00:00Z'}), now).old, true);
 assert.equal(ctx.processNote(feed({generated:'2027-01-01T00:00:00Z'}), now).old, true);
 assert.equal(ctx.processNote(feed({generated:null}), now).old, true);
});
test('the badge puts trust first, then what needs you, then progress', () => {
 const rows = [{label:'Now'}];
 assert.equal(ctx.processBadge(feed(), rows, true), 'Not verified');
 assert.equal(ctx.processBadge(feed(), rows, false), 'Needs attention');
 assert.equal(ctx.processBadge(feed({decisions:0,unchecked:3}), rows, false), 'Review');
 assert.equal(ctx.processBadge(feed({decisions:0}), rows, false), 'In progress');
 assert.equal(ctx.processBadge(feed({decisions:0}), [], false), '');
});
