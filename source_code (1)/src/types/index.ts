// ===============================
// User and Auth Types
// ===============================

export type UserRole = 'proprietaire' | 'barman' | 'vendeur_couture' | 'photographe' | string;

export interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
}

export interface CustomRole {
  id: string;
  name: string;
  description: string;
  icon: string; // Icon name from lucide-react
  gradient: string; // Tailwind gradient classes
  color: string; // Base color name
  permissions: {
    dashboard: boolean;
    couture: boolean;
    studio: boolean;
    minibar: boolean;
  };
  createdAt: string;
  isDefault?: boolean; // For built-in roles
}

// ===============================
// Module Couture Types
// ===============================

export interface FabricStock {
  id: string;
  name: string;
  quantity: number;
  unit: 'mètre' | 'rouleau';
  minStock: number;
  price: number;
  category: 'tissu' | 'fil' | 'bouton' | 'accessoire';
  createdAt: string;
  updatedAt: string;
}

export interface Clothing {
  id: string;
  clientName: string;
  model: string;
  price: number;
  status: 'en_cours' | 'terminé' | 'vendu';
  tailorId?: string;
  dateOrdered: string;
  dateCompleted?: string;
  dateSold?: string;
}

export interface Tailor {
  id: string;
  name: string;
  phone: string;
  specialization: string;
  active: boolean;
}

export interface TailorWork {
  id: string;
  tailorId: string;
  clothingId: string;
  assignedDate: string;
  completedDate?: string;
  notes?: string;
}

// ===============================
// Module Studio Photo Types
// ===============================

export interface PhotoSession {
  id: string;
  clientName: string;
  serviceType: 'shooting' | 'impression' | 'vidéo' | 'retouche';
  price: number;
  date: string;
  duration?: number; // in minutes
  notes?: string;
}

export interface StudioEquipment {
  id: string;
  name: string;
  category: 'caméra' | 'éclairage' | 'fond' | 'accessoire';
  status: 'disponible' | 'en_maintenance' | 'en_utilisation';
  purchaseDate: string;
  lastMaintenance?: string;
}

// ===============================
// Module Mini-bar / Game Center Types
// ===============================

export interface Beverage {
  id: string;
  name: string;
  category: 'boisson_gazeuse' | 'jus' | 'eau' | 'alcool' | 'autre';
  stock: number;
  minStock: number;
  price: number;
  unitType: 'bouteille' | 'canette' | 'verre';
}

export interface BeverageSale {
  id: string;
  beverageId: string;
  quantity: number;
  totalPrice: number;
  date: string;
}

export interface GameSession {
  id: string;
  clientName?: string;
  duration: number; // in minutes
  pricePerHour: number;
  totalPrice: number;
  gameType: 'PlayStation' | 'autre';
  date: string;
}

// ===============================
// Global Types
// ===============================

export interface User {
  id: string;
  name: string;
  role: 'admin' | 'vendeur' | 'tailleur';
  phone?: string;
  createdAt: string;
}

export interface DailySummary {
  date: string;
  coutureSales: number;
  studioSales: number;
  minibarSales: number;
  gamesSales: number;
  totalSales: number;
}

export type ModuleType = 'couture' | 'studio' | 'minibar';

// ===============================
// Client and Loyalty Types
// ===============================

export interface Client {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClientPurchase {
  id: string;
  clientId: string;
  quantity: number; // Nombre d'habits achetés
  unitPrice: number; // Prix unitaire
  totalAmount: number; // Montant total
  date: string;
  module: 'couture' | 'studio' | 'minibar'; // Module d'origine
  notes?: string;
}

export type VIPLevel = 'none' | 'bronze' | 'silver' | 'gold' | 'platinum';

export interface VIPTier {
  level: VIPLevel;
  name: string;
  minSpending: number; // Montant minimum dépensé pour atteindre ce niveau
  discount: number; // Pourcentage de réduction (0-100)
  bonusItems: number; // Nombre d'items bonus offerts à l'atteinte du niveau
  color: string; // Couleur du badge
  gradient: string; // Gradient Tailwind
  icon: string; // Nom de l'icône
  benefits: string[]; // Liste des avantages
}

export interface ClientLoyalty {
  clientId: string;
  totalPurchasedItems: number; // Total cumulé d'habits achetés
  totalSpent: number; // Montant total dépensé
  freeItemsEarned: number; // Nombre d'habits offerts gagnés
  freeItemsUsed: number; // Nombre d'habits offerts utilisés
  status: 'standard' | 'proche_recompense' | 'recompense_disponible'; // Statut de fidélité
  vipLevel: VIPLevel; // Niveau VIP actuel
  lastPurchaseDate?: string;
}

// ===============================
// Alert Types
// ===============================

export interface StockAlert {
  id: string;
  type: 'fabric' | 'beverage';
  itemId: string;
  itemName: string;
  currentStock: number;
  minStock: number;
  severity: 'warning' | 'critical';
  date: string;
}
