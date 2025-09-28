import { NextResponse } from "next/server";

const MOCK = [
  { id: 1, email: "test@example.com" },
  { id: 2, email: "ziggy@troupeinc.com" },
];

export async function GET() {
  return NextResponse.json({ users: MOCK });
}

export async function POST(req: Request) {
  const { email } = await req.json();
  const user = { id: Date.now(), email };
  return NextResponse.json({ message: "User added", user });
}
