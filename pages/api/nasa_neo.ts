import type { NextApiRequest, NextApiResponse } from 'next';

/** Debug endpoint: raw NEO count from NASA */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const startDate = new Date().toISOString().split('T')[0];
  const params = new URLSearchParams({ start_date: startDate, api_key: process.env.NASA_API_KEY || 'DEMO_KEY' });
  try {
    const response = await fetch(`https://api.nasa.gov/neo/rest/v1/feed?${params}`);
    if (!response.ok) throw new Error('NASA Neo failed');
    const data = await response.json();
    res.status(200).json({ count: data.element_count, days: 7 });
  } catch {
    res.status(500).json({ message: 'Failed to call NASA NeoWs' });
  }
}