
import { Product, Order, CartItem, PurchaseOrder, User, StoreSettings, Customer, HeldOrder } from './types';
import { MOCK_PRODUCTS, MOCK_USERS, DEFAULT_SETTINGS } from './constants';

const ORDERS_KEY = 'asianglos_orders';
const PRODUCTS_KEY = 'asianglos_products';
const PURCHASES_KEY = 'asianglos_purchases';
const USERS_KEY = 'asianglos_users';
const SETTINGS_KEY = 'asianglos_settings';
const CUSTOMERS_KEY = 'asianglos_customers';
const HELD_ORDERS_KEY = 'asianglos_held_orders';

export const db = {
  // Settings
  getSettings: (): StoreSettings => {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (!stored) {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
      return DEFAULT_SETTINGS;
    }
    return JSON.parse(stored);
  },

  saveSettings: (settings: StoreSettings): void => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event('storage'));
  },

  // Products
  getProducts: (): Product[] => {
    const stored = localStorage.getItem(PRODUCTS_KEY);
    if (!stored) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(MOCK_PRODUCTS));
      return MOCK_PRODUCTS;
    }
    return JSON.parse(stored);
  },

  saveProducts: (products: Product[]): void => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  },

  saveProduct: (product: Product): void => {
    const products = db.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index !== -1) {
      products[index] = product;
    } else {
      products.push(product);
    }
    db.saveProducts(products);
  },

  bulkImport: (newProducts: Product[]): void => {
    const existing = db.getProducts();
    const merged = [...existing];
    newProducts.forEach(np => {
      const idx = merged.findIndex(p => p.sku === np.sku || p.barcode === np.barcode);
      if (idx !== -1) {
        merged[idx] = { ...merged[idx], ...np };
      } else {
        merged.push(np);
      }
    });
    db.saveProducts(merged);
  },

  // Orders (Sales)
  getOrders: (): Order[] => {
    const stored = localStorage.getItem(ORDERS_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  saveOrder: (order: Order): void => {
    const orders = db.getOrders();
    orders.push(order);
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    
    // Decrease stock levels on sale
    const products = db.getProducts();
    order.items.forEach(item => {
      const product = products.find(p => p.id === item.id);
      if (product) {
        product.stock -= item.quantity;
      }
    });
    db.saveProducts(products);

    // Update customer points if applicable (1 point per 10 currency units)
    if (order.customerId) {
      const customers = db.getCustomers();
      const customer = customers.find(c => c.id === order.customerId);
      if (customer) {
        customer.points += Math.floor(order.total / 10);
        db.saveCustomers(customers);
      }
    }
  },

  // Customers
  getCustomers: (): Customer[] => {
    const stored = localStorage.getItem(CUSTOMERS_KEY);
    if (!stored) {
      const initial: Customer[] = [
        { id: 'c1', name: 'Regular Joe', phone: '1234567890', points: 150 },
        { id: 'c2', name: 'Lin Wang', phone: '9876543210', points: 420 }
      ];
      localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(stored);
  },

  saveCustomers: (customers: Customer[]): void => {
    localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(customers));
  },

  // Held Orders
  getHeldOrders: (): HeldOrder[] => {
    const stored = localStorage.getItem(HELD_ORDERS_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  holdOrder: (heldOrder: HeldOrder): void => {
    const held = db.getHeldOrders();
    held.push(heldOrder);
    localStorage.setItem(HELD_ORDERS_KEY, JSON.stringify(held));
  },

  removeHeldOrder: (id: string): void => {
    const held = db.getHeldOrders();
    const filtered = held.filter(h => h.id !== id);
    localStorage.setItem(HELD_ORDERS_KEY, JSON.stringify(filtered));
  },

  // Purchase Management
  getPurchases: (): PurchaseOrder[] => {
    const stored = localStorage.getItem(PURCHASES_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  savePurchase: (purchase: PurchaseOrder): void => {
    const purchases = db.getPurchases();
    purchases.push(purchase);
    localStorage.setItem(PURCHASES_KEY, JSON.stringify(purchases));

    const products = db.getProducts();
    purchase.items.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        product.stock += item.quantity;
        product.costPrice = item.unitCost;
        product.sellingPrice = item.sellingPrice;
      }
    });
    db.saveProducts(products);
  },

  // Employees
  getEmployees: (): User[] => {
    const stored = localStorage.getItem(USERS_KEY);
    if (!stored) {
      const initialUsers = MOCK_USERS.map(u => ({ ...u, status: 'active' as const, password: 'admin' }));
      localStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
      return initialUsers;
    }
    return JSON.parse(stored);
  },

  saveEmployee: (user: User): void => {
    const users = db.getEmployees();
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  deleteEmployee: (id: string): void => {
    const users = db.getEmployees();
    const filtered = users.filter(u => u.id !== id);
    localStorage.setItem(USERS_KEY, JSON.stringify(filtered));
  },

  // Master Data Export
  getMasterData: () => {
    return {
      settings: db.getSettings(),
      products: db.getProducts(),
      orders: db.getOrders(),
      purchases: db.getPurchases(),
      employees: db.getEmployees(),
      customers: db.getCustomers()
    };
  }
};
