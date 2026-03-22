import { NextResponse } from "next/server";

export async function GET() {
  const API_KEY = "056139274a69f40748feb325cef0b0e6";
  // Usamos el endpoint de Miami Open que ya probamos
  const url = `https://api.the-odds-api.com/v4/sports/tennis_atp_miami_open/odds/?apiKey=${API_KEY}&regions=eu&markets=h2h`;

  try {
    const response = await fetch(url, { next: { revalidate: 3600 } }); // Cache por 1 hora
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Error al obtener datos" }, { status: 500 });
  }
}