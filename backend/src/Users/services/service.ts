
import { User } from 'Users/models/userSchema/user';
import { Order } from 'Orders/models/orderSchema';
import { hashPassword, comparePassword, isValidEmail, isValidPhoneNumber, generateOTP } from 'utils/function';


export async function createUser(firstname: string, lastname: string, phoneNumber: string, email: string, password: string, state: string, lga: string) {
  if (!isValidEmail(email)) {
    throw new Error('Invalid email format');
  }
  if (!isValidPhoneNumber(phoneNumber)) {
    throw new Error('Invalid phone number format');
  }
  const existingUser = await User.findOne({ $or: [{ email }, { phoneNumber }] });
  if (existingUser) {
    throw new Error('Email or phone number already exists');
  }
  let uniqueNumber = generateOTP();
  let existingUniqueNumber = await User.findOne({ uniqueNumber });
  while (existingUniqueNumber) {
    uniqueNumber = generateOTP();
    existingUniqueNumber = await User.findOne({ uniqueNumber });
  }
  const hashedPassword = await hashPassword(password);
  const user = new User({ firstname, lastname, phoneNumber, email, password: hashedPassword, state, lga, uniqueNumber });
  return await user.save();
}

export async function authenticateUser(email: string, password: string) {
  const user = await User.findOne({ email });
  if (!user || !await comparePassword(password, user.password)) {
    throw new Error('Invalid credentials');
  }
  return user;
}

export async function getUserOrders(userId: string) {
  return await Order.find({ userId });
}

export async function requestPasswordReset(email: string, phoneNumber: string) {
  const user = await User.findOne({ email, phoneNumber });
  if (!user) {
    throw new Error('User not found');
  }
  const resetToken = generateOTP();
  user.uniqueNumber = resetToken;
  return await user.save();
}

export async function resetUserPassword(email: string, phoneNumber: string, resetToken: string, newPassword: string) {
  const user = await User.findOne({ email, phoneNumber, uniqueNumber: resetToken });
  if (!user) {
    throw new Error('Invalid reset token or user not found');
  }
  user.password = await hashPassword(newPassword);
  user.uniqueNumber = generateOTP();
  return await user.save();
}