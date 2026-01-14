// POS Sample Data

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  avatar?: string;
  locations: DeliveryLocation[];
}

export interface DeliveryLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  landmark?: string;
}

export interface ProductModifier {
  id: string;
  name: string;
  price: number;
  type: 'size' | 'addon';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  categoryId: string;
  subCategoryId: string;
  isVeg: boolean;
  isTaxable: boolean;
  modifiers: ProductModifier[];
}

export interface Category {
  id: string;
  name: string;
  subCategories: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedModifiers: ProductModifier[];
  totalPrice: number;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue?: number;
  maxDiscount?: number;
  isActive: boolean;
}

export interface AlontiLocation {
  id: string;
  name: string;
  address: string;
}

export interface SalesArea {
  id: string;
  name: string;
}

export type PaymentMethod = 'COD' | 'HA' | 'CC';

export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'discover';

export interface SavedCard {
  id: string;
  brand: CardBrand;
  last4: string;
  expiryMonth: string;
  expiryYear: string;
  cardholderName: string;
  isDefault?: boolean;
}

export interface OrderDetails {
  customerId: string | null;
  locationId: string | null;
  orderType: 'Delivery' | 'Pickup';
  deliveryDate: Date | null;
  deliveryTimeSlot: string | null;
  items: CartItem[];
  receiverName?: string;
  contactNumber?: string;
  poCostCenter?: string;
  closestAlonti?: string;
  salesArea?: string;
  deliveryInstructions?: string;
  headCount?: number;
  noPaperProducts?: boolean;
  contactlessDelivery?: boolean;
  optIntoRewards?: boolean;
  gratuity?: number;
  creditAdjustment?: number;
  appliedCoupon?: Coupon | null;
  paymentMethod?: PaymentMethod;
  selectedCardId?: string | null;
}

// Sample Saved Cards per Customer
export const customerCards: Record<string, SavedCard[]> = {
  'cust-001': [
    { id: 'card-001', brand: 'visa', last4: '4242', expiryMonth: '12', expiryYear: '26', cardholderName: 'John Anderson', isDefault: true },
    { id: 'card-002', brand: 'mastercard', last4: '8888', expiryMonth: '08', expiryYear: '27', cardholderName: 'John Anderson' },
  ],
  'cust-002': [
    { id: 'card-003', brand: 'amex', last4: '1234', expiryMonth: '03', expiryYear: '28', cardholderName: 'Sarah Mitchell', isDefault: true },
    { id: 'card-004', brand: 'visa', last4: '5678', expiryMonth: '11', expiryYear: '25', cardholderName: 'Sarah Mitchell' },
    { id: 'card-005', brand: 'discover', last4: '9012', expiryMonth: '07', expiryYear: '26', cardholderName: 'Sarah Mitchell' },
  ],
  'cust-003': [
    { id: 'card-006', brand: 'mastercard', last4: '3456', expiryMonth: '01', expiryYear: '27', cardholderName: 'Michael Chen', isDefault: true },
  ],
  'cust-004': [
    { id: 'card-007', brand: 'visa', last4: '7890', expiryMonth: '09', expiryYear: '26', cardholderName: 'Emily Rodriguez', isDefault: true },
    { id: 'card-008', brand: 'amex', last4: '2345', expiryMonth: '05', expiryYear: '28', cardholderName: 'Emily Rodriguez' },
  ],
  'cust-005': [
    { id: 'card-009', brand: 'visa', last4: '6789', expiryMonth: '04', expiryYear: '27', cardholderName: 'David Kim', isDefault: true },
  ],
  'cust-006': [],
  'cust-007': [
    { id: 'card-010', brand: 'mastercard', last4: '1357', expiryMonth: '10', expiryYear: '26', cardholderName: 'Robert Williams', isDefault: true },
    { id: 'card-011', brand: 'visa', last4: '2468', expiryMonth: '02', expiryYear: '28', cardholderName: 'Robert Williams' },
  ],
  'cust-008': [
    { id: 'card-012', brand: 'amex', last4: '8642', expiryMonth: '06', expiryYear: '27', cardholderName: 'Jennifer Brown', isDefault: true },
  ],
};

