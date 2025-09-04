import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { User } from '../models/userSchema/user';
import { Order } from '../../Orders/models/orderSchema';
import { hashPassword,  comparePassword, isStrongPassword, sendEmail, handleError, isValidEmail, isValidPhoneNumber, generateOTP } from '../../utils/function';
import { getVerificationEmailTemplate } from '../../utils/emailText';

// export async function signup(req: Request, res: Response) {
//   try {
//     const { firstname, lastname, phoneNumber, email, password, state, lga } = req.body;
//     if (!firstname || !lastname || !phoneNumber || !email || !password || !state || !lga) {
//       return handleError(res, 400, 'Missing required fields');
//     }
//     if (!isValidEmail(email)) {
//       return handleError(res, 400, 'Invalid email format');
//     }
//     if (!isValidPhoneNumber(phoneNumber)) {
//       return handleError(res, 400, 'Invalid phone number format');
//     }
//       if (!isStrongPassword(password)) {
//       return handleError(res, 400, 'Password must be at least 6 characters long, contain an uppercase letter, and a special character (!@#$%^&*(),.?":{}|<>).');
//     }
//     const existingUser = await User.findOne({ $or: [{ email }, { phoneNumber }] });
//     if (existingUser) {
//       return handleError(res, 400, 'Email or phone number already exists');
//     }
//     const hashedPassword = await hashPassword(password);
//     const uniqueNumber = generateOTP(); // 4-digit unique number
//     const existingUniqueNumber = await User.findOne({ uniqueNumber });
//     if (existingUniqueNumber) {
//       return handleError(res, 400, 'Unique number already exists, try again');
//     }
//     const user = new User({ firstname, lastname, phoneNumber, email, password: hashedPassword, state, lga, uniqueNumber });
//     await user.save();
//     await sendEmail(email, 'Welcome', `Hi ${firstname}, your account has been created! Your unique number is ${uniqueNumber}.`);
//     const token = jwt.sign({ email, userId: user._id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
//     res.status(201).json({ token, uniqueNumber });
//   } catch (error) {
//     return handleError(res, 500, 'Failed to create user');
//   }
// }

