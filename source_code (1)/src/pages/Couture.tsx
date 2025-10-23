import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store';
import { ArrowLeft, Plus, Package, Scissors, Users, Printer, LogOut, UserCheck } from 'lucide-react';
import Receipt from '../components/Receipt';
import type { Clothing, AuthUser } from '../types';

export default function Couture() {
  const [activeTab, setActiveTab] = useState<'stock' | 'habits' | 'atelier'>('stock');
  const { 
    fabricStocks, 
    clothings, 
    tailors,
    clients,
    addFabricStock,
    addClothing,
    addTailor,
    addClientPurchase,
    updateFabricStock,
    updateClothing,
    getClientLoyalty,
    getVIPDiscount,
    getVIPTier
  } = useAppStore();

  const [showStockForm, setShowStockForm] = useState(false);
  const [showClothingForm, setShowClothingForm] = useState(false);
  const [showTailorForm, setShowTailorForm] = useState(false);
  const [receiptData, setReceiptData] = useState<Clothing | null>(null);
  
  const navigate = useNavigate();
  const authUser: AuthUser = JSON.parse(localStorage.getItem('auth_user') || '{}');
  
  const handleLogout = () => {
    localStorage.removeItem('auth_user');
    navigate('/login');
  };

  const handleAddStock = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addFabricStock({
      name: formData.get('name') as string,
      quantity: Number(formData.get('quantity')),
      unit: formData.get('unit') as 'mètre' | 'rouleau',
      minStock: Number(formData.get('minStock')),
      price: Number(formData.get('price')),
      category: formData.get('category') as any,
    });
    setShowStockForm(false);
    e.currentTarget.reset();
  };

  const handleAddClothing = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const clientId = formData.get('clientId') as string;
    const quantity = Number(formData.get('quantity'));
    const baseUnitPrice = Number(formData.get('price'));
    
    // Apply VIP discount if client exists
    let unitPrice = baseUnitPrice;
    let discountApplied = 0;
    if (clientId) {
      discountApplied = getVIPDiscount(clientId);
      unitPrice = baseUnitPrice * (1 - discountApplied / 100);
    }
    
    const totalAmount = quantity * unitPrice;
    
    const newClothing = {
      clientName: formData.get('clientName') as string,
      model: formData.get('model') as string,
      price: unitPrice,
      status: 'en_cours' as const,
      dateOrdered: new Date().toISOString(),
    };
    
    addClothing(newClothing);
    
    // Add client purchase for loyalty tracking
    if (clientId) {
      addClientPurchase({
        clientId,
        quantity,
        unitPrice,
        totalAmount,
        date: new Date().toISOString(),
        module: 'couture',
        notes: `Modèle: ${formData.get('model')}${discountApplied > 0 ? ` (Réduction VIP ${discountApplied}% appliquée)` : ''}`,
      });
      
      // Check loyalty status and VIP level after purchase
      const loyalty = getClientLoyalty(clientId);
      const vipTier = getVIPTier(loyalty.vipLevel);
      
      let message = '';
      if (discountApplied > 0 && vipTier) {
        message += `✨ Réduction VIP ${vipTier.name} de ${discountApplied}% appliquée !\n`;
      }
      if (loyalty.status === 'recompense_disponible' && loyalty.freeItemsEarned > loyalty.freeItemsUsed) {
        message += `🎉 Ce client a gagné ${loyalty.freeItemsEarned - loyalty.freeItemsUsed} habit(s) offert(s) !`;
      }
      if (message) alert(message);
    }
    
    setShowClothingForm(false);
    e.currentTarget.reset();
  };

  const handleAddTailor = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addTailor({
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      specialization: formData.get('specialization') as string,
      active: true,
    });
    setShowTailorForm(false);
    e.currentTarget.reset();
  };

  const handleSellClothing = (clothing: Clothing) => {
    updateClothing(clothing.id, {
      status: 'vendu',
      dateSold: new Date().toISOString(),
    });
    setReceiptData(clothing);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50 p-6">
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
                    description: receiptData.model,
                    price: receiptData.price,
                  },
                ]}
                total={receiptData.price}
                date={new Date().toLocaleDateString('fr-FR')}
              />
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handlePrintReceipt}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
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
              <ArrowLeft className="w-6 h-6 text-purple-900" />
            </Link>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Atelier Couture
              </h1>
              <p className="text-slate-600 mt-1">
                Connecté en tant que <span className="font-semibold">{authUser.name}</span>
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-white text-slate-700 rounded-lg hover:bg-slate-100 transition-colors shadow-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Déconnexion</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('stock')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'stock'
                ? 'bg-white text-purple-700 shadow-lg scale-105'
                : 'bg-white/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            <Package className="w-5 h-5" />
            <span>Stock Tissus</span>
          </button>
          <button
            onClick={() => setActiveTab('habits')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'habits'
                ? 'bg-white text-purple-700 shadow-lg scale-105'
                : 'bg-white/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            <Scissors className="w-5 h-5" />
            <span>Habits</span>
          </button>
          <button
            onClick={() => setActiveTab('atelier')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'atelier'
                ? 'bg-white text-purple-700 shadow-lg scale-105'
                : 'bg-white/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            <Users className="w-5 h-5" />
            <span>Tailleurs</span>
          </button>
        </div>

        {/* Stock Tab */}
        {activeTab === 'stock' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <button
              onClick={() => setShowStockForm(!showStockForm)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-purple-300 text-purple-700 rounded-2xl hover:border-purple-400 hover:bg-purple-50 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Ajouter du stock</span>
            </button>

            {showStockForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddStock}
                className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
              >
                <h3 className="text-xl font-semibold text-slate-800">Nouveau stock</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nom du tissu
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Catégorie
                    </label>
                    <select
                      name="category"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="tissu">Tissu</option>
                      <option value="fil">Fil</option>
                      <option value="bouton">Bouton</option>
                      <option value="accessoire">Accessoire</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Quantité
                    </label>
                    <input
                      name="quantity"
                      type="number"
                      min="0"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Unité
                    </label>
                    <select
                      name="unit"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="mètre">Mètre</option>
                      <option value="rouleau">Rouleau</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Stock minimum
                    </label>
                    <input
                      name="minStock"
                      type="number"
                      min="0"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Ajouter
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowStockForm(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </motion.form>
            )}

            <div className="grid gap-4">
              {fabricStocks.map((stock) => (
                <motion.div
                  key={stock.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">{stock.name}</h3>
                      <p className="text-sm text-slate-600 capitalize">{stock.category}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600">
                        {stock.quantity} {stock.unit}
                      </div>
                      <div className="text-sm text-slate-500">
                        Min: {stock.minStock} {stock.unit}
                      </div>
                      <div className="text-sm font-medium text-slate-700 mt-1">
                        {stock.price.toLocaleString()} FCFA
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Habits Tab */}
        {activeTab === 'habits' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <button
              onClick={() => setShowClothingForm(!showClothingForm)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-purple-300 text-purple-700 rounded-2xl hover:border-purple-400 hover:bg-purple-50 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Nouvelle commande</span>
            </button>

            {showClothingForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddClothing}
                className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
              >
                <h3 className="text-xl font-semibold text-slate-800">Nouvelle commande</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Sélectionner un client
                    </label>
                    <select
                      name="clientId"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Nom complet"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Modèle
                    </label>
                    <input
                      name="model"
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Description du modèle"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Nombre d'habits
                      </label>
                      <input
                        name="quantity"
                        type="number"
                        min="1"
                        defaultValue="1"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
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
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Créer
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowClothingForm(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </motion.form>
            )}

            <div className="grid gap-4">
              {clothings.map((clothing) => (
                <motion.div
                  key={clothing.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">
                        {clothing.clientName}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">{clothing.model}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            clothing.status === 'en_cours'
                              ? 'bg-amber-100 text-amber-700'
                              : clothing.status === 'terminé'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {clothing.status === 'en_cours'
                            ? 'En cours'
                            : clothing.status === 'terminé'
                            ? 'Terminé'
                            : 'Vendu'}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600">
                        {clothing.price.toLocaleString()} FCFA
                      </div>
                      {clothing.status !== 'vendu' && (
                        <button
                          onClick={() => handleSellClothing(clothing)}
                          className="mt-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm"
                        >
                          Marquer comme vendu
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Atelier Tab */}
        {activeTab === 'atelier' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <button
              onClick={() => setShowTailorForm(!showTailorForm)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-purple-300 text-purple-700 rounded-2xl hover:border-purple-400 hover:bg-purple-50 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Ajouter un tailleur</span>
            </button>

            {showTailorForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleAddTailor}
                className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
              >
                <h3 className="text-xl font-semibold text-slate-800">Nouveau tailleur</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nom
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Spécialisation
                    </label>
                    <input
                      name="specialization"
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Ex: Boubous, Costumes, etc."
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Ajouter
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTailorForm(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </motion.form>
            )}

            <div className="grid gap-4">
              {tailors.map((tailor) => (
                <motion.div
                  key={tailor.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl shadow-sm p-6"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">{tailor.name}</h3>
                      <p className="text-sm text-slate-600 mt-1">{tailor.phone}</p>
                      <p className="text-sm text-purple-600 mt-1 font-medium">
                        {tailor.specialization}
                      </p>
                    </div>
                    <div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          tailor.active
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {tailor.active ? 'Actif' : 'Inactif'}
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
