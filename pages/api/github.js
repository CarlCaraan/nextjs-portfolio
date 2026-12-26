import { getGithubData } from "../../lib/github";

const FRESH_MS = 60 * 1000;
let cached = { at: 0, data: null };

export default async function handler(req, res) {
  // Only the plain URL is cached by Vercel, so anything else could be used to
  // send extra traffic to GitHub.
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (req.url.includes("?")) {
    return res.status(400).json({ error: "This endpoint takes no parameters" });
  }

  try {
    if (Date.now() - cached.at > FRESH_MS) {
      cached = { data: await getGithubData(), at: Date.now() };
    }
    // Vercel refreshes this at most every 5 minutes, whatever the traffic.
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=86400"
    );
    res.status(200).json(cached.data);
  } catch (error) {
    console.error(error);
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: "GitHub is unavailable" });
  }
}