// Sample Customers with enhanced data
export const customers: Customer[] = [
  {
    id: 'cust-001',
    name: 'John Anderson',
    phone: '+1 555-0101',
    email: 'john.anderson@techcorp.com',
    company: 'TechCorp Inc.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    locations: [
      { id: 'loc-001', name: 'Home Office', address: '123 Main Street, Apt 4B', city: 'Austin', state: 'TX', postalCode: '78701', landmark: 'Near Central Park' },
      { id: 'loc-002', name: 'TechCorp HQ', address: '456 Business Ave, Suite 200', city: 'Austin', state: 'TX', postalCode: '78702', landmark: 'Corporate Tower' },
    ],
  },
  {
    id: 'cust-002',
    name: 'Sarah Mitchell',
    phone: '+1 555-0102',
    email: 'sarah.m@innovate.com',
    company: 'Innovate Solutions',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    locations: [
      { id: 'loc-003', name: 'Downtown Office', address: '789 Oak Lane', city: 'Austin', state: 'TX', postalCode: '78703' },
      { id: 'loc-004', name: 'Tech Hub', address: '321 Pine Road, Floor 5', city: 'Austin', state: 'TX', postalCode: '78704', landmark: 'Tech Hub Building' },
      { id: 'loc-005', name: 'Event Center', address: '555 Event Center Blvd', city: 'Austin', state: 'TX', postalCode: '78705', landmark: 'Convention Center' },
    ],
  },
  {
    id: 'cust-003',
    name: 'Michael Chen',
    phone: '+1 555-0103',
    email: 'mchen@startup.io',
    company: 'StartupIO',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    locations: [
      { id: 'loc-006', name: 'Startup Campus', address: '888 Innovation Drive', city: 'Austin', state: 'TX', postalCode: '78706', landmark: 'Startup Campus' },
      { id: 'loc-007', name: 'Residence', address: '999 Home Street', city: 'Austin', state: 'TX', postalCode: '78707' },
    ],
  },
  {
    id: 'cust-004',
    name: 'Emily Rodriguez',
    phone: '+1 555-0104',
    email: 'emily.r@gmail.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    locations: [
      { id: 'loc-008', name: 'Beach House', address: '111 Beach Road', city: 'Galveston', state: 'TX', postalCode: '77550', landmark: 'Beachfront Villa' },
      { id: 'loc-009', name: 'Mountain Cabin', address: '222 Mountain View', city: 'Fredericksburg', state: 'TX', postalCode: '78624' },
      { id: 'loc-010', name: 'City Apartment', address: '333 Downtown Plaza', city: 'Austin', state: 'TX', postalCode: '78710', landmark: 'City Center Mall' },
      { id: 'loc-011', name: 'Suburb Home', address: '444 Suburb Lane', city: 'Round Rock', state: 'TX', postalCode: '78664' },
    ],
  },
  {
    id: 'cust-005',
    name: 'David Kim',
    phone: '+1 555-0105',
    email: 'david.kim@enterprise.com',
    company: 'Enterprise Corp',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    locations: [
      { id: 'loc-012', name: 'Corporate Park', address: '666 Corporate Park', city: 'Austin', state: 'TX', postalCode: '78712', landmark: 'Enterprise HQ' },
      { id: 'loc-013', name: 'Residential', address: '777 Residential Complex', city: 'Austin', state: 'TX', postalCode: '78713' },
    ],
  },
  {
    id: 'cust-006',
    name: 'Lisa Thompson',
    phone: '+1 555-0106',
    email: 'lisa.t@gmail.com',
    company: 'Freelance Designer',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
    locations: [
      { id: 'loc-014', name: 'Design Studio', address: '100 Garden Street', city: 'Austin', state: 'TX', postalCode: '78714', landmark: 'Green Gardens' },
    ],
  },
  {
    id: 'cust-007',
    name: 'Robert Williams',
    phone: '+1 555-0107',
    company: 'Williams & Associates',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face',
    locations: [
      { id: 'loc-015', name: 'Lake House', address: '200 Lake Drive', city: 'Austin', state: 'TX', postalCode: '78715', landmark: 'Lakeside Apartments' },
      { id: 'loc-016', name: 'Office', address: '300 Forest Avenue', city: 'Austin', state: 'TX', postalCode: '78716' },
    ],
  },
  {
    id: 'cust-008',
    name: 'Jennifer Brown',
    phone: '+1 555-0108',
    email: 'jbrown@legal.com',
    company: 'Brown Legal LLP',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
    locations: [
      { id: 'loc-017', name: 'Law Office', address: '400 Court Street', city: 'Austin', state: 'TX', postalCode: '78717', landmark: 'Legal District' },
      { id: 'loc-018', name: 'Park Avenue', address: '500 Park Avenue', city: 'Austin', state: 'TX', postalCode: '78718' },
      { id: 'loc-019', name: 'Riverside', address: '600 River Road', city: 'Austin', state: 'TX', postalCode: '78719', landmark: 'Riverside Complex' },
    ],
  },
];

