// Simple client-side auth (no backend)
// Registered users stored in localStorage

export interface UserAccount {
  name: string;
  email: string;
  password: string;
  company: string;
}

const USERS_KEY = "expoready_users";
const SESSION_KEY = "expoready_session";

// Default account
const DEFAULT_ACCOUNT: UserAccount = {
  name: "Contoh User",
  email: "contoh@gmail.com",
  password: "12345678",
  company: "PT. Nusantara Export",
};

function getUsers(): UserAccount[] {
  if (typeof window === "undefined") return [DEFAULT_ACCOUNT];
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) {
    // Seed default account
    localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_ACCOUNT]));
    return [DEFAULT_ACCOUNT];
  }
  const users: UserAccount[] = JSON.parse(raw);
  // Ensure default account exists
  if (!users.find((u) => u.email === DEFAULT_ACCOUNT.email)) {
    users.push(DEFAULT_ACCOUNT);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  return users;
}

export function login(
  email: string,
  password: string
): { success: boolean; error?: string; user?: UserAccount } {
  const users = getUsers();
  const user = users.find((u) => u.email === email);

  if (!user) {
    return { success: false, error: "Email tidak ditemukan" };
  }
  if (user.password !== password) {
    return { success: false, error: "Password salah" };
  }

  // Save session
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ email: user.email, name: user.name, company: user.company })
  );
  return { success: true, user };
}

export function register(account: UserAccount): { success: boolean; error?: string } {
  const users = getUsers();
  if (users.find((u) => u.email === account.email)) {
    return { success: false, error: "Email sudah terdaftar" };
  }
  users.push(account);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  // Auto login
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ email: account.email, name: account.name, company: account.company })
  );
  return { success: true };
}

export function getSession(): { email: string; name: string; company: string } | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  return JSON.parse(raw);
}

export function logout(): void {
  localStorage.removeItem(SESSION_KEY);
}

export function isLoggedIn(): boolean {
  return getSession() !== null;
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
