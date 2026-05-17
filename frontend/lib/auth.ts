import type { User } from "@/types";

export function setAuth(token: string, user: User) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

export function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("adminToken");
}

export function getStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem("user");
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function isLoggedIn(): boolean {
  return !!getToken();
}

export function isEligible(
  user: Partial<User> | null,
  scheme: { maxLand?: number; maxIncome?: number; state?: string; cropType?: string }
): boolean | null {
  if (!user || (user.land === undefined && user.income === undefined)) return null;
  const landOk = !scheme.maxLand || (user.land !== undefined && user.land <= scheme.maxLand);
  const incomeOk = !scheme.maxIncome || (user.income !== undefined && user.income <= scheme.maxIncome);
  const stateOk = !scheme.state || scheme.state === "All" || scheme.state === user.state;
  const cropOk = !scheme.cropType || scheme.cropType === "All" || !user.cropType || scheme.cropType === user.cropType;
  return landOk && incomeOk && stateOk && cropOk;
}
