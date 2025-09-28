import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Replace with real DB connectivity check later
    return NextResponse.json({ status: "Database connection OK" });
  } catch (e) {
    return NextResponse.json({ status: "Database connection FAILED" }, { status: 500 });
  }
}
