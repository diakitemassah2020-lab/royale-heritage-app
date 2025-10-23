import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Users, 
  UserPlus, 
  Shield, 
  Clock, 
  Search, 
  Filter,
  Check,
  X,
  ChevronDown,
  ArrowLeft,
  Eye,
  Activity
} from 'lucide-react';
import { authApi, type UserWithRoles } from '../api/authApi';
import { LoadingDots } from '../components/LoadingSpinner';

export default function AdminUsers() {
  const navigate = useNavigate();
  
  const [users, setUsers] = useState<UserWithRoles[]>([]);
  const [roles, setRoles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserWithRoles | null>(null);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [usersResponse, rolesResponse] = await Promise.all([
        authApi.getAllUsers(),
        authApi.getRoles()
      ]);

      if (usersResponse.success && usersResponse.data) {
        setUsers(usersResponse.data);
      }

      if (rolesResponse.success && rolesResponse.data) {
        setRoles(rolesResponse.data);
      }
    } catch (error: any) {
      console.error('Load data error:', error);
      setError('Erreur de chargement des données');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAssignRole = async () => {
    if (!selectedUser || !selectedRole) return;

    try {
      const response = await authApi.assignRoleToUser(selectedUser.id, selectedRole);
      
      if (response.success) {
        await loadData();
        setShowRoleModal(false);
        setSelectedUser(null);
        setSelectedRole(null);
      } else {
        setError(response.error || 'Erreur lors de l\'attribution du rôle');
      }
    } catch (error: any) {
      console.error('Assign role error:', error);
      setError('Erreur de connexion');
    }
  };

  const handleToggleStatus = async (userId: number, currentStatus: number) => {
    try {
      const response = await authApi.updateUserStatus(userId, currentStatus === 0);
      
      if (response.success) {
        await loadData();
      } else {
        setError(response.error || 'Erreur lors de la mise à jour du statut');
      }
    } catch (error: any) {
      console.error('Toggle status error:', error);
      setError('Erreur de connexion');
    }
  };

  const filteredUsers = users.filter(user => {
    const searchLower = searchTerm.toLowerCase();
    return (
      user.display_name?.toLowerCase().includes(searchLower) ||
      user.email?.toLowerCase().includes(searchLower) ||
      user.phone?.includes(searchTerm)
    );
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-stone-100 via-neutral-50 to-zinc-100 flex items-center justify-center">
        <LoadingDots color="#44403c" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-neutral-50 to-zinc-100">
      {/* Header */}
      <header className="bg-white/70 backdrop-blur-xl border-b border-stone-200/50 shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 hover:bg-stone-100 rounded-xl transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-stone-600" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-stone-700 to-stone-900 flex items-center justify-center shadow-lg">
                  <Users className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-stone-900 tracking-tight">
                    Gestion des Utilisateurs
                  </h1>
                  <p className="text-stone-600 text-sm">
                    {users.length} utilisateur{users.length > 1 ? 's' : ''} inscrit{users.length > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>
            
            <Link
              to="/register"
              className="px-5 py-2.5 bg-stone-900 text-white rounded-xl hover:bg-stone-800 transition-all duration-300 hover:scale-105 hover:shadow-lg flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              <span>Nouvel utilisateur</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-red-50 border-2 border-red-200 text-red-800 px-4 py-3 rounded-2xl text-sm"
          >
            {error}
          </motion.div>
        )}

        {/* Search and Filter */}
        <div className="mb-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-lg p-6 border border-stone-200">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <input
                type="text"
                placeholder="Rechercher par nom, email ou téléphone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-6 py-3 border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-all bg-white text-stone-800 placeholder-stone-400"
              />
            </div>
            <button className="px-6 py-3 border-2 border-stone-200 rounded-2xl hover:bg-stone-50 transition-colors flex items-center gap-2">
              <Filter className="w-5 h-5 text-stone-600" />
              <span className="text-stone-700 font-medium">Filtres</span>
            </button>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-stone-50 border-b border-stone-200">
                  <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">
                    Rôles
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-stone-700 uppercase tracking-wider">
                    Créé le
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-semibold text-stone-700 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {filteredUsers.map((user, index) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-stone-50 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-stone-600 to-stone-800 flex items-center justify-center text-white font-bold">
                          {user.display_name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div>
                          <div className="font-semibold text-stone-900">
                            {user.display_name || 'Utilisateur sans nom'}
                          </div>
                          <div className="text-xs text-stone-500">
                            ID: {user.id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        {user.email && (
                          <div className="text-stone-700">{user.email}</div>
                        )}
                        {user.phone && (
                          <div className="text-stone-600">{user.phone}</div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        {user.roles && user.roles.length > 0 ? (
                          user.roles.map((role, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-stone-100 text-stone-700 text-xs font-medium rounded-lg"
                            >
                              {role}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-stone-400 italic">Aucun rôle</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleToggleStatus(user.id, user.is_active)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-medium text-xs transition-colors ${
                          user.is_active === 1
                            ? 'bg-green-100 text-green-800 hover:bg-green-200'
                            : 'bg-red-100 text-red-800 hover:bg-red-200'
                        }`}
                      >
                        {user.is_active === 1 ? (
                          <>
                            <Check className="w-4 h-4" />
                            Actif
                          </>
                        ) : (
                          <>
                            <X className="w-4 h-4" />
                            Inactif
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-stone-600">
                        <Clock className="w-4 h-4" />
                        {new Date(user.created_at).toLocaleDateString('fr-FR')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedUser(user);
                            setShowRoleModal(true);
                          }}
                          className="p-2 bg-stone-100 text-stone-700 rounded-xl hover:bg-stone-200 transition-colors"
                          title="Gérer les rôles"
                        >
                          <Shield className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => navigate(`/admin/users/${user.id}`)}
                          className="p-2 bg-stone-100 text-stone-700 rounded-xl hover:bg-stone-200 transition-colors"
                          title="Voir les détails"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredUsers.length === 0 && (
            <div className="py-12 text-center">
              <Users className="w-12 h-12 text-stone-300 mx-auto mb-4" />
              <p className="text-stone-500">Aucun utilisateur trouvé</p>
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border-2 border-stone-200 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-stone-600 text-sm font-medium mb-2">Total Utilisateurs</p>
                <p className="text-3xl font-bold text-stone-900">{users.length}</p>
              </div>
              <Users className="w-12 h-12 text-stone-300" />
            </div>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border-2 border-stone-200 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-stone-600 text-sm font-medium mb-2">Utilisateurs Actifs</p>
                <p className="text-3xl font-bold text-green-600">
                  {users.filter(u => u.is_active === 1).length}
                </p>
              </div>
              <Check className="w-12 h-12 text-green-300" />
            </div>
          </div>
          
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border-2 border-stone-200 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-stone-600 text-sm font-medium mb-2">Utilisateurs Inactifs</p>
                <p className="text-3xl font-bold text-red-600">
                  {users.filter(u => u.is_active === 0).length}
                </p>
              </div>
              <X className="w-12 h-12 text-red-300" />
            </div>
          </div>
        </div>
      </main>

      {/* Role Assignment Modal */}
      {showRoleModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8"
          >
            <h3 className="text-2xl font-bold text-stone-900 mb-6">
              Assigner un rôle
            </h3>
            
            <div className="mb-6">
              <p className="text-stone-600 mb-4">
                Utilisateur : <span className="font-semibold text-stone-900">{selectedUser.display_name}</span>
              </p>
              
              <div className="space-y-2">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`w-full p-4 rounded-2xl border-2 transition-all text-left ${
                      selectedRole === role.id
                        ? 'border-stone-800 bg-stone-50'
                        : 'border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <div className="font-semibold text-stone-900">{role.name}</div>
                    <div className="text-sm text-stone-600 mt-1">{role.description}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowRoleModal(false);
                  setSelectedUser(null);
                  setSelectedRole(null);
                }}
                className="flex-1 px-6 py-3 border-2 border-stone-200 rounded-2xl hover:bg-stone-50 transition-colors font-semibold text-stone-700"
              >
                Annuler
              </button>
              <button
                onClick={handleAssignRole}
                disabled={!selectedRole}
                className={`flex-1 px-6 py-3 rounded-2xl font-semibold transition-colors ${
                  selectedRole
                    ? 'bg-stone-900 text-white hover:bg-stone-800'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                Assigner
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
