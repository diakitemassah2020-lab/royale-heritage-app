import type { ApiResponse } from './types';

export function jsonResponse<T>(data: ApiResponse<T>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Project-Id, X-Encrypted-Yw-ID, X-Is-Login, X-Yw-Env',
    },
  });
}

export function errorResponse(error: string, status = 500): Response {
  return jsonResponse({ success: false, error }, status);
}

export function successResponse<T>(data: T, message?: string): Response {
  return jsonResponse({ success: true, data, message });
}

export function getUserFromHeaders(request: Request): {
  encryptedYwId: string;
  isLogin: boolean;
} {
  const encryptedYwId = request.headers.get('X-Encrypted-Yw-ID') || '';
  const isLogin = request.headers.get('X-Is-Login') === '1';
  return { encryptedYwId, isLogin };
}

export function getClientInfo(request: Request): {
  ipAddress: string | null;
  userAgent: string | null;
} {
  return {
    ipAddress: request.headers.get('CF-Connecting-IP'),
    userAgent: request.headers.get('User-Agent'),
  };
}
