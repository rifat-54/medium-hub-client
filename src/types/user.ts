export type UserRole = "USER" | "ADMIN";

export type UserStatus = "ACTIVE" | "SUSPENDED";

export interface User {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  role: UserRole;
  bio: string | null;
  status: UserStatus;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserApiResponse {
  success: boolean;
  message: string;
  data: User[];
}

// src/types/auth.ts

import type { JwtPayload } from "jsonwebtoken";

export interface AuthUser extends JwtPayload {
  userId: string;
  role: "USER" | "ADMIN";
  name: string;
  email: string;
  image: string | null;
  emailVerified: boolean;
}