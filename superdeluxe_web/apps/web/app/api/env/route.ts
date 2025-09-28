import { NextResponse } from "next/server";

export async function GET() {
  // Safe subset only. Do not expose secrets.
  return NextResponse.json({
    nodeEnv: process.env.NODE_ENV || "development",
    appVersion: process.env.APP_VERSION || "0.1.0",
  });
}
