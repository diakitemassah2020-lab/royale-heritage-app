import type { Env } from './lib/types';
import { errorResponse } from './lib/utils';
import * as authHandler from './handlers/authHandler';
import * as roleHandler from './handlers/roleHandler';
import * as auditHandler from './handlers/auditHandler';
import * as userHandler from './handlers/userHandler';
import * as stationHandler from './handlers/stationHandler';

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Project-Id, X-Encrypted-Yw-ID, X-Is-Login, X-Yw-Env',
        },
      });
    }

    const url = new URL(request.url);
    const path = url.pathname;

    try {
      // Station endpoints
      if (path === '/api/station/login' && request.method === 'POST') {
        return await stationHandler.handleStationLogin(request, env);
      }
      
      if (path === '/api/stations' && request.method === 'GET') {
        return await stationHandler.handleGetAllStations(request, env);
      }
      
      if (path === '/api/stations' && request.method === 'POST') {
        return await stationHandler.handleCreateStation(request, env);
      }
      
      if (path === '/api/stations/password' && request.method === 'PUT') {
        return await stationHandler.handleUpdateStationPassword(request, env);
      }
      
      if (path === '/api/stations/status' && request.method === 'PUT') {
        return await stationHandler.handleToggleStationStatus(request, env);
      }
      
      if (path === '/api/stations' && request.method === 'DELETE') {
        return await stationHandler.handleDeleteStation(request, env);
      }

      // Auth endpoints
      if (path === '/api/auth/register' && request.method === 'POST') {
        return await authHandler.handleRegister(request, env);
      }
      
      if (path === '/api/auth/login' && request.method === 'POST') {
        return await authHandler.handleLogin(request, env);
      }
      
      if (path === '/api/auth/current-user' && request.method === 'GET') {
        return await authHandler.handleGetCurrentUser(request, env);
      }
      
      if (path === '/api/auth/request-password-reset' && request.method === 'POST') {
        return await authHandler.handleRequestPasswordReset(request, env);
      }
      
      if (path === '/api/auth/reset-password' && request.method === 'POST') {
        return await authHandler.handleResetPassword(request, env);
      }

      // Role endpoints
      if (path === '/api/roles' && request.method === 'GET') {
        return await roleHandler.handleGetRoles(request, env);
      }
      
      if (path === '/api/permissions' && request.method === 'GET') {
        return await roleHandler.handleGetPermissions(request, env);
      }
      
      if (path === '/api/user/roles' && request.method === 'GET') {
        return await roleHandler.handleGetUserRoles(request, env);
      }
      
      if (path === '/api/user/permissions' && request.method === 'GET') {
        return await roleHandler.handleGetUserPermissions(request, env);
      }
      
      if (path === '/api/roles/assign' && request.method === 'POST') {
        return await roleHandler.handleAssignRole(request, env);
      }
      
      if (path === '/api/roles/remove' && request.method === 'POST') {
        return await roleHandler.handleRemoveRole(request, env);
      }
      
      if (path === '/api/permissions/check' && request.method === 'GET') {
        return await roleHandler.handleCheckPermission(request, env);
      }

      // Audit endpoints
      if (path === '/api/audit-logs' && request.method === 'GET') {
        return await auditHandler.handleGetAuditLogs(request, env);
      }

      // User management endpoints
      if (path === '/api/users' && request.method === 'GET') {
        return await userHandler.handleGetAllUsers(request, env);
      }
      
      if (path === '/api/users/details' && request.method === 'GET') {
        return await userHandler.handleGetUserDetails(request, env);
      }
      
      if (path === '/api/users/status' && request.method === 'POST') {
        return await userHandler.handleUpdateUserStatus(request, env);
      }

      return errorResponse('Not found', 404);
    } catch (error: any) {
      console.error('Request error:', error);
      return errorResponse(error.message || 'Internal server error', 500);
    }
  },
};
