export const AUTH_COOKIE_NAMES = {
  ACCESS_TOKEN: "access_token",
  REFRESH_TOKEN: "refresh_token",
  SESSION_TOKEN: "better-auth.session_token",
};

export const ROUTES = {
  LOGIN: "/login",
  REGISTER: "/register",

  USER_DASHBOARD: "/dashboard",
  ADMIN_DASHBOARD: "/admin/dashboard",
};

export const PUBLIC_AUTH_ROUTES = [
  ROUTES.LOGIN,
  ROUTES.REGISTER,
];

export const USER_ROUTES = [
  ROUTES.USER_DASHBOARD,
];

export const ADMIN_ROUTES = [
  ROUTES.ADMIN_DASHBOARD,
];

export const TOKEN_EXPIRY_BUFFER = 2 * 60;