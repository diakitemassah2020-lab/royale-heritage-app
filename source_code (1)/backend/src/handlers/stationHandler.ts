import type { Env } from '../lib/types';
import { errorResponse, successResponse, getUserFromHeaders, getClientInfo } from '../lib/utils';
import * as stationService from '../services/stationService';
import { logAudit } from '../services/auditService';
import { getAdminEncryptedYwId } from '../lib/admin';

/**
 * Handle station login authentication
 */
export async function handleStationLogin(request: Request, env: Env): Promise<Response> {
  try {
    const { ipAddress, userAgent } = getClientInfo(request);
    
    const body = await request.json() as any;
    const { stationCode, password } = body;

    if (!stationCode || !password) {
      return errorResponse('Code de caisse et mot de passe requis', 400);
    }

    const station = await stationService.authenticateStation(env, stationCode, password);
    
    if (!station) {
      return errorResponse('Code de caisse ou mot de passe invalide', 401);
    }

    await logAudit(
      env, 
      'system', 
      'station_login', 
      'cashier_stations', 
      station.id.toString(), 
      `Station: ${station.station_code}`,
      ipAddress, 
      userAgent
    );

    return successResponse({
      id: station.id,
      station_code: station.station_code,
      station_name: station.station_name,
      station_type: station.station_type
    }, 'Connexion réussie');
  } catch (error: any) {
    console.error('Station login error:', error);
    return errorResponse(error.message || 'Échec de la connexion');
  }
}



/**
 * Create new station (admin only)
 */
export async function handleCreateStation(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    const { ipAddress, userAgent } = getClientInfo(request);
    
    if (!encryptedYwId) {
      return errorResponse('Non autorisé', 401);
    }

    // Check if user is admin
    const adminYwId = await getAdminEncryptedYwId(env);
    if (encryptedYwId !== adminYwId) {
      return errorResponse('Accès refusé - Administrateur uniquement', 403);
    }

    const body = await request.json() as any;
    const { stationCode, stationName, stationType, password } = body;

    if (!stationCode || !stationName || !stationType || !password) {
      return errorResponse('Tous les champs sont requis', 400);
    }

    // Validate station type
    const validTypes = ['minibar', 'couture', 'studio'];
    if (!validTypes.includes(stationType)) {
      return errorResponse('Type de caisse invalide', 400);
    }

    // Check if station code already exists
    const existing = await stationService.getStationByCode(env, stationCode);
    if (existing) {
      return errorResponse('Ce code de caisse existe déjà', 409);
    }

    const station = await stationService.createStation(
      env,
      stationCode,
      stationName,
      stationType,
      password,
      encryptedYwId
    );

    await logAudit(
      env,
      encryptedYwId,
      'create_station',
      'cashier_stations',
      station.id.toString(),
      `Created station: ${stationCode}`,
      ipAddress,
      userAgent
    );

    return successResponse({
      id: station.id,
      station_code: station.station_code,
      station_name: station.station_name,
      station_type: station.station_type,
      is_active: station.is_active
    }, 'Station créée avec succès');
  } catch (error: any) {
    console.error('Create station error:', error);
    return errorResponse(error.message || 'Échec de la création de la station');
  }
}

/**
 * Get all stations (admin only)
 */
export async function handleGetAllStations(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    
    if (!encryptedYwId) {
      return errorResponse('Non autorisé', 401);
    }

    // Check if user is admin
    const adminYwId = await getAdminEncryptedYwId(env);
    if (encryptedYwId !== adminYwId) {
      return errorResponse('Accès refusé - Administrateur uniquement', 403);
    }

    const stations = await stationService.getAllStations(env);
    
    // Remove password hashes from response
    const sanitizedStations = stations.map(station => ({
      id: station.id,
      station_code: station.station_code,
      station_name: station.station_name,
      station_type: station.station_type,
      is_active: station.is_active,
      created_at: station.created_at,
      updated_at: station.updated_at
    }));

    return successResponse(sanitizedStations);
  } catch (error: any) {
    console.error('Get stations error:', error);
    return errorResponse(error.message || 'Échec de la récupération des stations');
  }
}

/**
 * Update station password (admin only)
 */
export async function handleUpdateStationPassword(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    const { ipAddress, userAgent } = getClientInfo(request);
    
    if (!encryptedYwId) {
      return errorResponse('Non autorisé', 401);
    }

    // Check if user is admin
    const adminYwId = await getAdminEncryptedYwId(env);
    if (encryptedYwId !== adminYwId) {
      return errorResponse('Accès refusé - Administrateur uniquement', 403);
    }

    const body = await request.json() as any;
    const { stationId, newPassword } = body;

    if (!stationId || !newPassword) {
      return errorResponse('ID de station et nouveau mot de passe requis', 400);
    }

    await stationService.updateStationPassword(env, stationId, newPassword);

    await logAudit(
      env,
      encryptedYwId,
      'update_station_password',
      'cashier_stations',
      stationId.toString(),
      'Password updated',
      ipAddress,
      userAgent
    );

    return successResponse({}, 'Mot de passe mis à jour avec succès');
  } catch (error: any) {
    console.error('Update station password error:', error);
    return errorResponse(error.message || 'Échec de la mise à jour du mot de passe');
  }
}

/**
 * Toggle station status (admin only)
 */
export async function handleToggleStationStatus(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    const { ipAddress, userAgent } = getClientInfo(request);
    
    if (!encryptedYwId) {
      return errorResponse('Non autorisé', 401);
    }

    // Check if user is admin
    const adminYwId = await getAdminEncryptedYwId(env);
    if (encryptedYwId !== adminYwId) {
      return errorResponse('Accès refusé - Administrateur uniquement', 403);
    }

    const body = await request.json() as any;
    const { stationId, isActive } = body;

    if (stationId === undefined || isActive === undefined) {
      return errorResponse('ID de station et statut requis', 400);
    }

    await stationService.toggleStationStatus(env, stationId, isActive);

    await logAudit(
      env,
      encryptedYwId,
      'toggle_station_status',
      'cashier_stations',
      stationId.toString(),
      `Status set to: ${isActive ? 'active' : 'inactive'}`,
      ipAddress,
      userAgent
    );

    return successResponse({}, 'Statut de la station mis à jour');
  } catch (error: any) {
    console.error('Toggle station status error:', error);
    return errorResponse(error.message || 'Échec de la mise à jour du statut');
  }
}

/**
 * Delete station (admin only)
 */
export async function handleDeleteStation(request: Request, env: Env): Promise<Response> {
  try {
    const { encryptedYwId } = getUserFromHeaders(request);
    const { ipAddress, userAgent } = getClientInfo(request);
    
    if (!encryptedYwId) {
      return errorResponse('Non autorisé', 401);
    }

    // Check if user is admin
    const adminYwId = await getAdminEncryptedYwId(env);
    if (encryptedYwId !== adminYwId) {
      return errorResponse('Accès refusé - Administrateur uniquement', 403);
    }

    const body = await request.json() as any;
    const { stationId } = body;

    if (!stationId) {
      return errorResponse('ID de station requis', 400);
    }

    await stationService.deleteStation(env, stationId);

    await logAudit(
      env,
      encryptedYwId,
      'delete_station',
      'cashier_stations',
      stationId.toString(),
      'Station deleted',
      ipAddress,
      userAgent
    );

    return successResponse({}, 'Station supprimée avec succès');
  } catch (error: any) {
    console.error('Delete station error:', error);
    return errorResponse(error.message || 'Échec de la suppression');
  }
}
