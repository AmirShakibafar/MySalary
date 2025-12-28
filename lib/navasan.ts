// lib/navasan.ts
export const REVALIDATE_TIME = 21600; // 6 Hours (4 calls per day)

export async function getDollarRate() {
  const API_KEY = process.env.NAVASAN_API_KEY;
  const url = `http://api.navasan.tech/latest/?api_key=${API_KEY}&item=usd_sell`;

  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE_TIME },
    });

    if (!res.ok) return null;

    const data = await res.json();
    return data.usd_sell ? Number(data.usd_sell.value) : null;
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
}
