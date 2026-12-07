import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    service: "BELO TRUSTOPS",
    status: "retired",
    message: "La ejecución financiera no forma parte del alcance de TrustOps. Usá /api/evidence/demo para generar una prueba local.",
  }, { status: 410 });
}

export async function POST() {
  return NextResponse.json({
    error: "Financial execution is disabled. BELO TRUSTOPS only provides operational intelligence and verifiable evidence in this prototype.",
    realFundsMoved: false,
  }, { status: 410 });
}