// Categories and Subcategories
export const categories: Category[] = [
  {
    id: 'cat-appetizers',
    name: 'Appetizers',
    subCategories: [
      { id: 'sub-soups', name: 'Soups' },
      { id: 'sub-salads', name: 'Salads' },
      { id: 'sub-starters', name: 'Starters' },
    ],
  },
  {
    id: 'cat-main',
    name: 'Main Course',
    subCategories: [
      { id: 'sub-pasta', name: 'Pasta' },
      { id: 'sub-grills', name: 'Grills' },
      { id: 'sub-rice', name: 'Rice Dishes' },
    ],
  },
  {
    id: 'cat-desserts',
    name: 'Desserts',
    subCategories: [
      { id: 'sub-cakes', name: 'Cakes' },
      { id: 'sub-icecream', name: 'Ice Cream' },
    ],
  },
  {
    id: 'cat-beverages',
    name: 'Beverages',
    subCategories: [
      { id: 'sub-hot', name: 'Hot Drinks' },
      { id: 'sub-cold', name: 'Cold Drinks' },
      { id: 'sub-smoothies', name: 'Smoothies' },
    ],
  },
  {
    id: 'cat-sides',
    name: 'Sides',
    subCategories: [
      { id: 'sub-breads', name: 'Breads' },
      { id: 'sub-dips', name: 'Dips & Sauces' },
    ],
  },
];

// Common Modifiers
const sizeModifiers: ProductModifier[] = [
  { id: 'mod-small', name: 'Small', price: 0, type: 'size' },
  { id: 'mod-medium', name: 'Medium', price: 2, type: 'size' },
  { id: 'mod-large', name: 'Large', price: 4, type: 'size' },
];

const cheeseAddon: ProductModifier = { id: 'mod-cheese', name: 'Extra Cheese', price: 1.5, type: 'addon' };
const baconAddon: ProductModifier = { id: 'mod-bacon', name: 'Add Bacon', price: 2.5, type: 'addon' };
const croutonsAddon: ProductModifier = { id: 'mod-croutons', name: 'Extra Croutons', price: 1, type: 'addon' };
const whippedCreamAddon: ProductModifier = { id: 'mod-whipped', name: 'Whipped Cream', price: 1, type: 'addon' };
const extraShotAddon: ProductModifier = { id: 'mod-shot', name: 'Extra Shot', price: 1.5, type: 'addon' };

