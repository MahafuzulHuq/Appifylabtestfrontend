import { NextRequest, NextResponse } from "next/server";
export async function middleware(req: NextRequest) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const { pathname } = req.nextUrl;  

  if (
    pathname.startsWith("/_next") || 
    pathname.startsWith("/static") ||
    pathname.includes(".")  
  ) {
    return NextResponse.next();
  }
 
  const cookie = req.cookies.getAll()
    .map(c => `${c.name}=${c.value}`)
    .join("; ");
 
  const isLoginPage = pathname === "/login";

  try {
    const res = await fetch(`${apiUrl}/api/auth/me`, {
      headers: { cookie }, 
    });
 
    if (res.ok) { 
      if (isLoginPage) {
        return NextResponse.redirect(new URL("/feed", req.url));
      }
      return NextResponse.next();
    }

    if (!res.ok && !isLoginPage) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

  } catch (err) { 
    if (!isLoginPage) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}
 
export const config = { matcher: ["/feed", "/login", "/profile/:path*", "/settings/:path*"]};
 