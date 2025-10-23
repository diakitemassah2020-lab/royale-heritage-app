import bcrypt from 'bcryptjs';
import type { Env, User } from '../lib/types';

export async function createUser(
  env: Env,
  encryptedYwId: string,
  email: string | null,
  phone: string | null,
  password: string | null,
  displayName: string | null = null,
  photoUrl: string | null = null
): Promise<User> {
  let passwordHash: string | null = null;
  if (password) {
    passwordHash = await bcrypt.hash(password, 10);
  }

  const stmt = env.DB.prepare(`
    INSERT INTO users (encrypted_yw_id, email, phone, password_hash, display_name, photo_url)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const result = await stmt.bind(
    encryptedYwId,
    email,
    phone,
    passwordHash,
    displayName,
    photoUrl
  ).run();

  return getUserById(env, result.meta.last_row_id);
}

export async function getUserById(env: Env, id: number): Promise<User> {
  const stmt = env.DB.prepare('SELECT * FROM users WHERE id = ?');
  const { results } = await stmt.bind(id).all();
  
  if (!results || results.length === 0) {
    throw new Error('User not found');
  }
  
  return results[0] as User;
}

export async function getUserByEncryptedYwId(env: Env, encryptedYwId: string): Promise<User | null> {
  const stmt = env.DB.prepare('SELECT * FROM users WHERE encrypted_yw_id = ?');
  const { results } = await stmt.bind(encryptedYwId).all();
  
  return results && results.length > 0 ? (results[0] as User) : null;
}

export async function getUserByEmail(env: Env, email: string): Promise<User | null> {
  const stmt = env.DB.prepare('SELECT * FROM users WHERE email = ?');
  const { results } = await stmt.bind(email).all();
  
  return results && results.length > 0 ? (results[0] as User) : null;
}

export async function getUserByPhone(env: Env, phone: string): Promise<User | null> {
  const stmt = env.DB.prepare('SELECT * FROM users WHERE phone = ?');
  const { results } = await stmt.bind(phone).all();
  
  return results && results.length > 0 ? (results[0] as User) : null;
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function updateUserPassword(env: Env, userId: number, newPassword: string): Promise<void> {
  const passwordHash = await bcrypt.hash(newPassword, 10);
  const stmt = env.DB.prepare('UPDATE users SET password_hash = ?, updated_at = datetime("now") WHERE id = ?');
  await stmt.bind(passwordHash, userId).run();
}

export async function createPasswordResetToken(env: Env, userId: number): Promise<string> {
  const token = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + 3600000).toISOString(); // 1 hour

  const stmt = env.DB.prepare(`
    INSERT INTO password_reset_tokens (user_id, token, expires_at)
    VALUES (?, ?, ?)
  `);
  
  await stmt.bind(userId, token, expiresAt).run();
  return token;
}

export async function verifyResetToken(env: Env, token: string): Promise<number | null> {
  const stmt = env.DB.prepare(`
    SELECT user_id, expires_at, used FROM password_reset_tokens 
    WHERE token = ?
  `);
  
  const { results } = await stmt.bind(token).all();
  
  if (!results || results.length === 0) {
    return null;
  }
  
  const tokenData = results[0] as any;
  
  if (tokenData.used === 1) {
    return null;
  }
  
  if (new Date(tokenData.expires_at) < new Date()) {
    return null;
  }
  
  return tokenData.user_id;
}

export async function markTokenAsUsed(env: Env, token: string): Promise<void> {
  const stmt = env.DB.prepare('UPDATE password_reset_tokens SET used = 1 WHERE token = ?');
  await stmt.bind(token).run();
}
