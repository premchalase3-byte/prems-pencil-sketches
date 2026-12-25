import { NextResponse } from "next/server";
import { destroyAdminSession } from "@/lib/auth";
import { validateOrigin } from "@/lib/csrf";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const originError = validateOrigin(request);
  if (originError) return originError;

  await destroyAdminSession();
  return NextResponse.json({ success: true });
}
