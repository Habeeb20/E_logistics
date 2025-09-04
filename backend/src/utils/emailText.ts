// Helper function to generate the styled email template
export function getVerificationEmailTemplate(firstname: string, verifyCode: string) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { font-family: 'Poppins', sans-serif; background-color: #E0E0E0; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 20px auto; background-color: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
        .header { background: linear-gradient(to right, #FFC107, #333333); color: #fff; padding: 20px; text-align: center; border-top-left-radius: 20px; border-top-right-radius: 20px; }
        .content { padding: 30px; color: #333333; text-align: center; }
        .code { font-size: 24px; font-weight: bold; color: #FFC107; background-color: #E0E0E0; padding: 10px 20px; border-radius: 10px; display: inline-block; }
        .footer { padding: 20px; text-align: center; color: #333333; font-size: 12px; background-color: #E0E0E0; }
      </style>
    </head>
    <body>
      <div className="container">
        <div className="header">
          <h1>Welcome to ChowDeck</h1>
        </div>
        <div className="content">
          <p>Hi ${firstname},</p>
          <p>Thank you for signing up! Please use the verification code below to complete your account setup.</p>
          <div className="code">${verifyCode}</div>
          <p>This code will expire in 10 minutes. If you didn’t request this, please contact support.</p>
        </div>
        <div className="footer">
          <p>&copy; 2025 ChowDeck. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}
