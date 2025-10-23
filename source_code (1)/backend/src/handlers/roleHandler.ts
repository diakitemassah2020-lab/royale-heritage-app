import type { Env } from '../lib/types';
import { errorResponse, successResponse, getUserFromHeaders, getClientInfo } from '../lib/utils';
import * as roleService from '../services/roleService';
import * as authService from '../services/authService';
import { logAudit } from '../services/auditService';

export async function handleGetRoles(request: Request, env: Env): Promise<Response> {
  try {
    const roles = await roleService.getRoles(env);
    return successResponse(roles);
  } catch (error: any) {
    console.error('Get roles error:', error);
    return errorResponse(error.message || 'Failed to get roles');
  }
}

export async function handleGetPermissions(request: Request, env: Env): Promise<Response> {
  try {
    const permissions = await roleService.getPermissions(env);
    return successResponse(permissions);
  } catch (error: any) {
    console.error('Get permissions error:', error);
    return errorResponse(error.message || 'Failed to get permissions');
  }
}

export async function handleGetUserRoles(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    
    if (!encryptedYwId) {
      return errorResponse('User ID not found', 401);
    }

    const user = await authService.getUserByEncryptedYwId(env, encryptedYwId);
    if (!user) {
      return errorResponse('User not found', 404);
    }

    const roles = await roleService.getUserRoles(env, user.id);
    return successResponse(roles);
  } catch (error: any) {
    console.error('Get user roles error:', error);
    return errorResponse(error.message || 'Failed to get user roles');
  }
}

export async function handleGetUserPermissions(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    
    if (!encryptedYwId) {
      return errorResponse('User ID not found', 401);
    }

    const user = await authService.getUserByEncryptedYwId(env, encryptedYwId);
    if (!user) {
      return errorResponse('User not found', 404);
    }

    const permissions = await roleService.getUserPermissions(env, user.id);
    return successResponse(permissions);
  } catch (error: any) {
    console.error('Get user permissions error:', error);
    return errorResponse(error.message || 'Failed to get user permissions');
  }
}

export async function handleAssignRole(request: Request, env: Env): Promise<Response> {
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

    // Check if admin has permission
    const hasPermission = await roleService.userHasPermission(env, adminUser.id, 'manage_roles');
    if (!hasPermission) {
      return errorResponse('Insufficient permissions', 403);
    }

    const body = await request.json() as any;
    const { targetUserId, roleId } = body;

    if (!targetUserId || !roleId) {
      return errorResponse('Target user ID and role ID are required', 400);
    }

    await roleService.assignRoleToUser(env, targetUserId, roleId, encryptedYwId);

    await logAudit(
      env,
      encryptedYwId,
      'assign_role',
      'user_roles',
      `${targetUserId}:${roleId}`,
      JSON.stringify({ targetUserId, roleId }),
      ipAddress,
      userAgent
    );

    return successResponse({}, 'Role assigned successfully');
  } catch (error: any) {
    console.error('Assign role error:', error);
    return errorResponse(error.message || 'Failed to assign role');
  }
}

export async function handleRemoveRole(request: Request, env: Env): Promise<Response> {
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

    const hasPermission = await roleService.userHasPermission(env, adminUser.id, 'manage_roles');
    if (!hasPermission) {
      return errorResponse('Insufficient permissions', 403);
    }

    const body = await request.json() as any;
    const { targetUserId, roleId } = body;

    if (!targetUserId || !roleId) {
      return errorResponse('Target user ID and role ID are required', 400);
    }

    await roleService.removeRoleFromUser(env, targetUserId, roleId);

    await logAudit(
      env,
      encryptedYwId,
      'remove_role',
      'user_roles',
      `${targetUserId}:${roleId}`,
      JSON.stringify({ targetUserId, roleId }),
      ipAddress,
      userAgent
    );

    return successResponse({}, 'Role removed successfully');
  } catch (error: any) {
    console.error('Remove role error:', error);
    return errorResponse(error.message || 'Failed to remove role');
  }
}

export async function handleCheckPermission(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    
    if (!encryptedYwId) {
      return errorResponse('User ID not found', 401);
    }

    const user = await authService.getUserByEncryptedYwId(env, encryptedYwId);
    if (!user) {
      return errorResponse('User not found', 404);
    }

    const url = new URL(request.url);
    const permission = url.searchParams.get('permission');

    if (!permission) {
      return errorResponse('Permission name is required', 400);
    }

    const hasPermission = await roleService.userHasPermission(env, user.id, permission);
    return successResponse({ hasPermission, permission });
  } catch (error: any) {
    console.error('Check permission error:', error);
    return errorResponse(error.message || 'Failed to check permission');
  }
}
