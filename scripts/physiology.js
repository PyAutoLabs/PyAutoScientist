// The Physiology cards: processes that work across organs, never organs
// themselves, so they are read from their own page's activity.json and stay out
// of every organ status, badge and count.
const FEED_OLD_HOURS = 24;
function processRows(feed, now = Date.now()) {
  // null: this is not a feed the card may present.
  if (!feed || feed.schema_version !== 1 || feed.status !== 'read' || !oneLine(feed.headline)) return null;
  const rows = [{ label: 'Your decision', text: feed.headline }];
  const run = feed.running, seen = run ? utcTime(run.as_of) : NaN;
  const end = run ? utcTime(run.planned_end) : NaN;
  if (run && run.state === 'running' && now < seen + feed.live_for_minutes * 60000 && !(now >= end))
    // Also true of a paused shift, which the feed does not tell apart.
    rows.push({ label: 'Now', text: 'A shift is in progress' });
  const last = feed.latest;
  if (last && oneLine(last.summary)) rows.push({ label: 'Last shift', text: last.summary });
  if (last && Number.isInteger(last.put_off) && last.put_off > 0)
    rows.push({ label: 'Waiting', text: last.put_off + ' findings put off' });
  return rows;
}
function processNote(feed, now = Date.now()) {
  const built = utcTime(feed.generated);
  if (!Number.isFinite(built) || built > now + 300000) return { text: 'Age unknown', old: true };
  return { text: 'Updated ' + age(feed.generated), old: now - built > FEED_OLD_HOURS * 3600000 };
}

function processBadge(feed, rows, old) {
  if (old) return 'Not verified';
  if (feed.decisions) return 'Needs attention';
  if (feed.unchecked) return 'Review';
  return rows.some(row => row.label === 'Now') ? 'In progress' : '';
}

// ---- browser startup ----
async function refreshProcess(item) {
  const card = document.getElementById('process-' + item.key);
  const list = card.querySelector('dl'), stamp = card.querySelector('[data-freshness]');
  const badge = card.querySelector('.organ-status');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  let feed = null, rows = null;
  try {
    const response = await fetch(item.url + 'activity.json?t=' + Date.now(), { cache: 'no-store', signal: controller.signal });
    if (response.ok) { feed = await response.json(); rows = processRows(feed); }
  } catch (_) { /* shown as unavailable below */ } finally { clearTimeout(timeout); }
  if (!rows) {
    // Plain text: the card's one link, below, must keep keyboard focus.
    list.innerHTML = '<div class="summary-row"><dt>Evidence</dt><dd>Unavailable</dd></div>';
    stamp.textContent = 'No verified evidence'; badge.textContent = 'Unavailable';
    return;
  }
  const note = processNote(feed);
  list.innerHTML = rows.map(row => `<div class="summary-row"><dt>${esc(row.label)}</dt><dd>${esc(row.text)}</dd></div>`).join('');
  stamp.textContent = note.text;
  badge.textContent = processBadge(feed, rows, note.old);
}
const processes = snapshot.physiology || [];
const refreshProcesses = () => processes.forEach(refreshProcess);
if (processes.length) {
  refreshProcesses();
  setInterval(refreshProcesses, 60000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshProcesses(); });
}
