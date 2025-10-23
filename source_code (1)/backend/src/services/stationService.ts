import type { Env } from '../lib/types';

export interface CashierStation {
  id: number;
  station_code: string;
  station_name: string;
  station_type: string;
  password_hash: string;
  is_active: number;
  created_by: string;
  created_at: string;
  updated_at: string;
}

/**
 * Hash password using SHA-256
 */
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Verify password against hash
 */
async function verifyPassword(password: string, hash: string): Promise<boolean> {
  const passwordHash = await hashPassword(password);
  return passwordHash === hash;
}

/**
 * Create a new cashier station
 */
export async function createStation(
  env: Env,
  stationCode: string,
  stationName: string,
  stationType: string,
  password: string,
  createdBy: string
): Promise<CashierStation> {
  const passwordHash = await hashPassword(password);
  
  const result = await env.DB.prepare(
    `INSERT INTO cashier_stations (station_code, station_name, station_type, password_hash, created_by) 
     VALUES (?, ?, ?, ?, ?) 
     RETURNING *`
  )
    .bind(stationCode, stationName, stationType, passwordHash, createdBy)
    .first();

  if (!result) {
    throw new Error('Failed to create station');
  }

  return result as CashierStation;
}

/**
 * Get station by code
 */
export async function getStationByCode(env: Env, stationCode: string): Promise<CashierStation | null> {
  const result = await env.DB.prepare('SELECT * FROM cashier_stations WHERE station_code = ?')
    .bind(stationCode)
    .first();

  return result as CashierStation | null;
}

/**
 * Get all stations
 */
export async function getAllStations(env: Env): Promise<CashierStation[]> {
  const result = await env.DB.prepare('SELECT * FROM cashier_stations ORDER BY created_at DESC').all();
  return result.results as CashierStation[];
}

/**
 * Update station password
 */
export async function updateStationPassword(
  env: Env,
  stationId: number,
  newPassword: string
): Promise<void> {
  const passwordHash = await hashPassword(newPassword);
  
  await env.DB.prepare(
    `UPDATE cashier_stations 
     SET password_hash = ?, updated_at = datetime('now') 
     WHERE id = ?`
  )
    .bind(passwordHash, stationId)
    .run();
}

/**
 * Toggle station active status
 */
export async function toggleStationStatus(env: Env, stationId: number, isActive: boolean): Promise<void> {
  await env.DB.prepare(
    `UPDATE cashier_stations 
     SET is_active = ?, updated_at = datetime('now') 
     WHERE id = ?`
  )
    .bind(isActive ? 1 : 0, stationId)
    .run();
}

/**
 * Delete station
 */
export async function deleteStation(env: Env, stationId: number): Promise<void> {
  await env.DB.prepare('DELETE FROM cashier_stations WHERE id = ?')
    .bind(stationId)
    .run();
}

/**
 * Authenticate station with code and password
 */
export async function authenticateStation(
  env: Env,
  stationCode: string,
  password: string
): Promise<CashierStation | null> {
  const station = await getStationByCode(env, stationCode);
  
  if (!station) {
    return null;
  }

  if (station.is_active !== 1) {
    throw new Error('Station is inactive');
  }

  const isValid = await verifyPassword(password, station.password_hash);
  
  if (!isValid) {
    return null;
  }

  return station;
}