// Sample Products
export const products: Product[] = [
  // Appetizers - Soups
  {
    id: 'prod-001',
    name: 'Tomato Basil Soup',
    description: 'Creamy tomato soup with fresh basil and garlic croutons',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
    categoryId: 'cat-appetizers',
    subCategoryId: 'sub-soups',
    isVeg: true,
    isTaxable: true,
    modifiers: [...sizeModifiers, croutonsAddon],
  },
  {
    id: 'prod-002',
    name: 'Chicken Noodle Soup',
    description: 'Classic chicken broth with tender chicken pieces and egg noodles',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=400&h=300&fit=crop',
    categoryId: 'cat-appetizers',
    subCategoryId: 'sub-soups',
    isVeg: false,
    isTaxable: true,
    modifiers: sizeModifiers,
  },
  // Appetizers - Salads
  {
    id: 'prod-003',
    name: 'Caesar Salad',
    description: 'Crisp romaine lettuce with parmesan, croutons, and Caesar dressing',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&h=300&fit=crop',
    categoryId: 'cat-appetizers',
    subCategoryId: 'sub-salads',
    isVeg: true,
    isTaxable: true,
    modifiers: [cheeseAddon, croutonsAddon, baconAddon],
  },
  {
    id: 'prod-004',
    name: 'Greek Salad',
    description: 'Fresh cucumbers, tomatoes, olives, and feta cheese',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=300&fit=crop',
    categoryId: 'cat-appetizers',
    subCategoryId: 'sub-salads',
    isVeg: true,
    isTaxable: true,
    modifiers: [cheeseAddon],
  },
  // Appetizers - Starters
  {
    id: 'prod-005',
    name: 'Spring Rolls',
    description: 'Crispy vegetable spring rolls with sweet chili sauce',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop',
    categoryId: 'cat-appetizers',
    subCategoryId: 'sub-starters',
    isVeg: true,
    isTaxable: true,
    modifiers: [],
  },
  // Main Course - Pasta
  {
    id: 'prod-007',
    name: 'Spaghetti Carbonara',
    description: 'Classic Italian pasta with creamy egg sauce and pancetta',
    price: 16.99,
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop',
    categoryId: 'cat-main',
    subCategoryId: 'sub-pasta',
    isVeg: false,
    isTaxable: true,
    modifiers: [cheeseAddon, baconAddon],
  },
  {
    id: 'prod-008',
    name: 'Penne Arrabbiata',
    description: 'Spicy tomato sauce with garlic and chili flakes',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&h=300&fit=crop',
    categoryId: 'cat-main',
    subCategoryId: 'sub-pasta',
    isVeg: true,
    isTaxable: true,
    modifiers: [cheeseAddon],
  },
  {
    id: 'prod-009',
    name: 'Fettuccine Alfredo',
    description: 'Creamy white sauce with parmesan and herbs',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&h=300&fit=crop',
    categoryId: 'cat-main',
    subCategoryId: 'sub-pasta',
    isVeg: true,
    isTaxable: true,
    modifiers: [cheeseAddon, baconAddon],
  },
  // Main Course - Grills
  {
    id: 'prod-010',
    name: 'Grilled Ribeye Steak',
    description: '12oz prime ribeye with herb butter and vegetables',
    price: 32.99,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&h=300&fit=crop',
    categoryId: 'cat-main',
    subCategoryId: 'sub-grills',
    isVeg: false,
    isTaxable: true,
    modifiers: [],
  },
  {
    id: 'prod-011',
    name: 'Grilled Salmon',
    description: 'Atlantic salmon with lemon dill sauce',
    price: 26.99,
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    categoryId: 'cat-main',
    subCategoryId: 'sub-grills',
    isVeg: false,
    isTaxable: true,
    modifiers: [],
  },
  {
    id: 'prod-012',
    name: 'BBQ Chicken',
    description: 'Smoky BBQ glazed half chicken with coleslaw',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop',
    categoryId: 'cat-main',
    subCategoryId: 'sub-grills',
    isVeg: false,
    isTaxable: true,
    modifiers: [...sizeModifiers],
  },
  // Main Course - Rice Dishes
  {
    id: 'prod-013',
    name: 'Vegetable Biryani',
    description: 'Fragrant basmati rice with mixed vegetables and spices',
    price: 14.99,
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&h=300&fit=crop',
    categoryId: 'cat-main',
    subCategoryId: 'sub-rice',
    isVeg: true,
    isTaxable: true,
    modifiers: [...sizeModifiers],
  },
  {
    id: 'prod-014',
    name: 'Chicken Fried Rice',
    description: 'Wok-tossed rice with chicken and vegetables',
    price: 13.99,
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
    categoryId: 'cat-main',
    subCategoryId: 'sub-rice',
    isVeg: false,
    isTaxable: true,
    modifiers: [...sizeModifiers],
  },
  // Desserts - Cakes
  {
    id: 'prod-015',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center and vanilla ice cream',
    price: 9.99,
    image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop',
    categoryId: 'cat-desserts',
    subCategoryId: 'sub-cakes',
    isVeg: true,
    isTaxable: false,
    modifiers: [whippedCreamAddon],
  },
  {
    id: 'prod-016',
    name: 'New York Cheesecake',
    description: 'Creamy cheesecake with berry compote',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop',
    categoryId: 'cat-desserts',
    subCategoryId: 'sub-cakes',
    isVeg: true,
    isTaxable: false,
    modifiers: [whippedCreamAddon],
  },
  {
    id: 'prod-017',
    name: 'Tiramisu',
    description: 'Italian coffee-flavored layered dessert',
    price: 10.99,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',
    categoryId: 'cat-desserts',
    subCategoryId: 'sub-cakes',
    isVeg: true,
    isTaxable: false,
    modifiers: [],
  },
  // Desserts - Ice Cream
  {
    id: 'prod-018',
    name: 'Gelato Trio',
    description: 'Three scoops of artisan Italian gelato',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1557142046-c704a3adf364?w=400&h=300&fit=crop',
    categoryId: 'cat-desserts',
    subCategoryId: 'sub-icecream',
    isVeg: true,
    isTaxable: false,
    modifiers: [whippedCreamAddon],
  },
  {
    id: 'prod-019',
    name: 'Sundae Supreme',
    description: 'Vanilla ice cream with chocolate sauce, nuts, and cherry',
    price: 8.99,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
    categoryId: 'cat-desserts',
    subCategoryId: 'sub-icecream',
    isVeg: true,
    isTaxable: false,
    modifiers: [whippedCreamAddon],
  },
  // Beverages - Hot Drinks
  {
    id: 'prod-020',
    name: 'Cappuccino',
    description: 'Rich espresso with steamed milk foam',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop',
    categoryId: 'cat-beverages',
    subCategoryId: 'sub-hot',
    isVeg: true,
    isTaxable: false,
    modifiers: [...sizeModifiers, extraShotAddon],
  },
  {
    id: 'prod-021',
    name: 'Hot Chocolate',
    description: 'Creamy chocolate drink with marshmallows',
    price: 4.49,
    image: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=400&h=300&fit=crop',
    categoryId: 'cat-beverages',
    subCategoryId: 'sub-hot',
    isVeg: true,
    isTaxable: false,
    modifiers: [...sizeModifiers, whippedCreamAddon],
  },
  // Beverages - Cold Drinks
  {
    id: 'prod-022',
    name: 'Iced Latte',
    description: 'Chilled espresso with cold milk over ice',
    price: 5.49,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop',
    categoryId: 'cat-beverages',
    subCategoryId: 'sub-cold',
    isVeg: true,
    isTaxable: false,
    modifiers: [...sizeModifiers, extraShotAddon],
  },
  {
    id: 'prod-023',
    name: 'Fresh Lemonade',
    description: 'House-made lemonade with mint',
    price: 3.99,
    image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop',
    categoryId: 'cat-beverages',
    subCategoryId: 'sub-cold',
    isVeg: true,
    isTaxable: false,
    modifiers: [...sizeModifiers],
  },
  // Beverages - Smoothies
  {
    id: 'prod-024',
    name: 'Berry Blast Smoothie',
    description: 'Mixed berries blended with yogurt and honey',
    price: 6.99,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop',
    categoryId: 'cat-beverages',
    subCategoryId: 'sub-smoothies',
    isVeg: true,
    isTaxable: false,
    modifiers: [...sizeModifiers],
  },
  {
    id: 'prod-025',
    name: 'Green Detox Smoothie',
    description: 'Spinach, apple, and ginger wellness blend',
    price: 7.49,
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop',
    categoryId: 'cat-beverages',
    subCategoryId: 'sub-smoothies',
    isVeg: true,
    isTaxable: false,
    modifiers: [...sizeModifiers],
  },
  // Sides - Breads
  {
    id: 'prod-026',
    name: 'Garlic Bread',
    description: 'Toasted bread with garlic butter and herbs',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=400&h=300&fit=crop',
    categoryId: 'cat-sides',
    subCategoryId: 'sub-breads',
    isVeg: true,
    isTaxable: true,
    modifiers: [cheeseAddon],
  },
  {
    id: 'prod-027',
    name: 'Focaccia',
    description: 'Italian flatbread with rosemary and sea salt',
    price: 6.49,
    image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=400&h=300&fit=crop',
    categoryId: 'cat-sides',
    subCategoryId: 'sub-breads',
    isVeg: true,
    isTaxable: true,
    modifiers: [],
  },
  // Sides - Dips
  {
    id: 'prod-029',
    name: 'Guacamole & Chips',
    description: 'Fresh avocado dip with tortilla chips',
    price: 9.49,
    image: 'https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=400&h=300&fit=crop',
    categoryId: 'cat-sides',
    subCategoryId: 'sub-dips',
    isVeg: true,
    isTaxable: true,
    modifiers: [],
  },
  {
    id: 'prod-030',
    name: 'Loaded Nachos',
    description: 'Crispy nachos with cheese, jalapeños, and sour cream',
    price: 11.99,
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=400&h=300&fit=crop',
    categoryId: 'cat-sides',
    subCategoryId: 'sub-dips',
    isVeg: true,
    isTaxable: true,
    modifiers: [cheeseAddon, baconAddon],
  },
];

