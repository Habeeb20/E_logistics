import { Schema, model } from 'mongoose';

interface IOrder {
  userId: string;
  restaurantId: string;
  riderId?: string;
  items: { itemId: string; quantity: number }[];
  total: number;
  status: 'pending' | 'confirmed' | 'assigned' | 'delivered';
  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>({
  userId: { type: String, required: true },
  restaurantId: { type: String, required: true },
  riderId: { type: String },
  items: [{ itemId: String, quantity: Number }],
  total: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'confirmed', 'assigned', 'delivered'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

export const Order = model<IOrder>('Order', OrderSchema);