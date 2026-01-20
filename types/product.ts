export interface Product {
  id: string;
  name: string;
  description: string;
  fullDescription?: string;
  benefits: string[];
  images: string[];
  price: number;
  category: string;
  brand: string;
  vehicleType: string[];
  compatibility: string[];
  stock: number;
  onSale?: boolean;
  discount?: number;
  sku?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ProductFilters {
  category?: string;
  brand?: string;
  vehicleType?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
}
