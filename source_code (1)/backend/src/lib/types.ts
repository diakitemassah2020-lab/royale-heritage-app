export interface Env {
  DB: D1Database;
}

export interface User {
  id: number;
  encrypted_yw_id: string;
  email: string | null;
  phone: string | null;
  password_hash: string | null;
  display_name: string | null;
  photo_url: string | null;
  is_active: number;
  created_at: string;
  updated_at: string;
}

export interface Role {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
}

export interface Permission {
  id: number;
  name: string;
  resource: string;
  action: string;
  description: string | null;
  created_at: string;
}

export interface AuditLog {
  id: number;
  user_id: number | null;
  encrypted_yw_id: string;
  action: string;
  resource: string | null;
  resource_id: string | null;
  details: string | null;
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
