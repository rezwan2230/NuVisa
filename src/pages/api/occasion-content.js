import { getAdminApiBase } from '@/utils/adminApiBase';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const params = new URLSearchParams();
    Object.entries(req.query || {}).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => params.append(key, String(item)));
        return;
      }

      if (value !== undefined) {
        params.append(key, String(value));
      }
    });

    const endpoint = params.toString() ? `?${params.toString()}` : '';
    const response = await fetch(`${getAdminApiBase()}/api/occasion-content${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Admin panel responded with status: ${response.status}`);
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    console.error('Error fetching occasion content:', error);
    return res.status(500).json({ error: 'Failed to fetch occasion content' });
  }
}