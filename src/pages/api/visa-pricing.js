export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const getFallbackPricing = () => ({
    success: true,
    data: {
      results: [],
    },
  });

  try {
    const { getAdminApiBase } = await import("@/utils/adminApiBase");
    const adminUrl = getAdminApiBase().replace(/\/+$/, "");
    const apiUrl = String(process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");
    const bases = [apiUrl, adminUrl].filter(Boolean);
    const paths = [
      "/visa_pricing",
      "/visa-pricing",
      "/api/visa_pricing",
      "/api/visa-pricing",
      "/api/public/visa_pricing",
      "/api/public/visa-pricing",
    ];
    const endpoints = bases.flatMap((base) => paths.map((path) => `${base}${path}`));

    let lastStatus = null;
    let lastError = "";
    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          lastStatus = response.status;
          continue;
        }

        const data = await response.json();
        return res.status(200).json(data);
      } catch (error) {
        lastError = error?.message || "Network error";
        // Try next endpoint
      }
    }

    console.warn("Visa pricing fallback used:", { status: lastStatus, details: lastError });
    return res.status(200).json(getFallbackPricing());
  } catch (error) {
    console.warn("Visa pricing fallback used:", error?.message || error);
    return res.status(200).json(getFallbackPricing());
  }
}
