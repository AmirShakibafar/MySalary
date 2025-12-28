export const REVALIDATE_TIME = 21600;

export async function getDollarRate() {
  const API_KEY = process.env.NAVASAN_API_KEY;

  if (!API_KEY) {
    console.error("🔴 API Key is missing!");
    return null;
  }

  const url = `http://api.navasan.tech/latest/?api_key=${API_KEY}&item=usd_sell`;

  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE_TIME },
    });

    if (!res.ok) throw new Error(`Navasan Status: ${res.status}`);

    const data = await res.json();
    return data.usd_sell ? Number(data.usd_sell.value) : null;
  } catch (error) {
    console.error("Navasan Error:", error);
    return null;
  }
}
