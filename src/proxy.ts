import { NextRequest, NextResponse } from "next/server";

import {
  AUTH_COOKIE_NAMES,
  PUBLIC_AUTH_ROUTES,
  USER_ROUTES,
  ADMIN_ROUTES,
  ROUTES,
} from "@/lib/auth/auth-config";

import {
  isTokenExpired,
  isTokenExpiringSoon,
  getTokenRole,
} from "@/lib/auth/token";

import { refreshAccessToken } from "@/lib/auth/refresh-token";

type UserRole = "USER" | "ADMIN";

function matchesRoute(pathname: string, routes: string[]) {
  return routes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );
}

function redirectToLogin(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  const loginUrl = new URL(ROUTES.LOGIN, request.url);

  loginUrl.searchParams.set(
    "callbackURL",
    `${pathname}${search}`
  );

  return NextResponse.redirect(loginUrl);
}

function getDashboard(role: UserRole) {
  return role === "ADMIN"
    ? ROUTES.ADMIN_DASHBOARD
    : ROUTES.USER_DASHBOARD;
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAuthRoute = matchesRoute(pathname, PUBLIC_AUTH_ROUTES);
  const isUserRoute = matchesRoute(pathname, USER_ROUTES);
  const isAdminRoute = matchesRoute(pathname, ADMIN_ROUTES);

  const isProtectedRoute = isUserRoute || isAdminRoute;

  // Public pages are accessible to everyone.
  if (!isAuthRoute && !isProtectedRoute) {
    return NextResponse.next();
  }

  const accessToken = request.cookies.get(
    AUTH_COOKIE_NAMES.ACCESS_TOKEN
  )?.value;

  const refreshToken = request.cookies.get(
    AUTH_COOKIE_NAMES.REFRESH_TOKEN
  )?.value;

  const sessionToken = request.cookies.get(
    AUTH_COOKIE_NAMES.SESSION_TOKEN
  )?.value;

  // Require all three cookies for protected routes.
  if (!accessToken || !refreshToken || !sessionToken) {
    if (isProtectedRoute) {
      return redirectToLogin(request);
    }

    return NextResponse.next();
  }

  const activeAccessToken = accessToken;

  // Check access token expiration.
  const expired = isTokenExpired(activeAccessToken);
  const expiringSoon = isTokenExpiringSoon(activeAccessToken);

  // Refresh when expired or expiring soon.
  if (expired || expiringSoon) {
    const response = NextResponse.next();

    const refreshed = await refreshAccessToken(request, response);

    if (!refreshed) {
      if (isProtectedRoute) {
        return redirectToLogin(request);
      }

      return NextResponse.next();
    }

    // The new token is stored in the response cookie.
    // Its value is not automatically available in request.cookies.
    // Role-based decisions below therefore use the existing token.
    return response;
  }

  const role = getTokenRole(activeAccessToken);

  if (!role) {
    return isProtectedRoute
      ? redirectToLogin(request)
      : NextResponse.next();
  }

  // Already authenticated users visiting login/register.
  if (isAuthRoute) {
    return NextResponse.redirect(
      new URL(getDashboard(role), request.url)
    );
  }

  // USER trying to access ADMIN routes.
  if (isAdminRoute && role !== "ADMIN") {
    return NextResponse.redirect(
      new URL(ROUTES.USER_DASHBOARD, request.url)
    );
  }

  // ADMIN trying to access USER dashboard routes.
  if (isUserRoute && role !== "USER") {
    return NextResponse.redirect(
      new URL(ROUTES.ADMIN_DASHBOARD, request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};