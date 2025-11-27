export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'CPU' | 'Motherboard' | 'RAM' | 'SSD' | 'GPU' | 'Power Supply' | 'Case';
  brand: string;
  stock: number;
  images: string[];
  specifications: Record<string, string>;
  reviews: Review[];
  avgRating: number;
};

export type Order = {
    id: string;
    date: string;
    status: 'Processing' | 'Shipped' | 'Delivered';
    total: number;
    trackingNumber?: string;
    trackingUrl?: string;
    items: {
        productId: string;
        productName: string;
        quantity: number;
        price: number;
    }[];
};

export type CartItem = {
    product: Product;
    quantity: number;
};
