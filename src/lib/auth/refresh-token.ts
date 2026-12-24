import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL;

export async function refreshAccessToken(
  request: NextRequest,
  response: NextResponse
): Promise<boolean> {
  if (!BACKEND_URL) {
    console.error("BACKEND_URL is missing");
    return false;
  }

  try {
    const backendResponse = await fetch(
      `${BACKEND_URL}/auth/new-token`,
      {
        method: "POST",
        headers: {
          Cookie: request.headers.get("cookie") ?? "",
        },
        cache: "no-store",
      }
    );

    if (!backendResponse.ok) {
      return false;
    }
    // console.log("response from backend", backendResponse);

    // Forward updated cookies from backend to browser.
    const setCookieHeaders = backendResponse.headers.getSetCookie();

    for (const cookie of setCookieHeaders) {
      response.headers.append("Set-Cookie", cookie);
    }

    return true;
  } catch (error) {
    console.error("Token refresh failed:", error);
    return false;
  }
}