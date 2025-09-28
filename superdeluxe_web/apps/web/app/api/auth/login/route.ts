import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
    }
    const ok = email === "test@example.com" && password === "password123";
    if (!ok) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    return NextResponse.json({ message: "Login successful", token: "fake-jwt-token" });
  } catch (e) {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
