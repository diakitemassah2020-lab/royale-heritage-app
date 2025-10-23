import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Key, Power, Search, Store, Coffee, Camera, X } from 'lucide-react';
import { authApi, Station } from '../api/authApi';

export default function AdminStations() {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  
  // Form states
  const [formData, setFormData] = useState({
    stationCode: '',
    stationName: '',
    stationType: 'minibar',
    password: '',
  });
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchStations();
  }, []);

  const fetchStations = async () => {
    setLoading(true);
    const response = await authApi.getStations();
    if (response.success && response.data) {
      setStations(response.data);
    }
    setLoading(false);
  };

  const handleCreateStation = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.stationCode || !formData.stationName || !formData.password) {
      setError('Tous les champs sont requis');
      return;
    }

    const response = await authApi.createStation(formData);
    if (response.success) {
      setSuccess('Caisse créée avec succès');
      setShowCreateModal(false);
      setFormData({ stationCode: '', stationName: '', stationType: 'minibar', password: '' });
      fetchStations();
    } else {
      setError(response.error || 'Échec de la création');
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStation || !newPassword) return;

    const response = await authApi.updateStationPassword(selectedStation.id, newPassword);
    if (response.success) {
      setSuccess('Mot de passe mis à jour');
      setShowPasswordModal(false);
      setNewPassword('');
      setSelectedStation(null);
    } else {
      setError(response.error || 'Échec de la mise à jour');
    }
  };

  const handleToggleStatus = async (stationId: number, currentStatus: number) => {
    const response = await authApi.toggleStationStatus(stationId, currentStatus === 0);
    if (response.success) {
      fetchStations();
    }
  };

  const handleDeleteStation = async (stationId: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette caisse ?')) return;

    const response = await authApi.deleteStation(stationId);
    if (response.success) {
      setSuccess('Caisse supprimée');
      fetchStations();
    } else {
      setError(response.error || 'Échec de la suppression');
    }
  };

  const filteredStations = stations.filter(station =>
    station.station_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    station.station_code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStationIcon = (type: string) => {
    switch (type) {
      case 'minibar': return <Coffee className="w-5 h-5" />;
      case 'couture': return <Store className="w-5 h-5" />;
      case 'studio': return <Camera className="w-5 h-5" />;
      default: return <Store className="w-5 h-5" />;
    }
  };

  const getStationTypeName = (type: string) => {
    switch (type) {
      case 'minibar': return 'Mini-bar';
      case 'couture': return 'Couture';
      case 'studio': return 'Studio Photo';
      default: return type;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-neutral-50 to-zinc-50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">
            Gestion des Caisses
          </h1>
          <p className="text-lg text-stone-600">
            Créez et gérez les codes d'accès pour chaque caisse
          </p>
        </motion.div>

        {/* Alerts */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 bg-red-50 border-2 border-red-200 text-red-800 px-6 py-4 rounded-2xl"
            >
              {error}
            </motion.div>
          )}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 bg-green-50 border-2 border-green-200 text-green-800 px-6 py-4 rounded-2xl"
            >
              {success}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher une caisse..."
              className="w-full pl-12 pr-6 py-4 border-2 border-stone-200 rounded-2xl focus:ring-2 focus:ring-stone-400 focus:border-transparent bg-white"
            />
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-8 py-4 bg-stone-800 text-white rounded-2xl hover:bg-stone-700 transition-colors font-semibold"
          >
            <Plus className="w-5 h-5" />
            Nouvelle Caisse
          </button>
        </div>

        {/* Stations Grid */}
        {loading ? (
          <div className="text-center py-12 text-stone-600">Chargement...</div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredStations.map((station, index) => (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow-lg border-2 border-stone-200 p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-stone-100 flex items-center justify-center text-stone-700">
                      {getStationIcon(station.station_type)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-stone-800">{station.station_name}</h3>
                      <p className="text-sm text-stone-500">{getStationTypeName(station.station_type)}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleToggleStatus(station.id, station.is_active)}
                    className={`p-2 rounded-lg transition-colors ${
                      station.is_active === 1
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-red-100 text-red-700 hover:bg-red-200'
                    }`}
                  >
                    <Power className="w-4 h-4" />
                  </button>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-stone-500 mb-1">Code de caisse</div>
                  <div className="font-mono font-bold text-xl text-stone-800">{station.station_code}</div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedStation(station);
                      setShowPasswordModal(true);
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-stone-100 text-stone-700 rounded-xl hover:bg-stone-200 transition-colors text-sm font-medium"
                  >
                    <Key className="w-4 h-4" />
                    Mot de passe
                  </button>
                  <button
                    onClick={() => handleDeleteStation(station.id)}
                    className="px-4 py-3 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Create Station Modal */}
        <AnimatePresence>
          {showCreateModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50"
              onClick={() => setShowCreateModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl p-8 max-w-md w-full"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-stone-800">Nouvelle Caisse</h2>
                  <button
                    onClick={() => setShowCreateModal(false)}
                    className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleCreateStation} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Code de caisse
                    </label>
                    <input
                      type="text"
                      value={formData.stationCode}
                      onChange={(e) => setFormData({ ...formData, stationCode: e.target.value })}
                      placeholder="Ex: MINI001"
                      className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Nom de la caisse
                    </label>
                    <input
                      type="text"
                      value={formData.stationName}
                      onChange={(e) => setFormData({ ...formData, stationName: e.target.value })}
                      placeholder="Ex: Mini-bar Principal"
                      className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Type de caisse
                    </label>
                    <select
                      value={formData.stationType}
                      onChange={(e) => setFormData({ ...formData, stationType: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                    >
                      <option value="minibar">Mini-bar</option>
                      <option value="couture">Couture</option>
                      <option value="studio">Studio Photo</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Mot de passe
                    </label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-stone-800 text-white rounded-xl hover:bg-stone-700 transition-colors font-semibold"
                  >
                    Créer la caisse
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Update Password Modal */}
        <AnimatePresence>
          {showPasswordModal && selectedStation && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50"
              onClick={() => {
                setShowPasswordModal(false);
                setSelectedStation(null);
                setNewPassword('');
              }}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl p-8 max-w-md w-full"
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-stone-800">Changer le mot de passe</h2>
                  <button
                    onClick={() => {
                      setShowPasswordModal(false);
                      setSelectedStation(null);
                      setNewPassword('');
                    }}
                    className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mb-6">
                  <p className="text-stone-600">
                    Caisse: <span className="font-semibold">{selectedStation.station_name}</span>
                  </p>
                  <p className="text-stone-600">
                    Code: <span className="font-mono font-semibold">{selectedStation.station_code}</span>
                  </p>
                </div>

                <form onSubmit={handleUpdatePassword} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">
                      Nouveau mot de passe
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 border-2 border-stone-200 rounded-xl focus:ring-2 focus:ring-stone-400 focus:border-transparent"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-stone-800 text-white rounded-xl hover:bg-stone-700 transition-colors font-semibold"
                  >
                    Mettre à jour
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
