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