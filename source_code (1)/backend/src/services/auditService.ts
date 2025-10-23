import type { Env } from '../lib/types';

export async function logAudit(
  env: Env,
  encryptedYwId: string,
  action: string,
  resource: string | null = null,
  resourceId: string | null = null,
  details: string | null = null,
  ipAddress: string | null = null,
  userAgent: string | null = null
): Promise<void> {
  try {
    const stmt = env.DB.prepare(`
      INSERT INTO audit_logs (encrypted_yw_id, action, resource, resource_id, details, ip_address, user_agent)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    
    await stmt.bind(
      encryptedYwId,
      action,
      resource,
      resourceId,
      details,
      ipAddress,
      userAgent
    ).run();
  } catch (error) {
    console.error('Failed to log audit:', error);
  }
}

export async function getAuditLogs(
  env: Env,
  limit = 100,
  offset = 0
): Promise<any[]> {
  const stmt = env.DB.prepare(`
    SELECT 
      al.*,
      u.display_name,
      u.email
    FROM audit_logs al
    LEFT JOIN users u ON al.encrypted_yw_id = u.encrypted_yw_id
    ORDER BY al.created_at DESC
    LIMIT ? OFFSET ?
  `);
  
  const { results } = await stmt.bind(limit, offset).all();
  return results || [];
}
