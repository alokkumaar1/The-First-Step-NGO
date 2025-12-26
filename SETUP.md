# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Environment Variables

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/New Life-foundation
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
ADMIN_PASSWORD=admin123
JWT_SECRET=change-this-to-a-random-string
```

### Getting Gmail App Password:

1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Go to Security > App Passwords
4. Select "Mail" and "Other (Custom name)"
5. Enter "New Life Foundation" as the name
6. Copy the generated 16-character password
7. Use it as `EMAIL_PASS` in your `.env` file

## Step 3: Start MongoDB

Make sure MongoDB is running on your system, or use MongoDB Atlas (cloud).

For local MongoDB:
```bash
# Windows (if installed as service, it should auto-start)
# Or download MongoDB Community Server

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

## Step 4: Run the Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your website!

## Step 5: Access Admin Dashboard

1. Go to `http://localhost:3000/admin`
2. Enter the password from `ADMIN_PASSWORD` in your `.env` file
3. View all submissions, reports, donations, etc.

## Adding QR Code Image

To add a real QR code image for donations:

1. Generate a QR code for your payment UPI/account
2. Save it as `public/qr-code.png`
3. In `app/donate/page.tsx`, replace the placeholder div with:
   ```tsx
   <Image src="/qr-code.png" alt="Donation QR Code" width={256} height={256} />
   ```
4. Don't forget to import Image from 'next/image'

## Production Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Other Platforms

- Ensure Node.js 18+ is available
- Set all environment variables
- Run `npm run build` and `npm start`
- Make sure MongoDB is accessible (use MongoDB Atlas for cloud)

## Troubleshooting

### Email not sending?
- Verify Gmail app password is correct
- Check that 2-Step Verification is enabled
- Ensure `EMAIL_USER` is your full Gmail address

### MongoDB connection error?
- Verify MongoDB is running
- Check `MONGODB_URI` is correct
- For Atlas, ensure IP is whitelisted

### Admin login not working?
- Check `ADMIN_PASSWORD` matches what you're entering
- Verify `JWT_SECRET` is set




