// api/instagram.js
export default async function handler(req, res) {
  // Pulls key from Vercel's Environment Variables
  const apiKey = process.env.FEEDFRAMER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: "Server API key missing" });
  }

  try {
    const response = await fetch(`https://feedframer.com/api/v1/me?api_key=${apiKey}`);
    const data = await response.json();

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
    return res.status(200).json(data);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch Instagram feed" });
  }
}