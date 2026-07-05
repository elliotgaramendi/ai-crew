import { NextResponse } from "next/server";

import { getContent } from "@/lib/content";

export function GET() {
  try {
    const content = getContent();

    return NextResponse.json(content, {
      headers: {
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
      },
    });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to load content",
      },
      {
        status: 500,
      },
    );
  }
}
