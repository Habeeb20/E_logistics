// import { Schema, model } from 'mongoose';

// interface IUser {
//   firstname: string;
//   lastname: string;
//   phoneNumber: string;
//   email: string;
//   state: string;
//   lga: string;
//   password: string;
//   uniqueNumber: string;
//   createdAt: Date;
// }

// const UserSchema = new Schema<IUser>({
//   firstname: { type: String, required: true },
//   lastname: { type: String, required: true },
//   phoneNumber: { type: String, required: true, unique: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   state: { type: String, required: true },
//   lga: { type: String, required: true },
//   uniqueNumber: { type: String, unique: true },
//   createdAt: { type: Date, default: Date.now },
// });

// export const User = model<IUser>('User', UserSchema);




import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
  firstname: string;
  lastname: string;
  phoneNumber: string;
  email: string;
  state: string;
  lga: string;
  password: string;
  uniqueNumber: string;
  verifyCode?: string; // Optional field for email verification code
  isVerified: boolean; // Tracks if email is verified
  createdAt: Date;
  updatedAt?: Date; // Optional for automatic updates
  verifyCodeExpires?: Date; 
}

const UserSchema = new Schema<IUser>(
  {
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    phoneNumber: {
      type: String,
      required: true,
      unique: true,
      match: [/^\+?[\d\s-]{10,}$/, 'Please enter a valid phone number'], // Basic phone validation
    },
    email: {
      type: String,
      required: true,
      unique: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email'], // Basic email validation
    },
    password: { type: String, required: true },
    state: { type: String, required: true },
    lga: { type: String, required: true },
    uniqueNumber: { type: String, unique: true },
    verifyCode: { type: String }, // Optional, for email verification
    isVerified: { type: Boolean, default: false }, // Default to false until verified
    verifyCodeExpires: { type: Date },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' }, // Automatic timestamps
  }
);

// Index for faster queries on email and phoneNumber
UserSchema.index({ email: 1 });
UserSchema.index({ phoneNumber: 1 });

export const User = model<IUser>('User', UserSchema);