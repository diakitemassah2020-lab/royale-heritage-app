import type { Env } from '../lib/types';
import { errorResponse, successResponse, getUserFromHeaders } from '../lib/utils';
import * as auditService from '../services/auditService';
import * as roleService from '../services/roleService';
import * as authService from '../services/authService';

export async function handleGetAuditLogs(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    
    if (!encryptedYwId) {
      return errorResponse('User ID not found', 401);
    }

    const user = await authService.getUserByEncryptedYwId(env, encryptedYwId);
    if (!user) {
      return errorResponse('User not found', 404);
    }

    // Check if user has permission to view audit logs
    const hasPermission = await roleService.userHasPermission(env, user.id, 'view_audit_logs');
    if (!hasPermission) {
      return errorResponse('Insufficient permissions', 403);
    }

    const url = new URL(request.url);
    const limit = parseInt(url.searchParams.get('limit') || '100');
    const offset = parseInt(url.searchParams.get('offset') || '0');

    const logs = await auditService.getAuditLogs(env, limit, offset);
    return successResponse(logs);
  } catch (error: any) {
    console.error('Get audit logs error:', error);
    return errorResponse(error.message || 'Failed to get audit logs');
  }
}
