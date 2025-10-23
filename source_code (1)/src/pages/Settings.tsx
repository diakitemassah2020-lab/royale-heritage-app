import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store';
import {
  UserPlus,
  Edit,
  Trash2,
  Save,
  X,
  Users,
  Shield,
  Phone,
  User,
  Award,
  TrendingUp,
  Gift,
  Crown,
  Star,
} from 'lucide-react';
import type { CustomRole, Client, VIPLevel } from '../types';

type TabType = 'roles' | 'clients';

export default function Settings() {
  const [activeTab, setActiveTab] = useState<TabType>('roles');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-stone-50 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Paramètres</h1>
          <p className="text-slate-600">Gérez les rôles et les clients</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-200">
          <button
            onClick={() => setActiveTab('roles')}
            className={`px-6 py-3 font-medium transition-all ${
              activeTab === 'roles'
                ? 'text-slate-800 border-b-2 border-slate-800'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>Gestion des Rôles</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab('clients')}
            className={`px-6 py-3 font-medium transition-all ${
              activeTab === 'clients'
                ? 'text-slate-800 border-b-2 border-slate-800'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              <span>Gestion des Clients</span>
            </div>
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'roles' && <RolesManagement />}
        {activeTab === 'clients' && <ClientsManagement />}
      </motion.div>
    </div>
  );
}

