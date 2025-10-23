import type { Env } from '../lib/types';
import { errorResponse, successResponse, getUserFromHeaders, getClientInfo } from '../lib/utils';
import * as authService from '../services/authService';
import { logAudit } from '../services/auditService';

export async function handleRegister(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    const { ipAddress, userAgent } = getClientInfo(request);
    
    if (!encryptedYwId) {
      return errorResponse('User ID not found', 401);
    }

    const body = await request.json() as any;
    const { email, phone, password, displayName, photoUrl } = body;

    if (!email && !phone) {
      return errorResponse('Email or phone is required', 400);
    }

    if (!password) {
      return errorResponse('Password is required', 400);
    }

    // Check if user already exists
    let existingUser = await authService.getUserByEncryptedYwId(env, encryptedYwId);
    if (existingUser) {
      return errorResponse('User already registered', 409);
    }

    if (email) {
      existingUser = await authService.getUserByEmail(env, email);
      if (existingUser) {
        return errorResponse('Email already in use', 409);
      }
    }

    if (phone) {
      existingUser = await authService.getUserByPhone(env, phone);
      if (existingUser) {
        return errorResponse('Phone already in use', 409);
      }
    }

    const user = await authService.createUser(
      env,
      encryptedYwId,
      email || null,
      phone || null,
      password,
      displayName || null,
      photoUrl || null
    );

    await logAudit(env, encryptedYwId, 'register', 'users', user.id.toString(), null, ipAddress, userAgent);

    return successResponse({
      id: user.id,
      encrypted_yw_id: user.encrypted_yw_id,
      email: user.email,
      phone: user.phone,
      display_name: user.display_name,
      photo_url: user.photo_url
    }, 'User registered successfully');
  } catch (error: any) {
    console.error('Register error:', error);
    return errorResponse(error.message || 'Registration failed');
  }
}

export async function handleLogin(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    const { ipAddress, userAgent } = getClientInfo(request);
    
    const body = await request.json() as any;
    const { identifier, password } = body; // identifier can be email or phone

    if (!identifier || !password) {
      return errorResponse('Identifier and password are required', 400);
    }

    let user = await authService.getUserByEmail(env, identifier);
    if (!user) {
      user = await authService.getUserByPhone(env, identifier);
    }

    if (!user) {
      return errorResponse('Invalid credentials', 401);
    }

    if (!user.password_hash) {
      return errorResponse('Password not set for this user', 401);
    }

    if (user.is_active !== 1) {
      return errorResponse('Account is inactive', 403);
    }

    const isValid = await authService.verifyPassword(password, user.password_hash);
    if (!isValid) {
      return errorResponse('Invalid credentials', 401);
    }

    await logAudit(env, user.encrypted_yw_id, 'login', 'auth', user.id.toString(), null, ipAddress, userAgent);

    return successResponse({
      id: user.id,
      encrypted_yw_id: user.encrypted_yw_id,
      email: user.email,
      phone: user.phone,
      display_name: user.display_name,
      photo_url: user.photo_url
    }, 'Login successful');
  } catch (error: any) {
    console.error('Login error:', error);
    return errorResponse(error.message || 'Login failed');
  }
}

export async function handleRequestPasswordReset(request: Request, env: Env): Promise<Response> {
  try {
    const { ipAddress, userAgent } = getClientInfo(request);
    
    const body = await request.json() as any;
    const { identifier } = body; // email or phone

    if (!identifier) {
      return errorResponse('Email or phone is required', 400);
    }

    let user = await authService.getUserByEmail(env, identifier);
    if (!user) {
      user = await authService.getUserByPhone(env, identifier);
    }

    if (!user) {
      // Don't reveal if user exists
      return successResponse({}, 'If the account exists, a reset token will be sent');
    }

    const token = await authService.createPasswordResetToken(env, user.id);

    await logAudit(
      env,
      user.encrypted_yw_id,
      'password_reset_request',
      'auth',
      user.id.toString(),
      null,
      ipAddress,
      userAgent
    );

    // In production, you would send SMS/email here
    // For now, return the token (remove in production!)
    return successResponse({ token, userId: user.id }, 'Password reset token created');
  } catch (error: any) {
    console.error('Password reset request error:', error);
    return errorResponse(error.message || 'Password reset request failed');
  }
}

export async function handleResetPassword(request: Request, env: Env): Promise<Response> {
  try {
    const { ipAddress, userAgent } = getClientInfo(request);
    
    const body = await request.json() as any;
    const { token, newPassword } = body;

    if (!token || !newPassword) {
      return errorResponse('Token and new password are required', 400);
    }

    const userId = await authService.verifyResetToken(env, token);
    if (!userId) {
      return errorResponse('Invalid or expired token', 400);
    }

    await authService.updateUserPassword(env, userId, newPassword);
    await authService.markTokenAsUsed(env, token);

    const user = await authService.getUserById(env, userId);
    await logAudit(
      env,
      user.encrypted_yw_id,
      'password_reset',
      'auth',
      userId.toString(),
      null,
      ipAddress,
      userAgent
    );

    return successResponse({}, 'Password reset successfully');
  } catch (error: any) {
    console.error('Password reset error:', error);
    return errorResponse(error.message || 'Password reset failed');
  }
}

export async function handleGetCurrentUser(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId, isLogin } = getUserFromHeaders(request);
    
    if (!encryptedYwId) {
      return errorResponse('User ID not found', 401);
    }

    const user = await authService.getUserByEncryptedYwId(env, encryptedYwId);
    
    if (!user) {
      return successResponse({
        encrypted_yw_id: encryptedYwId,
        is_login: isLogin,
        registered: false
      });
    }

    return successResponse({
      id: user.id,
      encrypted_yw_id: user.encrypted_yw_id,
      email: user.email,
      phone: user.phone,
      display_name: user.display_name,
      photo_url: user.photo_url,
      is_login: isLogin,
      registered: true
    });
  } catch (error: any) {
    console.error('Get current user error:', error);
    return errorResponse(error.message || 'Failed to get user');
  }
}
