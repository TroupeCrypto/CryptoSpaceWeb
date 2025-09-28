import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "Troupe API",
    endpoints: [
      "/api/auth/login",
      "/api/auth/logout",
      "/api/auth/register",
      "/api/users",
      "/api/dbtest",
      "/api/status",
      "/api/echo",
      "/api/time",
      "/api/version",
      "/api/env"
    ],
  });
}
