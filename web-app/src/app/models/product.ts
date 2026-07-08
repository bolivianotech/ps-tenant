export interface Product {
  id: string;
  name: string;
  price: number;
  sku: string;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  subtotal: number;
}
