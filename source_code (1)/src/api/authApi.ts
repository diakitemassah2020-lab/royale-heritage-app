const API_BASE_URL = 'https://backend.youware.com';

export interface StationLoginRequest {
  stationCode: string;
  password: string;
}

export interface StationLoginResponse {
  success: boolean;
  data?: {
    id: number;
    station_code: string;
    station_name: string;
    station_type: string;
  };
  error?: string;
  message?: string;
}

export interface CreateStationRequest {
  stationCode: string;
  stationName: string;
  stationType: string;
  password: string;
}

export interface Station {
  id: number;
  station_code: string;
  station_name: string;
  station_type: string;
  is_active: number;
  created_at: string;
  updated_at: string;
}

export interface StationsResponse {
  success: boolean;
  data?: Station[];
  error?: string;
}

export interface LoginRequest {
  identifier: string; // email or phone
  password: string;
}

export interface RegisterRequest {
  email?: string;
  phone?: string;
  password: string;
  displayName?: string;
  photoUrl?: string;
}

export interface AuthResponse {
  success: boolean;
  data?: {
    id: number;
    encrypted_yw_id: string;
    email: string | null;
    phone: string | null;
    display_name: string | null;
    photo_url: string | null;
  };
  error?: string;
  message?: string;
}

export interface UserPermissionsResponse {
  success: boolean;
  data?: Array<{
    id: number;
    name: string;
    resource: string;
    action: string;
    description: string | null;
  }>;
  error?: string;
}

export interface UserRolesResponse {
  success: boolean;
  data?: Array<{
    id: number;
    name: string;
    description: string | null;
  }>;
  error?: string;
}

export interface UserWithRoles {
  id: number;
  encrypted_yw_id: string;
  email: string | null;
  phone: string | null;
  display_name: string | null;
  photo_url: string | null;
  is_active: number;
  created_at: string;
  roles: string[];
}

export interface UsersResponse {
  success: boolean;
  data?: UserWithRoles[];
  error?: string;
}

export interface UserDetailsResponse {
  success: boolean;
  data?: {
    user: any;
    roles: any[];
    permissions: any[];
  };
  error?: string;
}

class AuthApi {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (!response.ok) {
        console.error('Register API error:', result);
      }
      
      return result;
    } catch (error: any) {
      console.error('Register network error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (!response.ok) {
        console.error('Login API error:', result);
      }
      
      return result;
    } catch (error: any) {
      console.error('Login network error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async getCurrentUser(): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/current-user`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Get current user error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async getUserPermissions(): Promise<UserPermissionsResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/user/permissions`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Get user permissions error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async getUserRoles(): Promise<UserRolesResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/user/roles`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Get user roles error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async requestPasswordReset(identifier: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/request-password-reset`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ identifier }),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Password reset request error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async resetPassword(token: string, newPassword: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token, newPassword }),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Password reset error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  // User Management APIs
  async getAllUsers(): Promise<UsersResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Get all users HTTP error:', {
          status: response.status,
          statusText: response.statusText,
          body: errorText.substring(0, 200)
        });
        return {
          success: false,
          error: `Erreur serveur: ${response.status}`,
        };
      }

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const textResponse = await response.text();
        console.error('Get all users non-JSON response:', textResponse.substring(0, 200));
        return {
          success: false,
          error: 'Réponse invalide du serveur',
        };
      }

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Get all users error:', {
        name: error.name,
        message: error.message
      });
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async getUserDetails(userId: number): Promise<UserDetailsResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/details?userId=${userId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Get user details error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async updateUserStatus(userId: number, isActive: boolean): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ userId, isActive }),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Update user status error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async assignRoleToUser(targetUserId: number, roleId: number): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/roles/assign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ targetUserId, roleId }),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Assign role error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async removeRoleFromUser(targetUserId: number, roleId: number): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/roles/remove`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ targetUserId, roleId }),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Remove role error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async getAuditLogs(limit = 100, offset = 0): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/audit-logs?limit=${limit}&offset=${offset}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Get audit logs error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async getRoles(): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/roles`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Check if response is OK
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Get roles HTTP error:', {
          status: response.status,
          statusText: response.statusText,
          body: errorText.substring(0, 200) // Log first 200 chars
        });
        return {
          success: false,
          error: `Erreur serveur: ${response.status} ${response.statusText}`,
        };
      }

      // Check content type before parsing
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const textResponse = await response.text();
        console.error('Get roles non-JSON response:', {
          contentType,
          body: textResponse.substring(0, 200)
        });
        return {
          success: false,
          error: 'Réponse invalide du serveur (non-JSON)',
        };
      }

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Get roles error:', {
        type: error.constructor.name,
        name: error.name,
        message: error.message,
        stack: error.stack
      });
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  // Station management APIs
  async stationLogin(data: StationLoginRequest): Promise<StationLoginResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/station/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Station login error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async createStation(data: CreateStationRequest): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/stations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Create station error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async getStations(): Promise<StationsResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/stations`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Get stations error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async updateStationPassword(stationId: number, newPassword: string): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/stations/password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ stationId, newPassword }),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Update station password error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async toggleStationStatus(stationId: number, isActive: boolean): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/stations/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ stationId, isActive }),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Toggle station status error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async deleteStation(stationId: number): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/stations`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ stationId }),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Delete station error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }

  async changeStationPassword(stationCode: string, currentPassword: string, newPassword: string): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/station/change-password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ stationCode, currentPassword, newPassword }),
      });

      const result = await response.json();
      return result;
    } catch (error: any) {
      console.error('Change station password error:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur',
      };
    }
  }
}

export const authApi = new AuthApi();
