export interface User {
  _id: string;
  name: string;
  email: string;
  mobile?: string;
  role: "farmer" | "admin";
  age?: number;
  gender?: string;
  state?: string;
  district?: string;
  land?: number;
  cropType?: string;
  income?: number;
  category?: string;
  irrigation?: string;
  bank?: boolean;
  aadhaar?: boolean;
  landRecord?: boolean;
  isActive: boolean;
  profileCompletion?: number;
}

export interface Scheme {
  _id: string;
  name: string;
  description: string;
  category: string;
  state: string;
  cropType: string;
  maxLand?: number;
  maxIncome?: number;
  eligibility: string[];
  benefits: string[];
  documents: string[];
  subsidy?: string;
  ministry?: string;
  applyLink?: string;
  isActive: boolean;
}

export interface VideoData {
  videoId?: string;
  watchUrl?: string;
  thumbnail?: string;
  title?: string;
}

export interface MandiPrice {
  commodity: string;
  state: string;
  district: string;
  currentPrice: number;
  minPrice: number;
  maxPrice: number;
  modalPrice: number;
  unit: string;
  date: string;
  trend?: "up" | "down";
  changePercent?: string;
  markets?: { name: string; price: number; date: string }[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}
