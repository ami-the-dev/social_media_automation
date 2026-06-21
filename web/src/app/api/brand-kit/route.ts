import { NextRequest, NextResponse } from "next/server";
import { getBrandKit, saveBrandKit } from "@/lib/brand-kit";
import type { BrandKit } from "@/lib/types";

export async function GET() {
  const kit = getBrandKit();
  return NextResponse.json(kit);
}

export async function PUT(req: NextRequest) {
  try {
    const body: Partial<BrandKit> = await req.json();
    const updated = saveBrandKit(body);
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save brand kit" },
      { status: 500 }
    );
  }
}
