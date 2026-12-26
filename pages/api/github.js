import { getGithubData } from "../../lib/github";

export default async function handler(req, res) {
  try {
    const data = await getGithubData();
    // Vercel refreshes this at most every 5 minutes, whatever the traffic.
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=300, stale-while-revalidate=86400"
    );
    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.setHeader("Cache-Control", "no-store");
    res.status(502).json({ error: "GitHub is unavailable" });
  }
}