function RolesManagement() {
  const { customRoles, addCustomRole, updateCustomRole, deleteCustomRole } = useAppStore();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: 'User',
    color: 'slate',
    gradient: 'from-slate-700 to-slate-900',
    permissions: {
      dashboard: false,
      couture: false,
      studio: false,
      minibar: false,
    },
  });

  const colorPalettes = [
    { name: 'slate', gradient: 'from-slate-700 to-slate-900', preview: 'bg-slate-800' },
    { name: 'gray', gradient: 'from-gray-600 to-gray-800', preview: 'bg-gray-700' },
    { name: 'zinc', gradient: 'from-zinc-600 to-zinc-800', preview: 'bg-zinc-700' },
    { name: 'stone', gradient: 'from-stone-600 to-stone-800', preview: 'bg-stone-700' },
    { name: 'amber', gradient: 'from-amber-500 to-orange-600', preview: 'bg-amber-600' },
    { name: 'emerald', gradient: 'from-emerald-500 to-teal-600', preview: 'bg-emerald-600' },
  ];

  const iconOptions = ['User', 'Shield', 'Briefcase', 'Coffee', 'Camera', 'Scissors', 'Star'];

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      icon: 'User',
      color: 'slate',
      gradient: 'from-slate-700 to-slate-900',
      permissions: {
        dashboard: false,
        couture: false,
        studio: false,
        minibar: false,
      },
    });
    setIsCreating(false);
    setEditingId(null);
  };

  const handleSubmit = () => {
    if (editingId) {
      updateCustomRole(editingId, formData);
    } else {
      addCustomRole(formData);
    }
    resetForm();
  };

  const handleEdit = (role: CustomRole) => {
    setFormData({
      name: role.name,
      description: role.description,
      icon: role.icon,
      color: role.color,
      gradient: role.gradient,
      permissions: role.permissions,
    });
    setEditingId(role.id);
    setIsCreating(true);
  };

  return (
    <div className="space-y-6">
      {/* Create/Edit Form */}
      {isCreating && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
        >
          <h3 className="text-xl font-semibold text-slate-800 mb-4">
            {editingId ? 'Modifier le rôle' : 'Créer un nouveau rôle'}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Nom du rôle</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                placeholder="Ex: Responsable Boutique"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                rows={2}
                placeholder="Description du rôle..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Couleur</label>
              <div className="grid grid-cols-6 gap-3">
                {colorPalettes.map((palette) => (
                  <button
                    key={palette.name}
                    onClick={() =>
                      setFormData({ ...formData, color: palette.name, gradient: palette.gradient })
                    }
                    className={`h-12 rounded-lg ${palette.preview} transition-all ${
                      formData.color === palette.name
                        ? 'ring-4 ring-slate-300 scale-110'
                        : 'hover:scale-105'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Icône</label>
              <div className="grid grid-cols-7 gap-2">
                {iconOptions.map((icon) => (
                  <button
                    key={icon}
                    onClick={() => setFormData({ ...formData, icon })}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      formData.icon === icon
                        ? 'border-slate-700 bg-slate-100'
                        : 'border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    <span className="text-slate-700">{icon}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Permissions</label>
              <div className="grid grid-cols-2 gap-3">
                {['dashboard', 'couture', 'studio', 'minibar'].map((perm) => (
                  <label key={perm} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.permissions[perm as keyof typeof formData.permissions]}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          permissions: {
                            ...formData.permissions,
                            [perm]: e.target.checked,
                          },
                        })
                      }
                      className="w-5 h-5 text-slate-700 rounded focus:ring-slate-500"
                    />
                    <span className="text-sm text-slate-700 capitalize">{perm}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSubmit}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{editingId ? 'Mettre à jour' : 'Créer'}</span>
              </button>
              <button
                onClick={resetForm}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Create Button */}
      {!isCreating && (
        <button
          onClick={() => setIsCreating(true)}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-slate-300 text-slate-600 rounded-2xl hover:border-slate-400 hover:bg-slate-50 transition-all"
        >
          <UserPlus className="w-5 h-5" />
          <span className="font-medium">Créer un nouveau rôle</span>
        </button>
      )}

      {/* Roles List */}
      <div className="grid gap-4">
        {customRoles.map((role) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center`}>
                  <Shield className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">{role.name}</h3>
                  <p className="text-sm text-slate-600 mt-1">{role.description}</p>
                  <div className="flex gap-2 mt-3">
                    {Object.entries(role.permissions)
                      .filter(([, value]) => value)
                      .map(([key]) => (
                        <span
                          key={key}
                          className="px-3 py-1 bg-slate-100 text-slate-700 text-xs rounded-full capitalize"
                        >
                          {key}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
              {!role.isDefault && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(role)}
                    className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteCustomRole(role.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ClientsManagement() {
  const { clients, addClient, updateClient, deleteClient, getClientLoyalty, getVIPTiers, getVIPTier } = useAppStore();
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showLoyalty, setShowLoyalty] = useState(false);
  const [showVIPInfo, setShowVIPInfo] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
  });

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
    });
    setIsCreating(false);
    setEditingId(null);
  };

  const handleSubmit = () => {
    if (editingId) {
      updateClient(editingId, formData);
    } else {
      addClient(formData);
    }
    resetForm();
  };

  const handleEdit = (client: Client) => {
    setFormData({
      firstName: client.firstName,
      lastName: client.lastName,
      phone: client.phone,
    });
    setEditingId(client.id);
    setIsCreating(true);
  };

  const clientsWithLoyalty = clients.map((client) => ({
    ...client,
    loyalty: getClientLoyalty(client.id),
  }));

  const vipTiers = getVIPTiers();

  const getVIPBadge = (vipLevel: VIPLevel) => {
    if (vipLevel === 'none') return null;
    
    const tier = getVIPTier(vipLevel);
    if (!tier) return null;

    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r ${tier.gradient} text-white rounded-full text-xs font-semibold shadow-md`}>
        {tier.level === 'platinum' ? <Crown className="w-3.5 h-3.5" /> : <Star className="w-3.5 h-3.5" />}
        {tier.name}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Toggle View Buttons */}
      <div className="flex justify-end gap-3">
        <button
          onClick={() => setShowVIPInfo(!showVIPInfo)}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Crown className="w-4 h-4" />
          <span>{showVIPInfo ? 'Fermer Info VIP' : 'Niveaux VIP'}</span>
        </button>
        <button
          onClick={() => setShowLoyalty(!showLoyalty)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
        >
          {showLoyalty ? <Users className="w-4 h-4" /> : <Award className="w-4 h-4" />}
          <span>{showLoyalty ? 'Vue Clients' : 'Tableau Fidélité'}</span>
        </button>
      </div>

      {/* VIP Information Panel */}
      {showVIPInfo && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg border border-purple-200 p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <Crown className="w-8 h-8 text-purple-600" />
            <div>
              <h3 className="text-2xl font-bold text-purple-900">Programme VIP</h3>
              <p className="text-purple-700">Récompenses exclusives pour nos clients fidèles</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {vipTiers.map((tier) => (
              <motion.div
                key={tier.level}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-xl p-5 shadow-md border-2 border-transparent hover:border-purple-300 transition-all"
              >
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${tier.gradient} flex items-center justify-center mb-3`}>
                  {tier.level === 'platinum' ? (
                    <Crown className="w-6 h-6 text-white" />
                  ) : (
                    <Star className="w-6 h-6 text-white" />
                  )}
                </div>
                <h4 className="text-xl font-bold text-slate-800 mb-2">{tier.name}</h4>
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-slate-600">
                    <span className="font-semibold">Seuil:</span> {tier.minSpending.toLocaleString()} FCFA
                  </p>
                  <p className="text-sm font-bold text-emerald-600">
                    {tier.discount}% de réduction
                  </p>
                  <p className="text-sm text-purple-600">
                    +{tier.bonusItems} cadeau{tier.bonusItems > 1 ? 'x' : ''} bonus
                  </p>
                </div>
                <div className="border-t border-slate-200 pt-3">
                  <p className="text-xs font-semibold text-slate-700 mb-2">Avantages:</p>
                  <ul className="space-y-1">
                    {tier.benefits.map((benefit, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start gap-1">
                        <span className="text-emerald-500 mt-0.5">✓</span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Loyalty Table View */}
      {showLoyalty && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
        >
          <div className="p-6 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-stone-50">
            <h3 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              Tableau de Suivi Fidélité
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              3 habits offerts automatiquement après 30 achats
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Client</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">Téléphone</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Niveau VIP</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Total Achats</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-slate-700">Montant Dépensé</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Habits Offerts</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-700">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {clientsWithLoyalty.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-slate-500">
                      Aucun client enregistré
                    </td>
                  </tr>
                ) : (
                  clientsWithLoyalty.map((client) => (
                    <tr key={client.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-800">
                          {client.firstName} {client.lastName}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{client.phone}</td>
                      <td className="px-6 py-4 text-center">
                        {getVIPBadge(client.loyalty.vipLevel) || (
                          <span className="text-slate-400 text-sm">Standard</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
                          <span className="font-semibold">{client.loyalty.totalPurchasedItems}</span>
                          <span className="text-xs">habits</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-800">
                        {client.loyalty.totalSpent.toLocaleString()} FCFA
                      </td>
                      <td className="px-6 py-4 text-center">
                        {client.loyalty.freeItemsEarned > 0 ? (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full">
                            <Gift className="w-3.5 h-3.5" />
                            <span className="font-semibold">{client.loyalty.freeItemsEarned}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {client.loyalty.status === 'recompense_disponible' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                            <Award className="w-4 h-4" />
                            Récompense disponible
                          </span>
                        )}
                        {client.loyalty.status === 'proche_recompense' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 text-amber-700 rounded-full text-sm font-medium">
                            <TrendingUp className="w-4 h-4" />
                            Proche ({30 - (client.loyalty.totalPurchasedItems % 30)} restants)
                          </span>
                        )}
                        {client.loyalty.status === 'standard' && (
                          <span className="inline-flex items-center px-3 py-1.5 bg-slate-100 text-slate-600 rounded-full text-sm">
                            Standard
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Standard Client Management View */}
      {!showLoyalty && (
        <>
          {/* Create/Edit Form */}
          {isCreating && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
            >
              <h3 className="text-xl font-semibold text-slate-800 mb-4">
                {editingId ? 'Modifier le client' : 'Ajouter un nouveau client'}
              </h3>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Prénom</label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                      placeholder="Prénom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Nom</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                      placeholder="Nom"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Numéro de téléphone
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                    placeholder="+221 XX XXX XX XX"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={handleSubmit}
                    disabled={!formData.firstName || !formData.lastName || !formData.phone}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save className="w-4 h-4" />
                    <span>{editingId ? 'Mettre à jour' : 'Ajouter'}</span>
                  </button>
                  <button
                    onClick={resetForm}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Create Button */}
          {!isCreating && (
            <button
              onClick={() => setIsCreating(true)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-slate-300 text-slate-600 rounded-2xl hover:border-slate-400 hover:bg-slate-50 transition-all"
            >
              <UserPlus className="w-5 h-5" />
              <span className="font-medium">Ajouter un nouveau client</span>
            </button>
          )}

          {/* Clients List */}
          <div className="grid gap-4">
            {clients.map((client) => {
              const loyalty = getClientLoyalty(client.id);
              return (
                <motion.div
                  key={client.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                        <User className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-slate-800">
                          {client.firstName} {client.lastName}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-sm text-slate-600">
                          <Phone className="w-4 h-4" />
                          <span>{client.phone}</span>
                        </div>
                        <div className="flex gap-3 mt-3">
                          <div className="px-3 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                            {loyalty.totalPurchasedItems} habits achetés
                          </div>
                          <div className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs rounded-full">
                            {loyalty.totalSpent.toLocaleString()} FCFA
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(client)}
                        className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteClient(client.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
