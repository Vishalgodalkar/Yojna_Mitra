import type { User, Scheme, MandiPrice, VideoData } from "@/types";

const BASE = "/api";

function getToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return token
    ? { "Content-Type": "application/json", Authorization: `Bearer ${token}` }
    : { "Content-Type": "application/json" };
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: { ...authHeaders(), ...(options.headers ?? {}) },
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message ?? "Request failed");
  return json as T;
}

// ---- Auth ----
export const signup = (body: {
  name: string;
  email: string;
  mobile?: string;
  password: string;
}) =>
  request<{ success: boolean; message: string }>("/signup", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const login = (body: { email: string; password: string }) =>
  request<{ success: boolean; message: string; data?: { email: string; otpSent: boolean } }>(
    "/login",
    { method: "POST", body: JSON.stringify(body) }
  );

export const verifyOtp = (body: { email: string; otp: string }) =>
  request<{
    success: boolean;
    message: string;
    data?: { token: string; user: User };
  }>("/verify-otp", { method: "POST", body: JSON.stringify(body) });

// ---- Profile ----
export const getProfile = () => request<User>("/get-profile");

export const saveProfile = (data: Partial<User>) =>
  request<{ success: boolean; message: string }>("/save-profile", {
    method: "POST",
    body: JSON.stringify(data),
  });

// ---- Schemes ----
export const getSchemes = (params: {
  state?: string;
  cropType?: string;
  category?: string;
  search?: string;
}) => {
  const q = new URLSearchParams();
  if (params.state) q.set("state", params.state);
  if (params.cropType) q.set("cropType", params.cropType);
  if (params.category) q.set("category", params.category);
  if (params.search) q.set("search", params.search);
  return request<Scheme[]>(`/schemes?${q.toString()}`);
};

export const getScheme = (id: string) => request<Scheme>(`/scheme/${id}`);

export const getYoutubeVideo = (schemeName: string) =>
  request<VideoData>(`/youtube-video/${encodeURIComponent(schemeName)}`);

// ---- Mandi Prices ----
export const getMandiPrices = (params: {
  commodity?: string;
  state?: string;
  district?: string;
}) => {
  const q = new URLSearchParams(params as Record<string, string>);
  return request<{ success: boolean; data: MandiPrice }>(`/mandi-prices?${q}`);
};

export const getMSP = (commodity: string) =>
  request<{
    success: boolean;
    data: { commodity: string; msp: number; unit: string; season: string };
  }>(`/mandi-prices/msp?commodity=${encodeURIComponent(commodity)}`);
