export interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

export interface Meta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: Dimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: Meta;
  thumbnail: string;
  images: string[];
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export interface ProductsState {
  items: Product[];
  total: number;
  productsLoaded: boolean;
  loading: boolean;
  error: string | null;
  singleProduct: Product | null;
  singleLoading: boolean;
  singleError: string | null;
  searchResults: Product[];
  searchTotal: number;
  searchLoading: boolean;
  sortBy: string;
  sortOrder: string;
  categories: Category[];
  categoriesLoading: boolean;
  categoryList: string[];
  categoryListLoading: boolean;
  categoryProducts: Product[];
  categoryProductsTotal: number;
  categoryProductsLoading: boolean;
}

// --- Shared types (moved from _interfaces) ---

export type PaymentStatus = "Paid" | "Unpaid";
export type DeliveryStatus = "Delivered" | "Pending" | "Shipped" | "Cancelled";

export interface Order {
  id: string;
  product: string;
  image: string;
  date: string;
  price: number;
  payment: PaymentStatus;
  status: DeliveryStatus;
}

export interface OrderStatsCardData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtitle: string;
}

export interface CustomerStatsData {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtitle?: string;
}

// --- User types ---

export interface Hair {
  color: string;
  type: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface Address {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  coordinates: Coordinates;
  country: string;
}

export interface Bank {
  cardExpire: string;
  cardNumber: string;
  cardType: string;
  currency: string;
  iban: string;
}

export interface Company {
  department: string;
  name: string;
  title: string;
  address: Address;
}

export interface Crypto {
  coin: string;
  wallet: string;
  network: string;
}

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: Hair;
  ip: string;
  address: Address;
  macAddress: string;
  university: string;
  bank: Bank;
  company: Company;
  ein: string;
  ssn: string;
  userAgent: string;
  crypto: Crypto;
  role: string;
}

export interface UsersState {
  users: User[];
  total: number;
  skip: number;
  limit: number;
  loading: boolean;
  error: string | null;
  singleUser: User | null;
  singleLoading: boolean;
  singleError: string | null;
  searchResults: User[];
  searchTotal: number;
  searchLoading: boolean;
}
