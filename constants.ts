
import { Product, UnitType, Role, User, StoreSettings } from './types';

export const CATEGORIES = [
  'All', 
  'Produce', 
  'Packaged Food', 
  'Beverages', 
  'Sauces', 
  'Rice', 
  'Frozen', 
  'Prepared Food', 
  'Clothes', 
  'General Merchandise'
];

export const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'AsianGlos Specialty',
  storeNativeName: '亞洲超市',
  address: '45, Wholesale Market Street, Mumbai 400001',
  phone: '+91 98765 43210',
  email: 'hello@asianglos.com',
  taxId: '27AAGCA2210G1Z2',
  categoryTaxRates: {
    'Produce': 0,
    'Packaged Food': 4.5,
    'Beverages': 8.5,
    'Sauces': 4.5,
    'Rice': 0,
    'Frozen': 4.5,
    'Prepared Food': 8.875,
    'Clothes': 12.0,
    'General Merchandise': 8.875
  },
  defaultTaxRate: 8.875,
  currencySymbol: 'Rs.',
  logo: ''
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Bok Choy',
    nativeName: '上海青',
    sku: 'PROD-001',
    barcode: '123456789',
    category: 'Produce',
    costPrice: 0.8,
    sellingPrice: 1.99,
    unitType: UnitType.LB,
    stock: 50,
    image: 'https://picsum.photos/seed/bokchoy/200'
  },
  {
    id: '2',
    name: 'Nissin Ramen Black Garlic',
    nativeName: '日清黑蒜油拉麵',
    sku: 'PROD-002',
    barcode: '987654321',
    category: 'Packaged Food',
    costPrice: 0.5,
    sellingPrice: 1.25,
    unitType: UnitType.EACH,
    stock: 200,
    image: 'https://picsum.photos/seed/ramen/200'
  },
  {
    id: '3',
    name: 'Fuji Apples',
    nativeName: '富士苹果',
    sku: 'PROD-003',
    barcode: '111222333',
    category: 'Produce',
    costPrice: 1.2,
    sellingPrice: 2.49,
    unitType: UnitType.LB,
    stock: 30,
    image: 'https://picsum.photos/seed/apple/200'
  },
  {
    id: '4',
    name: 'Kikkoman Soy Sauce 1L',
    nativeName: '萬字醬油',
    sku: 'PROD-004',
    barcode: '444555666',
    category: 'Sauces',
    costPrice: 3.5,
    sellingPrice: 5.99,
    unitType: UnitType.EACH,
    stock: 12,
    image: 'https://picsum.photos/seed/soysauce/200'
  },
  {
    id: '5',
    name: 'Thai Jasmine Rice 5kg',
    nativeName: '泰国香米',
    sku: 'PROD-005',
    barcode: '777888999',
    category: 'Rice',
    costPrice: 12.0,
    sellingPrice: 18.99,
    unitType: UnitType.PACK,
    stock: 5,
    image: 'https://picsum.photos/seed/rice/200'
  }
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'John Admin', role: Role.ADMIN, email: 'admin@asianglos.com' },
  { id: 'u2', name: 'Mary Manager', role: Role.MANAGER, email: 'mary@asianglos.com' },
  { id: 'u3', name: 'Cindy Cashier', role: Role.CASHIER, email: 'cindy@asianglos.com' }
];
