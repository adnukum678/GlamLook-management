
export enum Role {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  CASHIER = 'CASHIER'
}

export enum UnitType {
  EACH = 'each',
  KG = 'kg',
  LB = 'lb',
  PACK = 'pack'
}

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  QR = 'QR_PAY'
}

export interface StoreSettings {
  storeName: string;
  storeNativeName: string;
  address: string;
  phone: string;
  email: string;
  taxId: string;
  categoryTaxRates: Record<string, number>;
  defaultTaxRate: number;
  currencySymbol: string;
  logo?: string;
}

export interface Product {
  id: string;
  name: string;
  nativeName: string;
  sku: string;
  barcode: string;
  category: string;
  costPrice: number;
  sellingPrice: number;
  unitType: UnitType;
  stock: number;
  image?: string;
  expirationDate?: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  points: number;
  email?: string;
}

export interface CartItem extends Product {
  quantity: number;
  weight?: number;
}

export interface Order {
  id: string;
  timestamp: number;
  items: CartItem[];
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  cashierId: string;
  customerId?: string;
  cashReceived?: number;
  changeAmount?: number;
}

export interface HeldOrder {
  id: string;
  timestamp: number;
  cart: CartItem[];
  customerId?: string;
  customerName?: string;
}

export interface PurchaseItem {
  productId: string;
  name: string;
  quantity: number;
  unitCost: number;
  sellingPrice: number;
}

export interface PurchaseOrder {
  id: string;
  timestamp: number;
  supplier: string;
  items: PurchaseItem[];
  totalCost: number;
  status: 'COMPLETED' | 'PENDING';
}

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
  password?: string;
  status?: 'active' | 'inactive';
}