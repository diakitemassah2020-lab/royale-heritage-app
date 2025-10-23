import type { Env, Role, Permission } from '../lib/types';

export async function getRoles(env: Env): Promise<Role[]> {
  const stmt = env.DB.prepare('SELECT * FROM roles ORDER BY name');
  const { results } = await stmt.all();
  return (results || []) as Role[];
}

export async function getRoleById(env: Env, id: number): Promise<Role | null> {
  const stmt = env.DB.prepare('SELECT * FROM roles WHERE id = ?');
  const { results } = await stmt.bind(id).all();
  return results && results.length > 0 ? (results[0] as Role) : null;
}

export async function getPermissions(env: Env): Promise<Permission[]> {
  const stmt = env.DB.prepare('SELECT * FROM permissions ORDER BY resource, action');
  const { results } = await stmt.all();
  return (results || []) as Permission[];
}

export async function getUserRoles(env: Env, userId: number): Promise<Role[]> {
  const stmt = env.DB.prepare(`
    SELECT r.* FROM roles r
    INNER JOIN user_roles ur ON r.id = ur.role_id
    WHERE ur.user_id = ?
  `);
  const { results } = await stmt.bind(userId).all();
  return (results || []) as Role[];
}

export async function getRolePermissions(env: Env, roleId: number): Promise<Permission[]> {
  const stmt = env.DB.prepare(`
    SELECT p.* FROM permissions p
    INNER JOIN role_permissions rp ON p.id = rp.permission_id
    WHERE rp.role_id = ?
  `);
  const { results } = await stmt.bind(roleId).all();
  return (results || []) as Permission[];
}

export async function getUserPermissions(env: Env, userId: number): Promise<Permission[]> {
  const stmt = env.DB.prepare(`
    SELECT DISTINCT p.* FROM permissions p
    INNER JOIN role_permissions rp ON p.id = rp.permission_id
    INNER JOIN user_roles ur ON rp.role_id = ur.role_id
    WHERE ur.user_id = ?
  `);
  const { results } = await stmt.bind(userId).all();
  return (results || []) as Permission[];
}

export async function assignRoleToUser(
  env: Env,
  userId: number,
  roleId: number,
  assignedBy: string
): Promise<void> {
  const stmt = env.DB.prepare(`
    INSERT INTO user_roles (user_id, role_id, assigned_by)
    VALUES (?, ?, ?)
  `);
  await stmt.bind(userId, roleId, assignedBy).run();
}

export async function removeRoleFromUser(env: Env, userId: number, roleId: number): Promise<void> {
  const stmt = env.DB.prepare('DELETE FROM user_roles WHERE user_id = ? AND role_id = ?');
  await stmt.bind(userId, roleId).run();
}

export async function userHasPermission(
  env: Env,
  userId: number,
  permissionName: string
): Promise<boolean> {
  const stmt = env.DB.prepare(`
    SELECT COUNT(*) as count FROM permissions p
    INNER JOIN role_permissions rp ON p.id = rp.permission_id
    INNER JOIN user_roles ur ON rp.role_id = ur.role_id
    WHERE ur.user_id = ? AND p.name = ?
  `);
  
  const { results } = await stmt.bind(userId, permissionName).all();
  return results && results.length > 0 && (results[0] as any).count > 0;
}
