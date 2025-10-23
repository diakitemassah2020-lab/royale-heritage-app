import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store';
import { ArrowLeft, Plus, Camera, Calendar, Package, Printer, LogOut } from 'lucide-react';
import Receipt from '../components/Receipt';
import type { PhotoSession, AuthUser } from '../types';

export default function Studio() {
  const [activeTab, setActiveTab] = useState<'sessions' | 'equipment'>('sessions');
  const { 
    photoSessions, 
    studioEquipment,
    clients,
    addPhotoSession,
    addStudioEquipment,
    addClientPurchase,
    deletePhotoSession,
    getClientLoyalty
  } = useAppStore();

  const [showSessionForm, setShowSessionForm] = useState(false);
  const [showEquipmentForm, setShowEquipmentForm] = useState(false);
  const [receiptData, setReceiptData] = useState<PhotoSession | null>(null);
  
  const navigate = useNavigate();
  const authUser: AuthUser = JSON.parse(localStorage.getItem('auth_user') || '{}');
  
  const handleLogout = () => {
    localStorage.removeItem('auth_user');
    navigate('/login');
  };

  const handleAddSession = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const clientId = formData.get('clientId') as string;
    const quantity = Number(formData.get('quantity'));
    const unitPrice = Number(formData.get('price'));
    const totalAmount = quantity * unitPrice;
    
    addPhotoSession({
      clientName: formData.get('clientName') as string,
      serviceType: formData.get('serviceType') as any,
      price: unitPrice,
      date: new Date().toISOString(),
      duration: Number(formData.get('duration')) || undefined,
      notes: (formData.get('notes') as string) || undefined,
    });
    
    // Add client purchase for loyalty tracking
    if (clientId) {
      addClientPurchase({
        clientId,
        quantity,
        unitPrice,
        totalAmount,
        date: new Date().toISOString(),
        module: 'studio',
        notes: `Service: ${formData.get('serviceType')}`,
      });
      
      // Check loyalty status after purchase
      const loyalty = getClientLoyalty(clientId);
      if (loyalty.status === 'recompense_disponible' && loyalty.freeItemsEarned > loyalty.freeItemsUsed) {
        alert(`🎉 Ce client a gagné ${loyalty.freeItemsEarned - loyalty.freeItemsUsed} service(s) offert(s) !`);
      }
    }
    
    setShowSessionForm(false);
    e.currentTarget.reset();
  };

  const handleAddEquipment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addStudioEquipment({
      name: formData.get('name') as string,
      category: formData.get('category') as any,
      status: 'disponible',
      purchaseDate: new Date().toISOString(),
    });
    setShowEquipmentForm(false);
    e.currentTarget.reset();
  };

  const todaySales = photoSessions
    .filter(s => new Date(s.date).toDateString() === new Date().toDateString())
    .reduce((sum, s) => sum + s.price, 0);

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-sky-50 p-6">
      {/* Receipt Modal */}
      <AnimatePresence>
        {receiptData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setReceiptData(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <Receipt
                clientName={receiptData.clientName}
                items={[
                  {
                    description: `${receiptData.serviceType} ${receiptData.duration ? `(${receiptData.duration} min)` : ''}`,
                    price: receiptData.price,
                  },
                ]}
                total={receiptData.price}
                date={new Date().toLocaleDateString('fr-FR')}
              />
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handlePrintReceipt}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Printer className="w-5 h-5" />
                  <span>Imprimer</span>
                </button>
                <button
                  onClick={() => setReceiptData(null)}
                  className="px-4 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="p-2 hover:bg-white/50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-blue-900" />
            </Link>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Studio Photo
              </h1>
              <p className="text-slate-600 mt-1">
                Connecté en tant que <span className="font-semibold">{authUser.name}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-slate-600">Ventes du jour</p>
              <p className="text-2xl font-bold text-blue-600">{todaySales.toLocaleString()} FCFA</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-lg hover:bg-slate-100 transition-colors shadow-sm"
            >
              <LogOut className="w-4 h-4" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('sessions')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'sessions'
                ? 'bg-white text-blue-700 shadow-lg scale-105'
                : 'bg-white/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            <Camera className="w-5 h-5" />
            <span>Sessions</span>
          </button>
          <button
            onClick={() => setActiveTab('equipment')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'equipment'
                ? 'bg-white text-blue-700 shadow-lg scale-105'
                : 'bg-white/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            <Package className="w-5 h-5" />
            <span>Équipement</span>
          </button>
        </div>

        {/* Sessions Tab */}
        {activeTab === 'sessions' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <button
              onClick={() => setShowSessionForm(!showSessionForm)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-blue-300 text-blue-700 rounded-2xl hover:border-blue-400 hover:bg-blue-50 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Nouvelle session</span>
            </button>

            {showSessionForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddSession}
                className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
              >
                <h3 className="text-xl font-semibold text-slate-800">Nouvelle session</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Sélectionner un client
                    </label>
                    <select
                      name="clientId"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Client anonyme</option>
                      {clients.map((client) => (
                        <option key={client.id} value={client.id}>
                          {client.firstName} {client.lastName} - {client.phone}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nom du client (si anonyme)
                    </label>
                    <input
                      name="clientName"
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Nom complet"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Type de service
                    </label>
                    <select
                      name="serviceType"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="shooting">Shooting</option>
                      <option value="impression">Impression</option>
                      <option value="vidéo">Vidéo</option>
                      <option value="retouche">Retouche</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Quantité de services
                      </label>
                      <input
                        name="quantity"
                        type="number"
                        min="1"
                        defaultValue="1"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Prix unitaire (FCFA)
                      </label>
                      <input
                        name="price"
                        type="number"
                        min="0"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Durée (minutes)
                    </label>
                    <input
                      name="duration"
                      type="number"
                      min="0"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Notes
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Notes supplémentaires..."
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Créer
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSessionForm(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </motion.form>
            )}

            <div className="grid gap-4">
              {photoSessions.map((session) => (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm p-6"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-slate-800">
                        {session.clientName}
                      </h3>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium capitalize">
                          {session.serviceType}
                        </span>
                        {session.duration && (
                          <span className="text-sm text-slate-600">
                            {session.duration} minutes
                          </span>
                        )}
                      </div>
                      {session.notes && (
                        <p className="text-sm text-slate-600 mt-2">{session.notes}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">
                        {session.price.toLocaleString()} FCFA
                      </div>
                      <button
                        onClick={() => setReceiptData(session)}
                        className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                      >
                        Imprimer reçu
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Equipment Tab */}
        {activeTab === 'equipment' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <button
              onClick={() => setShowEquipmentForm(!showEquipmentForm)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-blue-300 text-blue-700 rounded-2xl hover:border-blue-400 hover:bg-blue-50 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Ajouter équipement</span>
            </button>

            {showEquipmentForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddEquipment}
                className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
              >
                <h3 className="text-xl font-semibold text-slate-800">Nouvel équipement</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nom
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Catégorie
                    </label>
                    <select
                      name="category"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="caméra">Caméra</option>
                      <option value="éclairage">Éclairage</option>
                      <option value="fond">Fond</option>
                      <option value="accessoire">Accessoire</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Ajouter
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowEquipmentForm(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </motion.form>
            )}

            <div className="grid gap-4">
              {studioEquipment.map((equip) => (
                <motion.div
                  key={equip.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">{equip.name}</h3>
                      <p className="text-sm text-slate-600 capitalize">{equip.category}</p>
                    </div>
                    <div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          equip.status === 'disponible'
                            ? 'bg-emerald-100 text-emerald-700'
                            : equip.status === 'en_utilisation'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-amber-100 text-amber-700'
                        }`}
                      >
                        {equip.status === 'disponible'
                          ? 'Disponible'
                          : equip.status === 'en_utilisation'
                          ? 'En utilisation'
                          : 'En maintenance'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
