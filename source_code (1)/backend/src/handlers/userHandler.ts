import type { Env } from '../lib/types';
import { errorResponse, successResponse, getUserFromHeaders, getClientInfo } from '../lib/utils';
import * as authService from '../services/authService';
import * as roleService from '../services/roleService';
import { logAudit } from '../services/auditService';

export async function handleGetAllUsers(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    
    if (!encryptedYwId) {
      return errorResponse('User ID not found', 401);
    }

    const adminUser = await authService.getUserByEncryptedYwId(env, encryptedYwId);
    if (!adminUser) {
      return errorResponse('Admin user not found', 404);
    }

    // Check if user has permission to manage users
    const hasPermission = await roleService.userHasPermission(env, adminUser.id, 'manage_users');
    if (!hasPermission) {
      return errorResponse('Insufficient permissions', 403);
    }

    // Get all users with their roles
    const stmt = env.DB.prepare(`
      SELECT 
        u.id,
        u.encrypted_yw_id,
        u.email,
        u.phone,
        u.display_name,
        u.photo_url,
        u.is_active,
        u.created_at,
        GROUP_CONCAT(r.name) as roles
      FROM users u
      LEFT JOIN user_roles ur ON u.id = ur.user_id
      LEFT JOIN roles r ON ur.role_id = r.id
      GROUP BY u.id
      ORDER BY u.created_at DESC
    `);
    
    const { results } = await stmt.all();
    
    // Transform results to include roles as array
    const users = (results || []).map((user: any) => ({
      ...user,
      roles: user.roles ? user.roles.split(',') : [],
    }));

    return successResponse(users);
  } catch (error: any) {
    console.error('Get all users error:', error);
    return errorResponse(error.message || 'Failed to get users');
  }
}

export async function handleGetUserDetails(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    
    if (!encryptedYwId) {
      return errorResponse('User ID not found', 401);
    }

    const adminUser = await authService.getUserByEncryptedYwId(env, encryptedYwId);
    if (!adminUser) {
      return errorResponse('Admin user not found', 404);
    }

    const hasPermission = await roleService.userHasPermission(env, adminUser.id, 'manage_users');
    if (!hasPermission) {
      return errorResponse('Insufficient permissions', 403);
    }

    const url = new URL(request.url);
    const userId = url.searchParams.get('userId');

    if (!userId) {
      return errorResponse('User ID is required', 400);
    }

    const user = await authService.getUserById(env, parseInt(userId));
    const roles = await roleService.getUserRoles(env, parseInt(userId));
    const permissions = await roleService.getUserPermissions(env, parseInt(userId));

    return successResponse({
      user: {
        id: user.id,
        encrypted_yw_id: user.encrypted_yw_id,
        email: user.email,
        phone: user.phone,
        display_name: user.display_name,
        photo_url: user.photo_url,
        is_active: user.is_active,
        created_at: user.created_at,
      },
      roles,
      permissions,
    });
  } catch (error: any) {
    console.error('Get user details error:', error);
    return errorResponse(error.message || 'Failed to get user details');
  }
}

export async function handleUpdateUserStatus(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    const { ipAddress, userAgent } = getClientInfo(request);
    
    if (!encryptedYwId) {
      return errorResponse('User ID not found', 401);
    }

    const adminUser = await authService.getUserByEncryptedYwId(env, encryptedYwId);
    if (!adminUser) {
      return errorResponse('Admin user not found', 404);
    }

    const hasPermission = await roleService.userHasPermission(env, adminUser.id, 'manage_users');
    if (!hasPermission) {
      return errorResponse('Insufficient permissions', 403);
    }

    const body = await request.json() as any;
    const { userId, isActive } = body;

    if (!userId || isActive === undefined) {
      return errorResponse('User ID and status are required', 400);
    }

    const stmt = env.DB.prepare('UPDATE users SET is_active = ?, updated_at = datetime("now") WHERE id = ?');
    await stmt.bind(isActive ? 1 : 0, userId).run();

    await logAudit(
      env,
      encryptedYwId,
      'update_user_status',
      'users',
      userId.toString(),
      JSON.stringify({ userId, isActive }),
      ipAddress,
      userAgent
    );

    return successResponse({}, 'User status updated successfully');
  } catch (error: any) {
    console.error('Update user status error:', error);
    return errorResponse(error.message || 'Failed to update user status');
  }
}
