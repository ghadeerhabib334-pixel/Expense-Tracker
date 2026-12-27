import { create } from 'zustand';
import { StoredUser, User } from '../types/User';
import { hashPassword, verifyPassword } from '../utils/password';

const USERS_KEY = 'expense-tracker-users';
const CURRENT_USER_KEY = 'expense-tracker-current-user';

/** Accounts created by older versions were saved with a plain-text password. */
type LegacyUser = User & { password: string };
type SavedUser = StoredUser | LegacyUser;

interface AuthStore {
  currentUser: User | null;
  login: (emailOrUsername: string, password: string) => Promise<boolean>;
  register: (email: string, username: string, password: string) => Promise<boolean>;
  logout: () => void;
  loadAuth: () => Promise<void>;
}

const toPublicUser = ({ id, email, username, createdAt }: User): User => ({ id, email, username, createdAt });

const loadUsers = (): SavedUser[] => {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveUsers = (users: SavedUser[]): void => {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Failed to save users:', error);
  }
};

const saveCurrentUser = (user: User | null): void => {
  try {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(toPublicUser(user)));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  } catch (error) {
    console.error('Failed to save current user:', error);
  }
};

const loadCurrentUser = (): User | null => {
  try {
    const data = localStorage.getItem(CURRENT_USER_KEY);
    const user = data ? JSON.parse(data) : null;
    return user ? toPublicUser(user) : null;
  } catch {
    return null;
  }
};

const secureUser = async (user: SavedUser): Promise<StoredUser> =>
  'password' in user ? { ...toPublicUser(user), ...(await hashPassword(user.password)) } : user;

export const useAuthStore = create<AuthStore>((set) => ({
  // Read synchronously so a refresh on any page keeps the user signed in there.
  currentUser: loadCurrentUser(),

  loadAuth: async () => {
    const currentUser = loadCurrentUser();
    if (currentUser) saveCurrentUser(currentUser); // drops a plain-text password left by older versions

    // Replace plain-text passwords from older versions with hashes.
    for (const legacy of loadUsers().filter((user) => 'password' in user)) {
      const secured = await secureUser(legacy);
      saveUsers(loadUsers().map((user) => (user.id === secured.id ? secured : user)));
    }
  },

  login: async (emailOrUsername, password) => {
    const user = loadUsers().find((u) => u.email === emailOrUsername || u.username === emailOrUsername);
    if (!user) return false;

    const secured = await secureUser(user);
    if (!(await verifyPassword(password, secured.passwordHash, secured.passwordSalt))) return false;

    saveCurrentUser(secured);
    set({ currentUser: toPublicUser(secured) });
    return true;
  },

  register: async (email, username, password) => {
    const normalizedEmail = email.toLowerCase().trim();
    const trimmedUsername = username.trim();
    const isTaken = () =>
      loadUsers().some(
        (u) => u.email.toLowerCase() === normalizedEmail || u.username.toLowerCase() === trimmedUsername.toLowerCase()
      );
    if (isTaken()) return false;

    const credentials = await hashPassword(password);
    if (isTaken()) return false; // the form may have been submitted twice while hashing

    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      email: normalizedEmail,
      username: trimmedUsername,
      createdAt: new Date().toISOString(),
      ...credentials,
    };
    saveUsers([...loadUsers(), newUser]);
    saveCurrentUser(newUser);
    set({ currentUser: toPublicUser(newUser) });
    return true;
  },

  logout: () => {
    saveCurrentUser(null);
    set({ currentUser: null });
  },
}));
