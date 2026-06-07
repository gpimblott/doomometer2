import type { NextApiRequest, NextApiResponse } from 'next';

interface USGSResponse { count: number }

/** Debug endpoint: raw earthquake count from USGS */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const numDays = 7;
  const starttime = new Date(Date.now() - numDays * 86400000).toISOString();
  const params = new URLSearchParams({ format: 'geojson', starttime, endtime: new Date().toISOString() });
  try {
    const response = await fetch(`https://earthquake.usgs.gov/fdsnws/event/1/count?${params}`);
    if (!response.ok) throw new Error('USGS failed');
    const data: USGSResponse = await response.json();
    res.status(200).json({ count: data.count, days: numDays });
  } catch {
    res.status(500).json({ message: 'Failed to fetch earthquake count' });
  }
}