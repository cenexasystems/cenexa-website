import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { env, isSupabaseConfigured } from "@/lib/env";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!pathname.startsWith("/admin")) return NextResponse.next();

  // Forward the matched path to the shared admin layout so the public auth
  // screens can bypass its workspace guard without relying on client state.
  const forwardedHeaders = new Headers(request.headers);
  forwardedHeaders.set("x-cenexa-admin-path", pathname);
  const nextResponse = () => NextResponse.next({ request: { headers: forwardedHeaders } });

  if (pathname === "/admin/login" || pathname === "/admin/reset-password") {
    return nextResponse();
  }

  const applyAdminSecurityHeaders = (res: NextResponse) => {
    res.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");
    res.headers.set("Pragma", "no-cache");
    res.headers.set("Expires", "0");
    res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
    res.headers.set("X-Frame-Options", "DENY");
    res.headers.set("X-Content-Type-Options", "nosniff");
    return res;
  };

  if (isSupabaseConfigured()) {
    try {
      let response = nextResponse();

      const supabase = createServerClient(
        env.NEXT_PUBLIC_SUPABASE_URL!,
        env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
          cookies: {
            get(name: string) {
              return request.cookies.get(name)?.value;
            },
            set(name: string, value: string, options: CookieOptions) {
              request.cookies.set(name, value);
              response = nextResponse();
              response.cookies.set({ name, value, ...options });
            },
            remove(name: string, options: CookieOptions) {
              request.cookies.delete(name);
              response = nextResponse();
              response.cookies.set({ name, value: "", ...options, maxAge: 0 });
            },
          },
        }
      );

      // Middleware only needs to refresh/check that a session cookie exists.
      // The server admin layout performs the authoritative user and role check
      // before rendering any protected workspace content.
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session) return applyAdminSecurityHeaders(response);
    } catch {
      // Fall through to login redirect
    }
  }

  const loginUrl = new URL("/admin/login", request.url);
  loginUrl.searchParams.set("redirect", pathname);
  const redirectRes = NextResponse.redirect(loginUrl);
  return applyAdminSecurityHeaders(redirectRes);
}

export const config = {
  matcher: ["/admin/:path*"],
};
