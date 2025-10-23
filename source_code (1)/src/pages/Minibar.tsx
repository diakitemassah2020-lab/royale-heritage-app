import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { ArrowLeft, Plus, Coffee, Gamepad2, Package, Printer, LogOut } from 'lucide-react';
import Receipt from '../components/Receipt';
import type { BeverageSale, GameSession, AuthUser } from '../types';

export default function Minibar() {
  const [activeTab, setActiveTab] = useState<'sales' | 'stock' | 'games'>('sales');
  const { 
    beverages, 
    beverageSales,
    gameSessions,
    clients,
    addBeverage,
    addBeverageSale,
    addGameSession,
    addClientPurchase,
    updateBeverage,
    getClientLoyalty
  } = useAppStore();

  const [showBeverageForm, setShowBeverageForm] = useState(false);
  const [showSaleForm, setShowSaleForm] = useState(false);
  const [showGameForm, setShowGameForm] = useState(false);
  const [beverageReceiptData, setBeverageReceiptData] = useState<BeverageSale | null>(null);
  const [gameReceiptData, setGameReceiptData] = useState<GameSession | null>(null);
  
  const navigate = useNavigate();
  const authUser: AuthUser = JSON.parse(localStorage.getItem('auth_user') || '{}');
  
  const handleLogout = () => {
    localStorage.removeItem('auth_user');
    navigate('/login');
  };

  const handleAddBeverage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    addBeverage({
      name: formData.get('name') as string,
      category: formData.get('category') as any,
      stock: Number(formData.get('stock')),
      minStock: Number(formData.get('minStock')),
      price: Number(formData.get('price')),
      unitType: formData.get('unitType') as any,
    });
    setShowBeverageForm(false);
    e.currentTarget.reset();
  };

  const handleAddSale = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const beverageId = formData.get('beverageId') as string;
    const quantity = Number(formData.get('quantity'));
    const clientId = formData.get('clientId') as string;
    const beverage = beverages.find(b => b.id === beverageId);
    
    if (beverage && beverage.stock >= quantity) {
      const totalPrice = beverage.price * quantity;
      
      addBeverageSale({
        beverageId,
        quantity,
        totalPrice,
        date: new Date().toISOString(),
      });
      
      // Add client purchase for loyalty tracking
      if (clientId) {
        addClientPurchase({
          clientId,
          quantity,
          unitPrice: beverage.price,
          totalAmount: totalPrice,
          date: new Date().toISOString(),
          module: 'minibar',
          notes: `Boisson: ${beverage.name}`,
        });
        
        // Check loyalty status after purchase
        const loyalty = getClientLoyalty(clientId);
        if (loyalty.status === 'recompense_disponible' && loyalty.freeItemsEarned > loyalty.freeItemsUsed) {
          alert(`🎉 Ce client a gagné ${loyalty.freeItemsEarned - loyalty.freeItemsUsed} boisson(s) offerte(s) !`);
        }
      }
      
      setBeverageReceiptData({
        id: Date.now().toString(),
        beverageId,
        quantity,
        totalPrice,
        date: new Date().toISOString(),
      });
      setShowSaleForm(false);
      e.currentTarget.reset();
    } else {
      alert('Stock insuffisant!');
    }
  };

  const handleAddGameSession = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const clientId = formData.get('clientId') as string;
    const duration = Number(formData.get('duration'));
    const pricePerHour = Number(formData.get('pricePerHour'));
    const totalPrice = (duration / 60) * pricePerHour;
    
    const gameSession = {
      clientName: (formData.get('clientName') as string) || undefined,
      duration,
      pricePerHour,
      totalPrice,
      gameType: formData.get('gameType') as 'PlayStation' | 'autre',
      date: new Date().toISOString(),
    };
    
    addGameSession(gameSession);
    
    // Add client purchase for loyalty tracking
    if (clientId) {
      // For game sessions, 1 hour = 1 item in loyalty
      const itemQuantity = Math.ceil(duration / 60);
      
      addClientPurchase({
        clientId,
        quantity: itemQuantity,
        unitPrice: pricePerHour,
        totalAmount: totalPrice,
        date: new Date().toISOString(),
        module: 'minibar',
        notes: `Jeu: ${formData.get('gameType')} - ${duration} min`,
      });
      
      // Check loyalty status after purchase
      const loyalty = getClientLoyalty(clientId);
      if (loyalty.status === 'recompense_disponible' && loyalty.freeItemsEarned > loyalty.freeItemsUsed) {
        alert(`🎉 Ce client a gagné ${loyalty.freeItemsEarned - loyalty.freeItemsUsed} heure(s) offerte(s) !`);
      }
    }
    
    setGameReceiptData({
      id: Date.now().toString(),
      ...gameSession,
    });
    setShowGameForm(false);
    e.currentTarget.reset();
  };

  const todaySales = beverageSales
    .filter(s => new Date(s.date).toDateString() === new Date().toDateString())
    .reduce((sum, s) => sum + s.totalPrice, 0);

  const todayGameRevenue = gameSessions
    .filter(s => new Date(s.date).toDateString() === new Date().toDateString())
    .reduce((sum, s) => sum + s.totalPrice, 0);

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-6">
      {/* Beverage Receipt Modal */}
      {beverageReceiptData && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setBeverageReceiptData(null)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Receipt
              clientName="Client"
              items={[
                {
                  description: beverages.find(b => b.id === beverageReceiptData.beverageId)?.name || 'Boisson',
                  price: beverageReceiptData.totalPrice,
                },
              ]}
              total={beverageReceiptData.totalPrice}
              date={new Date().toLocaleDateString('fr-FR')}
            />
            <div className="flex gap-3 mt-6">
              <button
                onClick={handlePrintReceipt}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
              >
                <Printer className="w-5 h-5" />
                <span>Imprimer</span>
              </button>
              <button
                onClick={() => setBeverageReceiptData(null)}
                className="px-4 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Game Receipt Modal */}
      {gameReceiptData && (
        <div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          onClick={() => setGameReceiptData(null)}
        >
          <div 
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <Receipt
              clientName={gameReceiptData.clientName || 'Client'}
              items={[
                {
                  description: `${gameReceiptData.gameType} - ${gameReceiptData.duration} minutes`,
                  price: gameReceiptData.totalPrice,
                },
              ]}
              total={gameReceiptData.totalPrice}
              date={new Date().toLocaleDateString('fr-FR')}
            />
            <div className="flex gap-3 mt-6">
              <button
                onClick={handlePrintReceipt}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
              >
                <Printer className="w-5 h-5" />
                <span>Imprimer</span>
              </button>
              <button
                onClick={() => setGameReceiptData(null)}
                className="px-4 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link
              to="/dashboard"
              className="p-2 hover:bg-white/50 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-amber-900" />
            </Link>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Mini-bar / Game Center
              </h1>
              <p className="text-slate-600 mt-1">
                Connecté en tant que <span className="font-semibold">{authUser.name}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-slate-600">Ventes du jour</p>
              <p className="text-2xl font-bold text-amber-600">
                {(todaySales + todayGameRevenue).toLocaleString()} FCFA
              </p>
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
            onClick={() => setActiveTab('sales')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'sales'
                ? 'bg-white text-amber-700 shadow-lg scale-105'
                : 'bg-white/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            <Coffee className="w-5 h-5" />
            <span>Ventes</span>
          </button>
          <button
            onClick={() => setActiveTab('stock')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'stock'
                ? 'bg-white text-amber-700 shadow-lg scale-105'
                : 'bg-white/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            <Package className="w-5 h-5" />
            <span>Stock</span>
          </button>
          <button
            onClick={() => setActiveTab('games')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
              activeTab === 'games'
                ? 'bg-white text-amber-700 shadow-lg scale-105'
                : 'bg-white/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            <Gamepad2 className="w-5 h-5" />
            <span>Jeux</span>
          </button>
        </div>

        {/* Sales Tab */}
        {activeTab === 'sales' && (
          <div className="space-y-6">
            <button
              onClick={() => setShowSaleForm(!showSaleForm)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-amber-300 text-amber-700 rounded-2xl hover:border-amber-400 hover:bg-amber-50 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Nouvelle vente</span>
            </button>

            {showSaleForm && (
              <form
                onSubmit={handleAddSale}
                className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
              >
                <h3 className="text-xl font-semibold text-slate-800">Nouvelle vente</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Sélectionner un client
                    </label>
                    <select
                      name="clientId"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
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
                      Boisson
                    </label>
                    <select
                      name="beverageId"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Sélectionner une boisson</option>
                      {beverages.map((bev) => (
                        <option key={bev.id} value={bev.id}>
                          {bev.name} - {bev.price} FCFA (Stock: {bev.stock})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Quantité
                    </label>
                    <input
                      name="quantity"
                      type="number"
                      min="1"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Vendre
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSaleForm(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            )}

            <div className="grid gap-4">
              {beverageSales.map((sale) => {
                const beverage = beverages.find(b => b.id === sale.beverageId);
                return (
                  <div key={sale.id} className="bg-white rounded-2xl shadow-sm p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-800">
                          {beverage?.name || 'Boisson inconnue'}
                        </h3>
                        <p className="text-sm text-slate-600">Quantité: {sale.quantity}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-amber-600">
                          {sale.totalPrice.toLocaleString()} FCFA
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Stock Tab */}
        {activeTab === 'stock' && (
          <div className="space-y-6">
            <button
              onClick={() => setShowBeverageForm(!showBeverageForm)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-amber-300 text-amber-700 rounded-2xl hover:border-amber-400 hover:bg-amber-50 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Ajouter une boisson</span>
            </button>

            {showBeverageForm && (
              <form
                onSubmit={handleAddBeverage}
                className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
              >
                <h3 className="text-xl font-semibold text-slate-800">Nouvelle boisson</h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nom
                    </label>
                    <input
                      name="name"
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Catégorie
                    </label>
                    <select
                      name="category"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="boisson_gazeuse">Boisson gazeuse</option>
                      <option value="jus">Jus</option>
                      <option value="eau">Eau</option>
                      <option value="alcool">Alcool</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Stock
                    </label>
                    <input
                      name="stock"
                      type="number"
                      min="0"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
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
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Prix (FCFA)
                    </label>
                    <input
                      name="price"
                      type="number"
                      min="0"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Type d'unité
                    </label>
                    <select
                      name="unitType"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="bouteille">Bouteille</option>
                      <option value="canette">Canette</option>
                      <option value="verre">Verre</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Ajouter
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowBeverageForm(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            )}

            <div className="grid gap-4">
              {beverages.map((bev) => (
                <div key={bev.id} className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">{bev.name}</h3>
                      <p className="text-sm text-slate-600 capitalize">{bev.category.replace('_', ' ')}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-amber-600">
                        {bev.stock} {bev.unitType}
                      </div>
                      <div className="text-sm text-slate-500">Min: {bev.minStock}</div>
                      <div className="text-sm font-medium text-slate-700 mt-1">
                        {bev.price.toLocaleString()} FCFA
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Games Tab */}
        {activeTab === 'games' && (
          <div className="space-y-6">
            <button
              onClick={() => setShowGameForm(!showGameForm)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-dashed border-amber-300 text-amber-700 rounded-2xl hover:border-amber-400 hover:bg-amber-50 transition-all"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Nouvelle session</span>
            </button>

            {showGameForm && (
              <form
                onSubmit={handleAddGameSession}
                className="bg-white rounded-2xl shadow-lg p-6 space-y-4"
              >
                <h3 className="text-xl font-semibold text-slate-800">Nouvelle session de jeu</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Sélectionner un client
                    </label>
                    <select
                      name="clientId"
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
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
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="Optionnel"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Type de jeu
                    </label>
                    <select
                      name="gameType"
                      required
                      className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="PlayStation">PlayStation</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Durée (minutes)
                      </label>
                      <input
                        name="duration"
                        type="number"
                        min="1"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Prix/heure (FCFA)
                      </label>
                      <input
                        name="pricePerHour"
                        type="number"
                        min="0"
                        required
                        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Créer
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowGameForm(false)}
                    className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            )}

            <div className="grid gap-4">
              {gameSessions.map((session) => (
                <div key={session.id} className="bg-white rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800">
                        {session.clientName || 'Client anonyme'}
                      </h3>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                          {session.gameType}
                        </span>
                        <span className="text-sm text-slate-600">{session.duration} minutes</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-amber-600">
                        {session.totalPrice.toLocaleString()} FCFA
                      </div>
                      <p className="text-sm text-slate-500 mt-1">
                        {session.pricePerHour.toLocaleString()} FCFA/h
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
