import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // For now, allow all admin requests through
  // Auth is checked in the page/layout components
  if (pathname.startsWith("/admin")) {
    // Check if there's a session cookie
    const sessionCookie = request.cookies.get("next-auth.session-token") || 
                         request.cookies.get("__Secure-next-auth.session-token");
    
    if (!sessionCookie && pathname !== "/admin/login") {
      return NextResponse.redirect(new URL("/admin/login", request.nextUrl));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
