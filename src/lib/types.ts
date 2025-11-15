
export interface Car {
  id: string;
  name: string;
  brand: string;
  price: number;
  description: string;
  imageUrl: string;
  category: string[];
  topSpeed: number;
  acceleration: number;
  engine: string;
  transmission: string;
  fuel: string;
  seatingCapacity: number;
  color: string[];
  stock: number;
  featured: boolean;
  discountPercentage?: number;
  rating: number;
}

export interface CartItem {
  id: string;
  quantity: number;
  car: Car;
}

export interface OrderDetails {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: 'card' | 'netbanking' | 'upi';
}

export interface Category {
  id: string;
  name: string;
}

export interface Brand {
  id: string;
  name: string;
}
