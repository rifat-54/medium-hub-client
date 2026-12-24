import { TOKEN_EXPIRY_BUFFER } from "./auth-config";

interface JwtPayload {
  userId?: string;
  role?: "USER" | "ADMIN";
  exp?: number;
  iat?: number;
}

export function decodeToken(token: string): JwtPayload | null {
  try {
    const payload = token.split(".")[1];

    if (!payload) return null;

    const base64 = payload
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const decoded = atob(base64);

    const jsonPayload = JSON.parse(decoded) as JwtPayload;

    // console.log("Decoded Token Payload:", jsonPayload);
    return  jsonPayload;
  } catch {
    return null;
  }
}

export function isTokenExpired(token: string): boolean {
  const payload = decodeToken(token);

  if (!payload?.exp) return true;

  return payload.exp <= Math.floor(Date.now() / 1000);
}

export function isTokenExpiringSoon(token: string): boolean {
  const payload = decodeToken(token);

  if (!payload?.exp) return true;

  const currentTime = Math.floor(Date.now() / 1000);

  return payload.exp - currentTime <= TOKEN_EXPIRY_BUFFER;
}

export function getTokenRole(
  token: string
): "USER" | "ADMIN" | null {
  const role = decodeToken(token)?.role;

  if (role === "USER" || role === "ADMIN") {
    return role;
  }

  return null;
}