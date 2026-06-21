import { NextRequest, NextResponse } from "next/server";
import { generateImage, getImageDimensions } from "@/lib/image-generator";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const hook = searchParams.get("hook") || "Untitled";
  const platform = searchParams.get("platform") || "linkedin";
  const caption = searchParams.get("caption") || undefined;

  try {
    const buffer = await generateImage({ hook, platform, caption });
    const dims = getImageDimensions(platform);

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "image/png",
        "Content-Length": buffer.length.toString(),
        "Content-Disposition": `inline; filename="${platform}-post.png"`,
        "Cache-Control": "public, max-age=3600",
        "X-Image-Width": dims.width.toString(),
        "X-Image-Height": dims.height.toString(),
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Image generation failed" },
      { status: 500 }
    );
  }
}