// Delivery Time Slots
export const deliveryTimeSlots = [
  '9:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '12:00 PM - 1:00 PM',
  '1:00 PM - 2:00 PM',
  '2:00 PM - 3:00 PM',
  '3:00 PM - 4:00 PM',
  '4:00 PM - 5:00 PM',
  '5:00 PM - 6:00 PM',
  '6:00 PM - 7:00 PM',
  '7:00 PM - 8:00 PM',
  '8:00 PM - 9:00 PM',
];

// Tax configuration
export const taxRates = {
  salesTax: 8.25, // 8.25% sales tax
  sgst: 2.5,
  cgst: 2.5,
};

// Delivery fee
export const deliveryFee = 5.00;

// Sample Coupons
export const coupons: Coupon[] = [
  {
    id: 'coupon-001',
    code: 'SAVE10',
    description: 'Save $10 on orders over $50',
    discountType: 'fixed',
    discountValue: 10,
    minOrderValue: 50,
    isActive: true,
  },
  {
    id: 'coupon-002',
    code: 'WELCOME20',
    description: '20% off your first order',
    discountType: 'percentage',
    discountValue: 20,
    maxDiscount: 25,
    isActive: true,
  },
  {
    id: 'coupon-003',
    code: 'FREESHIP',
    description: 'Free delivery on orders over $30',
    discountType: 'fixed',
    discountValue: 5,
    minOrderValue: 30,
    isActive: true,
  },
  {
    id: 'coupon-004',
    code: 'LUNCH15',
    description: '15% off lunch orders',
    discountType: 'percentage',
    discountValue: 15,
    maxDiscount: 20,
    isActive: true,
  },
  {
    id: 'coupon-005',
    code: 'SUMMER25',
    description: '$25 off orders over $100',
    discountType: 'fixed',
    discountValue: 25,
    minOrderValue: 100,
    isActive: true,
  },
  {
    id: 'coupon-006',
    code: 'FAMILY30',
    description: '30% off family meals (max $40)',
    discountType: 'percentage',
    discountValue: 30,
    maxDiscount: 40,
    minOrderValue: 75,
    isActive: true,
  },
  {
    id: 'coupon-007',
    code: 'VIP50',
    description: '$50 VIP discount',
    discountType: 'fixed',
    discountValue: 50,
    minOrderValue: 150,
    isActive: true,
  },
  {
    id: 'coupon-008',
    code: 'NEWBIE5',
    description: '$5 off any order',
    discountType: 'fixed',
    discountValue: 5,
    isActive: true,
  },
];

// Closest Alonti locations
export const alontiLocations: AlontiLocation[] = [
  { id: 'alonti-001', name: 'Alonti Downtown', address: '100 Congress Ave, Austin, TX 78701' },
  { id: 'alonti-002', name: 'Alonti Domain', address: '11601 Domain Dr, Austin, TX 78758' },
  { id: 'alonti-003', name: 'Alonti South Lamar', address: '2200 S Lamar Blvd, Austin, TX 78704' },
  { id: 'alonti-004', name: 'Alonti Round Rock', address: '201 University Oaks Blvd, Round Rock, TX 78665' },
  { id: 'alonti-005', name: 'Alonti Cedar Park', address: '1890 Ranch Shopping Center, Cedar Park, TX 78613' },
];

// Sales areas
export const salesAreas: SalesArea[] = [
  { id: 'area-001', name: 'North Austin' },
  { id: 'area-002', name: 'South Austin' },
  { id: 'area-003', name: 'East Austin' },
  { id: 'area-004', name: 'West Austin' },
  { id: 'area-005', name: 'Downtown' },
  { id: 'area-006', name: 'Round Rock' },
  { id: 'area-007', name: 'Cedar Park' },
  { id: 'area-008', name: 'Pflugerville' },
];
