import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q");
  if (!q) {
    return NextResponse.json({ url: null }, { status: 400 });
  }

  const clientId = process.env.UNSPLASH_ACCESS_KEY;
  if (!clientId) {
    return NextResponse.json({ url: null }, { status: 500 });
  }

  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&per_page=1&client_id=${clientId}`
    );
    if (!res.ok) throw new Error("Unsplash request failed");

    const data = await res.json();
    const results = data.results ?? [];
    if (results.length === 0) {
      return NextResponse.json({ url: null });
    }

    const url = `${results[0].urls.raw}&w=400&h=400&fit=crop`;
    return NextResponse.json({ url });
  } catch {
    return NextResponse.json({ url: null });
  }
}
