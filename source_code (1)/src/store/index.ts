import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  FabricStock,
  Clothing,
  Tailor,
  TailorWork,
  PhotoSession,
  StudioEquipment,
  Beverage,
  BeverageSale,
  GameSession,
  User,
  StockAlert,
  DailySummary,
  CustomRole,
  Client,
  ClientPurchase,
  ClientLoyalty,
  VIPTier,
  VIPLevel,
} from '../types';

interface AppState {
  // Couture Module
  fabricStocks: FabricStock[];
  clothings: Clothing[];
  tailors: Tailor[];
  tailorWorks: TailorWork[];
  
  // Studio Module
  photoSessions: PhotoSession[];
  studioEquipment: StudioEquipment[];
  
  // Mini-bar / Game Center Module
  beverages: Beverage[];
  beverageSales: BeverageSale[];
  gameSessions: GameSession[];
  
  // Global
  users: User[];
  stockAlerts: StockAlert[];
  dailySummaries: DailySummary[];
  customRoles: CustomRole[];
  
  // Client and Loyalty Module
  clients: Client[];
  clientPurchases: ClientPurchase[];
  
  // Couture Actions
  addFabricStock: (stock: Omit<FabricStock, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateFabricStock: (id: string, updates: Partial<FabricStock>) => void;
  deleteFabricStock: (id: string) => void;
  
  addClothing: (clothing: Omit<Clothing, 'id'>) => void;
  updateClothing: (id: string, updates: Partial<Clothing>) => void;
  deleteClothing: (id: string) => void;
  
  addTailor: (tailor: Omit<Tailor, 'id'>) => void;
  updateTailor: (id: string, updates: Partial<Tailor>) => void;
  deleteTailor: (id: string) => void;
  
  addTailorWork: (work: Omit<TailorWork, 'id'>) => void;
  updateTailorWork: (id: string, updates: Partial<TailorWork>) => void;
  
  // Studio Actions
  addPhotoSession: (session: Omit<PhotoSession, 'id'>) => void;
  updatePhotoSession: (id: string, updates: Partial<PhotoSession>) => void;
  deletePhotoSession: (id: string) => void;
  
  addStudioEquipment: (equipment: Omit<StudioEquipment, 'id'>) => void;
  updateStudioEquipment: (id: string, updates: Partial<StudioEquipment>) => void;
  deleteStudioEquipment: (id: string) => void;
  
  // Mini-bar Actions
  addBeverage: (beverage: Omit<Beverage, 'id'>) => void;
  updateBeverage: (id: string, updates: Partial<Beverage>) => void;
  deleteBeverage: (id: string) => void;
  
  addBeverageSale: (sale: Omit<BeverageSale, 'id'>) => void;
  
  addGameSession: (session: Omit<GameSession, 'id'>) => void;
  updateGameSession: (id: string, updates: Partial<GameSession>) => void;
  deleteGameSession: (id: string) => void;
  
  // User Actions
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
  
  // Alert Actions
  checkStockAlerts: () => void;
  dismissAlert: (id: string) => void;
  
  // Summary Actions
  generateDailySummary: (date: string) => DailySummary;
  getTodaySummary: () => DailySummary;
  
  // Custom Roles Actions
  addCustomRole: (role: Omit<CustomRole, 'id' | 'createdAt'>) => void;
  updateCustomRole: (id: string, updates: Partial<CustomRole>) => void;
  deleteCustomRole: (id: string) => void;
  getCustomRole: (id: string) => CustomRole | undefined;
  getAllRoles: () => CustomRole[];
  
  // Client and Loyalty Actions
  addClient: (client: Omit<Client, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateClient: (id: string, updates: Partial<Client>) => void;
  deleteClient: (id: string) => void;
  getClient: (id: string) => Client | undefined;
  getAllClients: () => Client[];
  
  addClientPurchase: (purchase: Omit<ClientPurchase, 'id'>) => void;
  getClientPurchases: (clientId: string) => ClientPurchase[];
  
  getClientLoyalty: (clientId: string) => ClientLoyalty;
  getAllClientLoyalties: () => ClientLoyalty[];
  awardFreeItems: (clientId: string, quantity: number) => void;
  
  // VIP Tier Actions
  getVIPTiers: () => VIPTier[];
  getVIPTier: (level: VIPLevel) => VIPTier | undefined;
  calculateVIPLevel: (totalSpent: number) => VIPLevel;
  getVIPDiscount: (clientId: string) => number;
}

const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial State
      fabricStocks: [],
      clothings: [],
      tailors: [],
      tailorWorks: [],
      photoSessions: [],
      studioEquipment: [],
      beverages: [],
      beverageSales: [],
      gameSessions: [],
      users: [],
      stockAlerts: [],
      dailySummaries: [],
      clients: [],
      clientPurchases: [],
      customRoles: [
        {
          id: 'proprietaire',
          name: 'Propriétaire',
          description: 'Accès complet à toutes les caisses et stocks',
          icon: 'Briefcase',
          gradient: 'from-slate-700 to-slate-900',
          color: 'slate',
          permissions: {
            dashboard: true,
            couture: true,
            studio: true,
            minibar: true,
          },
          createdAt: new Date().toISOString(),
          isDefault: true,
        },
        {
          id: 'barman',
          name: 'Barman',
          description: 'Accès uniquement au Mini-bar / Game Center',
          icon: 'Coffee',
          gradient: 'from-amber-500 to-orange-600',
          color: 'amber',
          permissions: {
            dashboard: false,
            couture: false,
            studio: false,
            minibar: true,
          },
          createdAt: new Date().toISOString(),
          isDefault: true,
        },
        {
          id: 'vendeur_couture',
          name: 'Vendeur Couture',
          description: 'Accès uniquement au module Couture',
          icon: 'Scissors',
          gradient: 'from-purple-500 to-pink-600',
          color: 'purple',
          permissions: {
            dashboard: false,
            couture: true,
            studio: false,
            minibar: false,
          },
          createdAt: new Date().toISOString(),
          isDefault: true,
        },
        {
          id: 'photographe',
          name: 'Photographe',
          description: 'Accès uniquement au Studio Photo',
          icon: 'Camera',
          gradient: 'from-blue-500 to-cyan-600',
          color: 'blue',
          permissions: {
            dashboard: false,
            couture: false,
            studio: true,
            minibar: false,
          },
          createdAt: new Date().toISOString(),
          isDefault: true,
        },
      ],

      // Couture Actions
      addFabricStock: (stock) =>
        set((state) => {
          const newStock: FabricStock = {
            ...stock,
            id: generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          return { fabricStocks: [...state.fabricStocks, newStock] };
        }),

      updateFabricStock: (id, updates) =>
        set((state) => ({
          fabricStocks: state.fabricStocks.map((stock) =>
            stock.id === id
              ? { ...stock, ...updates, updatedAt: new Date().toISOString() }
              : stock
          ),
        })),

      deleteFabricStock: (id) =>
        set((state) => ({
          fabricStocks: state.fabricStocks.filter((stock) => stock.id !== id),
        })),

      addClothing: (clothing) =>
        set((state) => ({
          clothings: [...state.clothings, { ...clothing, id: generateId() }],
        })),

      updateClothing: (id, updates) =>
        set((state) => ({
          clothings: state.clothings.map((clothing) =>
            clothing.id === id ? { ...clothing, ...updates } : clothing
          ),
        })),

      deleteClothing: (id) =>
        set((state) => ({
          clothings: state.clothings.filter((clothing) => clothing.id !== id),
        })),

      addTailor: (tailor) =>
        set((state) => ({
          tailors: [...state.tailors, { ...tailor, id: generateId() }],
        })),

      updateTailor: (id, updates) =>
        set((state) => ({
          tailors: state.tailors.map((tailor) =>
            tailor.id === id ? { ...tailor, ...updates } : tailor
          ),
        })),

      deleteTailor: (id) =>
        set((state) => ({
          tailors: state.tailors.filter((tailor) => tailor.id !== id),
        })),

      addTailorWork: (work) =>
        set((state) => ({
          tailorWorks: [...state.tailorWorks, { ...work, id: generateId() }],
        })),

      updateTailorWork: (id, updates) =>
        set((state) => ({
          tailorWorks: state.tailorWorks.map((work) =>
            work.id === id ? { ...work, ...updates } : work
          ),
        })),

      // Studio Actions
      addPhotoSession: (session) =>
        set((state) => ({
          photoSessions: [...state.photoSessions, { ...session, id: generateId() }],
        })),

      updatePhotoSession: (id, updates) =>
        set((state) => ({
          photoSessions: state.photoSessions.map((session) =>
            session.id === id ? { ...session, ...updates } : session
          ),
        })),

      deletePhotoSession: (id) =>
        set((state) => ({
          photoSessions: state.photoSessions.filter((session) => session.id !== id),
        })),

      addStudioEquipment: (equipment) =>
        set((state) => ({
          studioEquipment: [...state.studioEquipment, { ...equipment, id: generateId() }],
        })),

      updateStudioEquipment: (id, updates) =>
        set((state) => ({
          studioEquipment: state.studioEquipment.map((equip) =>
            equip.id === id ? { ...equip, ...updates } : equip
          ),
        })),

      deleteStudioEquipment: (id) =>
        set((state) => ({
          studioEquipment: state.studioEquipment.filter((equip) => equip.id !== id),
        })),

      // Mini-bar Actions
      addBeverage: (beverage) =>
        set((state) => ({
          beverages: [...state.beverages, { ...beverage, id: generateId() }],
        })),

      updateBeverage: (id, updates) =>
        set((state) => ({
          beverages: state.beverages.map((beverage) =>
            beverage.id === id ? { ...beverage, ...updates } : beverage
          ),
        })),

      deleteBeverage: (id) =>
        set((state) => ({
          beverages: state.beverages.filter((beverage) => beverage.id !== id),
        })),

      addBeverageSale: (sale) =>
        set((state) => {
          const newSale = { ...sale, id: generateId() };
          // Update beverage stock
          const updatedBeverages = state.beverages.map((bev) =>
            bev.id === sale.beverageId
              ? { ...bev, stock: bev.stock - sale.quantity }
              : bev
          );
          return {
            beverageSales: [...state.beverageSales, newSale],
            beverages: updatedBeverages,
          };
        }),

      addGameSession: (session) =>
        set((state) => ({
          gameSessions: [...state.gameSessions, { ...session, id: generateId() }],
        })),

      updateGameSession: (id, updates) =>
        set((state) => ({
          gameSessions: state.gameSessions.map((session) =>
            session.id === id ? { ...session, ...updates } : session
          ),
        })),

      deleteGameSession: (id) =>
        set((state) => ({
          gameSessions: state.gameSessions.filter((session) => session.id !== id),
        })),

      // User Actions
      addUser: (user) =>
        set((state) => ({
          users: [
            ...state.users,
            { ...user, id: generateId(), createdAt: new Date().toISOString() },
          ],
        })),

      updateUser: (id, updates) =>
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id ? { ...user, ...updates } : user
          ),
        })),

      deleteUser: (id) =>
        set((state) => ({
          users: state.users.filter((user) => user.id !== id),
        })),

      // Alert Actions
      checkStockAlerts: () => {
        const state = get();
        const alerts: StockAlert[] = [];

        // Check fabric stocks
        state.fabricStocks.forEach((stock) => {
          if (stock.quantity <= stock.minStock) {
            alerts.push({
              id: generateId(),
              type: 'fabric',
              itemId: stock.id,
              itemName: stock.name,
              currentStock: stock.quantity,
              minStock: stock.minStock,
              severity: stock.quantity === 0 ? 'critical' : 'warning',
              date: new Date().toISOString(),
            });
          }
        });

        // Check beverage stocks
        state.beverages.forEach((beverage) => {
          if (beverage.stock <= beverage.minStock) {
            alerts.push({
              id: generateId(),
              type: 'beverage',
              itemId: beverage.id,
              itemName: beverage.name,
              currentStock: beverage.stock,
              minStock: beverage.minStock,
              severity: beverage.stock === 0 ? 'critical' : 'warning',
              date: new Date().toISOString(),
            });
          }
        });

        set({ stockAlerts: alerts });
      },

      dismissAlert: (id) =>
        set((state) => ({
          stockAlerts: state.stockAlerts.filter((alert) => alert.id !== id),
        })),

      // Summary Actions
      generateDailySummary: (date) => {
        const state = get();
        const targetDate = new Date(date).toISOString().split('T')[0];

        const coutureSales = state.clothings
          .filter((c) => c.dateSold?.startsWith(targetDate))
          .reduce((sum, c) => sum + c.price, 0);

        const studioSales = state.photoSessions
          .filter((s) => s.date.startsWith(targetDate))
          .reduce((sum, s) => sum + s.price, 0);

        const minibarSales = state.beverageSales
          .filter((s) => s.date.startsWith(targetDate))
          .reduce((sum, s) => sum + s.totalPrice, 0);

        const gamesSales = state.gameSessions
          .filter((s) => s.date.startsWith(targetDate))
          .reduce((sum, s) => sum + s.totalPrice, 0);

        const summary: DailySummary = {
          date: targetDate,
          coutureSales,
          studioSales,
          minibarSales,
          gamesSales,
          totalSales: coutureSales + studioSales + minibarSales + gamesSales,
        };

        return summary;
      },

      getTodaySummary: () => {
        const today = new Date().toISOString().split('T')[0];
        return get().generateDailySummary(today);
      },

      // Custom Roles Actions
      addCustomRole: (role) =>
        set((state) => ({
          customRoles: [
            ...state.customRoles,
            { ...role, id: generateId(), createdAt: new Date().toISOString() },
          ],
        })),

      updateCustomRole: (id, updates) =>
        set((state) => ({
          customRoles: state.customRoles.map((role) =>
            role.id === id ? { ...role, ...updates } : role
          ),
        })),

      deleteCustomRole: (id) =>
        set((state) => ({
          customRoles: state.customRoles.filter((role) => role.id !== id && !role.isDefault),
        })),

      getCustomRole: (id) => {
        const state = get();
        return state.customRoles.find((role) => role.id === id);
      },

      getAllRoles: () => {
        return get().customRoles;
      },

      // Client and Loyalty Actions
      addClient: (client) =>
        set((state) => ({
          clients: [
            ...state.clients,
            {
              ...client,
              id: generateId(),
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),

      updateClient: (id, updates) =>
        set((state) => ({
          clients: state.clients.map((client) =>
            client.id === id
              ? { ...client, ...updates, updatedAt: new Date().toISOString() }
              : client
          ),
        })),

      deleteClient: (id) =>
        set((state) => ({
          clients: state.clients.filter((client) => client.id !== id),
          clientPurchases: state.clientPurchases.filter((p) => p.clientId !== id),
        })),

      getClient: (id) => {
        return get().clients.find((client) => client.id === id);
      },

      getAllClients: () => {
        return get().clients;
      },

      addClientPurchase: (purchase) =>
        set((state) => {
          const newPurchase = { ...purchase, id: generateId() };
          return {
            clientPurchases: [...state.clientPurchases, newPurchase],
          };
        }),

      getClientPurchases: (clientId) => {
        return get().clientPurchases.filter((p) => p.clientId === clientId);
      },

      getClientLoyalty: (clientId) => {
        const state = get();
        const purchases = state.clientPurchases.filter((p) => p.clientId === clientId);
        
        const totalPurchasedItems = purchases.reduce((sum, p) => sum + p.quantity, 0);
        const totalSpent = purchases.reduce((sum, p) => sum + p.totalAmount, 0);
        
        // Calculate free items earned (3 items for every 30 purchased)
        const freeItemsEarned = Math.floor(totalPurchasedItems / 30) * 3;
        
        // For now, assume no free items have been used yet (this could be tracked separately)
        const freeItemsUsed = 0;
        
        // Determine status
        let status: 'standard' | 'proche_recompense' | 'recompense_disponible' = 'standard';
        const itemsUntilReward = totalPurchasedItems % 30;
        
        if (freeItemsEarned > freeItemsUsed) {
          status = 'recompense_disponible';
        } else if (itemsUntilReward >= 25) {
          status = 'proche_recompense';
        }
        
        // Calculate VIP level based on total spending
        const vipLevel = state.calculateVIPLevel(totalSpent);
        
        const lastPurchaseDate = purchases.length > 0
          ? purchases.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].date
          : undefined;
        
        return {
          clientId,
          totalPurchasedItems,
          totalSpent,
          freeItemsEarned,
          freeItemsUsed,
          status,
          vipLevel,
          lastPurchaseDate,
        };
      },

      getAllClientLoyalties: () => {
        const state = get();
        return state.clients.map((client) => state.getClientLoyalty(client.id));
      },

      awardFreeItems: (clientId, quantity) => {
        // This would be used when free items are actually given to the client
        // For now, this is a placeholder for future implementation
        console.log(`Awarded ${quantity} free items to client ${clientId}`);
      },

      // VIP Tier Actions
      getVIPTiers: () => {
        const tiers: VIPTier[] = [
          {
            level: 'bronze',
            name: 'Bronze',
            minSpending: 50000,
            discount: 5,
            bonusItems: 1,
            color: 'amber',
            gradient: 'from-amber-600 to-amber-800',
            icon: 'Award',
            benefits: [
              '5% de réduction sur tous les achats',
              '1 article offert à l\'inscription',
              'Priorité sur les nouvelles collections',
            ],
          },
          {
            level: 'silver',
            name: 'Argent',
            minSpending: 150000,
            discount: 10,
            bonusItems: 2,
            color: 'slate',
            gradient: 'from-slate-400 to-slate-600',
            icon: 'Award',
            benefits: [
              '10% de réduction sur tous les achats',
              '2 articles offerts à l\'inscription',
              'Accès aux ventes privées',
              'Service prioritaire',
            ],
          },
          {
            level: 'gold',
            name: 'Or',
            minSpending: 300000,
            discount: 15,
            bonusItems: 3,
            color: 'yellow',
            gradient: 'from-yellow-400 to-yellow-600',
            icon: 'Award',
            benefits: [
              '15% de réduction sur tous les achats',
              '3 articles offerts à l\'inscription',
              'Livraison gratuite à vie',
              'Conseiller dédié',
              'Invitation aux événements exclusifs',
            ],
          },
          {
            level: 'platinum',
            name: 'Platine',
            minSpending: 500000,
            discount: 20,
            bonusItems: 5,
            color: 'purple',
            gradient: 'from-purple-400 to-purple-600',
            icon: 'Crown',
            benefits: [
              '20% de réduction sur tous les achats',
              '5 articles offerts à l\'inscription',
              'Service conciergerie 24/7',
              'Créations sur-mesure prioritaires',
              'Accès VIP à tous les événements',
              'Cadeau anniversaire personnalisé',
            ],
          },
        ];
        return tiers;
      },

      getVIPTier: (level) => {
        return get().getVIPTiers().find((tier) => tier.level === level);
      },

      calculateVIPLevel: (totalSpent) => {
        const tiers = get().getVIPTiers();
        
        // Sort tiers by minSpending in descending order
        const sortedTiers = [...tiers].sort((a, b) => b.minSpending - a.minSpending);
        
        // Find the highest tier the client qualifies for
        for (const tier of sortedTiers) {
          if (totalSpent >= tier.minSpending) {
            return tier.level;
          }
        }
        
        return 'none';
      },

      getVIPDiscount: (clientId) => {
        const loyalty = get().getClientLoyalty(clientId);
        const tier = get().getVIPTier(loyalty.vipLevel);
        return tier ? tier.discount : 0;
      },
    }),
    {
      name: 'accounting-app-storage',
    }
  )
);
