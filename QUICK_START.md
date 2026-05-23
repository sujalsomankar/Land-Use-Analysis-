# Quick Start - Email Verification Setup

## Prerequisites
✅ All code changes have been implemented
✅ Backend and Frontend updated with email verification

## Steps to Enable Email Verification

### 1. Configure Gmail (if not already done)

1. Go to [Google Account Settings](https://myaccount.google.com)
2. Enable 2-Step Verification
3. Generate an [App Password](https://support.google.com/accounts/answer/185833)
4. Copy the 16-character app password

### 2. Update .env File

Edit `backend/.env`:
```env
MONGO_URI=mongodb+srv://gbchannel777_db_user:MDsLJy132Xx9hYBh@cluster0.b9bpjpw.mongodb.net/
PORT=5000
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=your_16_char_app_password
JWT_SECRET=70dde23ef5d0e1773165c0c9162e39a542e89cc97d8041c8c7790c9f71a3ad56
ADMIN_EMAIL=admin@lulc.com
ADMIN_PASSWORD=admin123
```

### 3. Install Dependencies (if needed)

Backend already has required packages, but verify:
```bash
cd backend
npm install
```

Frontend already has required packages:
```bash
cd frontend
npm install
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm start
# or
node server.js
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 5. Test Email Verification

1. Open http://localhost:5173/register
2. Register with a test email address
3. Check your email inbox for verification link
4. Click the verification link
5. You should see success message and redirect to login
6. Login with your credentials

## Features Implemented

✅ **Email Verification on Registration**
- Users must verify email before logging in
- Verification token expires in 24 hours
- Can resend verification email

✅ **Enhanced Login**
- Checks if email is verified
- Shows helpful message if email not verified
- Option to resend verification email

✅ **Enhanced Registration**
- Shows verification prompt after registration
- Displays registered email
- Option to resend verification email
- Links to help users get verified

✅ **Professional Email Templates**
- Verification email with branded design
- Welcome email after verification
- Password reset emails (already implemented)

## File Changes Summary

### Backend:
- `models/User.js` - Added email verification fields
- `routes/authRoutes.js` - Added verify-email and resend-verification-email endpoints

### Frontend:
- `context/AuthContext.jsx` - Added verifyEmail and resendVerificationEmail methods
- `pages/VerifyEmail.jsx` - New page for email verification
- `pages/Register.jsx` - Updated with verification prompt
- `pages/Login.jsx` - Updated to handle unverified emails
- `App.jsx` - Added verify-email route

## Troubleshooting

### Email Not Sending?
1. Check if EMAIL_USER and EMAIL_PASS are correct in `.env`
2. Verify Gmail app password is used (not regular password)
3. Check backend console for errors

### Verification Link Not Working?
1. Make sure localhost:5173 is correct (match your frontend URL)
2. Check if token is still valid (24 hour expiry)
3. Verify database connection

### Can't Login After Email Verification?
1. Refresh page and clear browser cache
2. Check MongoDB to ensure user has `isEmailVerified: true`
3. Check backend logs for JWT errors

## Next Steps

- Test the complete registration → verification → login flow
- Verify emails are being received correctly
- Test resending verification emails
- Test login attempts with unverified emails

## Support

All email functionality uses:
- Nodemailer (already configured)
- Gmail SMTP
- Crypto for secure token generation
- MongoDB for user data

For detailed documentation, see `EMAIL_VERIFICATION_IMPLEMENTATION.md`
