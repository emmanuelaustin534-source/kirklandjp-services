import { NextResponse, type NextRequest } from "next/server";

/**
 * The /dev pages (the media guide) exist only while developing.
 * In production this returns a real 404 status before the page is ever rendered.
 */
export function proxy(request: NextRequest): NextResponse {
  void request;
  if (process.env.NODE_ENV === "production") {
    return new NextResponse("Not found", { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dev/:path*"],
};
