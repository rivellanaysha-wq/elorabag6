export interface StoredUser {
  name: string;
  email: string;
  phone: string;
  salt: string;
  passwordHash: string;
  createdAt: string;
}

export interface PublicUser {
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}