export type View = 
  | 'onboarding'
  | 'auth'
  | 'home'
  | 'profile'
  | 'shoppingList'
  | 'mealFlow'
  | 'inventory'
  | 'inventoryDetail'
  | 'recipe'
  | 'recipeDetail'
  | 'caltrack'
  | 'challenge'
  | 'indomaretShop'
  | 'alfamartShop'
  | 'omJackShop';

export interface Recipe {
  id: string;
  name: string;
  category: 'Makanan' | 'Cemilan' | 'Dessert' | 'Premium';
  image: string;
  ingredients: string[];
  instructions: string[];
  price?: number;
}

export interface InventoryItem {
    name: string;
    quantity: number;
    unit: string;
}

export interface InventoryCategory {
    name: 'BUAH-BUAHAN' | 'SAYUR-SAYURAN' | 'ALAT DAPUR';
    items: InventoryItem[];
}