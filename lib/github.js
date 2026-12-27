// Reads Carl's public GitHub profile data. No token needed: both pages are public.
export const GITHUB_USER = "CarlCaraan";

async function fetchText(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`GitHub responded ${res.status} for ${url}`);
  return res.text();
}

export function parseContributions(html) {
  const counts = {};
  for (const [, id, text] of html.matchAll(
    /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)</g
  )) {
    counts[id] = parseInt(text.replace(/,/g, ""), 10) || 0; // "No contributions" is 0
  }

  const days = [];
  for (const [cell] of html.matchAll(/<td[^>]*\bdata-date="[^>]*>/g)) {
    const attr = (name) => cell.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
    days.push({
      date: attr("data-date"),
      level: Number(attr("data-level")),
      count: counts[attr("id")] ?? 0,
    });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  // GitHub always sends about a year. Anything less means the page changed.
  if (days.length < 300) throw new Error("Unexpected contributions page");
  const total = days.reduce((sum, day) => sum + day.count, 0);
  if (!total && days.some((day) => day.level > 0)) {
    throw new Error("Contribution counts are missing");
  }
  return { total, days };
}

export function parseActivity(xml) {
  const events = [];
  for (const [entry] of xml.matchAll(/<entry>[\s\S]*?<\/entry>/g)) {
    const published = entry.match(/<published>([^<]+)</)?.[1];
    const type = entry.match(/<id>tag:github\.com,2008:(\w+)\//)?.[1];
    const repo = entry.match(
      /<link[^>]*href="https:\/\/github\.com\/[\w.-]+\/([\w.-]+)/
    )?.[1];
    const at = Date.parse(published?.replace(" UTC", "Z").replace(" ", "T"));
    if (type?.toLowerCase().startsWith("push") && repo && at) {
      events.push({ repo, at });
    }
  }
  events.sort((a, b) => b.at - a.at);

  // Merge back-to-back pushes to one repo on the same day into one line.
  const activity = [];
  for (const { repo, at } of events) {
    const last = activity[activity.length - 1];
    const day = new Date(at).toISOString().slice(0, 10);
    if (last && last.repo === repo && last.at.startsWith(day)) last.pushes += 1;
    else activity.push({ repo, at: new Date(at).toISOString(), pushes: 1 });
  }

  // Real repo names must never reach the browser, so send "Repo 1", "Repo 2" instead,
  // numbered in the order they appear.
  const shown = activity.slice(0, 4);
  const names = [...new Set(shown.map(({ repo }) => repo))];
  return shown.map((item) => ({
    ...item,
    repo: `Repo ${names.indexOf(item.repo) + 1}`,
  }));
}

export async function getGithubData() {
  const [calendar, feed] = await Promise.all([
    fetchText(`https://github.com/users/${GITHUB_USER}/contributions`),
    // The graph still works when only the feed is down.
    fetchText(`https://github.com/${GITHUB_USER}.atom`).catch(() => ""),
  ]);
  return {
    ...parseContributions(calendar),
    activity: parseActivity(feed),
    syncedAt: new Date().toISOString(),
  };
}
