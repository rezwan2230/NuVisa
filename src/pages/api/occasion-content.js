import { getAdminApiBase } from '@/utils/adminApiBase';

const DEFAULT_TIMEOUT_MS = 8000;

const getFallbackContent = () => ({ success: true, data: null });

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
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

    const response = await fetch(`${getAdminApiBase()}/api/occasion-content${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`Admin panel responded with status: ${response.status}`);
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error) {
    if (error?.name !== 'AbortError') {
      console.warn('Occasion content fallback used:', error?.message || error);
    }
    return res.status(200).json(getFallbackContent());
  }
}