export interface IUser {
  _id?: string;
  firstname: string;
  lastname: string;
  phoneNumber: string;
  email: string;
  password: string;
  state: string;
  lga: string;
  uniqueNumber: string;
  createdAt: Date;
}

export interface IOrder {
  userId: string;
  restaurantId: string;
  riderId?: string;
  items: { itemId: string; quantity: number }[];
  total: number;
  status: 'pending' | 'confirmed' | 'assigned' | 'delivered';
  createdAt: Date;
}