export interface User {
  id: string;
  email: string;
  username: string;
  createdAt: string;
}

/** A user as saved in the browser. The password itself is never stored. */
export interface StoredUser extends User {
  passwordHash: string;
  passwordSalt: string;
}
