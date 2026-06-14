import { NextResponse, NextRequest } from "next/server";
import { verifyAccessToken } from "./lib/jwt";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("access_token")?.value;

  //   token nahi hai
  if (!token) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    await verifyAccessToken(token);
    return NextResponse.next();
  } catch (error) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

// Apply middleware only to protected routes
export const config = {
  matcher: ["/admin/:path*"],
};