export async function signup(req: Request, res: Response) {
  try {
    const { firstname, lastname, phoneNumber, email, password, state, lga } = req.body;
    if (!firstname || !lastname || !phoneNumber || !email || !password || !state || !lga) {
      return handleError(res, 400, 'Missing required fields');
    }
    if (!isValidEmail(email)) {
      return handleError(res, 400, 'Invalid email format');
    }
    if (!isValidPhoneNumber(phoneNumber)) {
      return handleError(res, 400, 'Invalid phone number format');
    }
    if (!isStrongPassword(password)) {
      return handleError(res, 400, 'Password must be at least 6 characters long, contain an uppercase letter, and a special character (!@#$%^&*(),.?":{}|<>).');
    }
    const existingUser = await User.findOne({ $or: [{ email }, { phoneNumber }] });
    if (existingUser) {
      return handleError(res, 400, 'Email or phone number already exists');
    }
    const hashedPassword = await hashPassword(password);
    const uniqueNumber = generateOTP(); // 4-digit unique number
    const existingUniqueNumber = await User.findOne({ uniqueNumber });
    if (existingUniqueNumber) {
      return handleError(res, 400, 'Unique number already exists, try again');
    }
    const verifyCode = generateOTP(); // Generate a 4-digit verification code
    const user = new User({ firstname, lastname, phoneNumber, email, password: hashedPassword, state, lga, uniqueNumber, verifyCode });
    await user.save();
    await sendEmail(email, 'Email Verification', getVerificationEmailTemplate(firstname, verifyCode));
    const token = jwt.sign({ email, userId: user._id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
    res.status(201).json({ token, uniqueNumber, email: user.email }); 
  } catch (error) {
    return handleError(res, 500, 'Failed to create user');
  }
}

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return handleError(res, 400, 'Missing required fields');
    }
    const user = await User.findOne({ email });
    if (!user || !await comparePassword(password, user.password)) {
      return handleError(res, 401, 'Invalid credentials');
    }
    const token = jwt.sign({ email, userId: user._id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
    res.json({ token });
  } catch (error) {
    return handleError(res, 500, 'Login failed');
  }
}


export async function verifyEmail(req: Request, res: Response) {
  try {
    console.log('Request body:', req.body); 
    const { code, email } = req.body;

    if (!code || !email) {
      console.log('Missing fields:', { code, email }); 
      return handleError(res, 400, 'Missing verify code or email');
    }

    const user = await User.findOne({ email });
    console.log('Found user:', user); 
    if (!user) {
      return handleError(res, 400, 'User not found');
    }

    console.log('Verify code comparison:', { userVerifyCode: user.verifyCode, receivedCode: code }); // Debug: Compare codes
    if (user.verifyCode !== code) {
      return handleError(res, 400, 'Invalid verification code');
    }

    // Update user verification status and clear verifyCode
    user.isVerified = true;
    user.verifyCode = undefined;
    await user.save();
    console.log('User saved:', user); // Debug: Log after save

    const token = jwt.sign({ email: user.email, userId: user._id }, process.env.JWT_SECRET!, { expiresIn: '24h' });
    console.log('Generated token:', token); // Debug: Log token
    res.status(200).json({ message: 'Email verified successfully', token });
  } catch (error) {
    console.error('Error in verifyEmail:', error); // Debug: Log any errors
    return handleError(res, 500, 'Failed to verify email');
  }
}




export async function resendVerificationCode(req: Request, res: Response) {
  try {
    const { email } = req.body;

    if (!email) {
      return handleError(res, 400, 'Email is required');
    }

    const user = await User.findOne({ email });
    if (!user) {
      return handleError(res, 400, 'User not found');
    }

    if (user.isVerified) {
      return handleError(res, 400, 'Email already verified');
    }

    const newVerifyCode = generateOTP(); 
    user.verifyCode = newVerifyCode;
    user.verifyCodeExpires = new Date(Date.now() + 10 * 60 * 1000); 
    await user.save();

    await sendEmail(email, 'Email Verification', getVerificationEmailTemplate(user.firstname, newVerifyCode));
    res.status(200).json({ message: 'Verification code resent successfully' });
  } catch (error) {
    return handleError(res, 500, 'Failed to resend verification code');
  }
}




export async function getProfile(req: Request, res: Response) {
  try {
    const user = await User.findById((req as any).user.userId).select('-password');
    if (!user) {
      return handleError(res, 404, 'User not found');
    }
    res.json(user);
  } catch (error) {
    return handleError(res, 500, 'Failed to fetch profile');
  }
}

export async function getOrders(req: Request, res: Response) {
  try {
    const orders = await Order.find({ userId: (req as any).user.userId });
    res.json(orders);
  } catch (error) {
    return handleError(res, 500, 'Failed to fetch orders');
  }
}

export async function requestPasswordReset(req: Request, res: Response) {
  try {
    const { email, phoneNumber } = req.body;
    if (!email || !phoneNumber) {
      return handleError(res, 400, 'Email and phone number required');
    }
    const user = await User.findOne({ email, phoneNumber });
    if (!user) {
      return handleError(res, 404, 'User not found');
    }
    const resetToken = generateOTP(); // 4-digit reset token
    user.uniqueNumber = resetToken; // Temporarily store reset token in uniqueNumber
    await user.save();
    await sendEmail(email, 'ChowDeck Password Reset', `Your password reset token is ${resetToken}. Use it to reset your password.`);
    res.json({ message: 'Password reset token sent to email' });
  } catch (error) {
    return handleError(res, 500, 'Failed to request password reset');
  }
}

export async function resetPassword(req: Request, res: Response) {
  try {
    const { email, phoneNumber, resetToken, newPassword } = req.body;
    if (!email || !phoneNumber || !resetToken || !newPassword) {
      return handleError(res, 400, 'Missing required fields');
    }
    const user = await User.findOne({ email, phoneNumber, uniqueNumber: resetToken });
    if (!user) {
      return handleError(res, 400, 'Invalid reset token or user not found');
    }
    user.password = await hashPassword(newPassword);
    user.uniqueNumber = generateOTP(); // Generate new unique number after reset
    await user.save();
    await sendEmail(email, 'ChowDeck Password Reset Successful', 'Your password has been reset successfully.');
    res.json({ message: 'Password reset successful' });
  } catch (error) {
    return handleError(res, 500, 'Failed to reset password');
  }
}

