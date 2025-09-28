import { NextResponse } from "next/server";

export async function GET() {
  // Prefer env to avoid reading files in serverless
  const version = process.env.APP_VERSION || "0.1.0";
  return NextResponse.json({ version });
}
