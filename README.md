# New Life Foundation - NGO Website

A full-stack multi-page NGO website focused on Poverty Support and Harassment Help.

## Features

- **Multi-page routing** with Next.js App Router
- **MongoDB database** for storing all form submissions
- **Email notifications** via Nodemailer (Gmail)
- **Admin dashboard** with login protection
- **Responsive design** with Tailwind CSS
- **Payment integration** (QR code + fake card form UI)

## Tech Stack

- **Frontend:** Next.js 14 (App Router), React, TypeScript, Tailwind CSS
- **Backend:** Next.js API Routes
- **Database:** MongoDB with Mongoose
- **Email:** Nodemailer with Gmail
- **Authentication:** JWT for admin login

## Pages

- `/` - Home page
- `/about` - About Us
- `/work` - Our Work
- `/help` - Get Help (Food/Shelter/Harassment forms)
- `/report` - Report Harassment
- `/volunteer` - Volunteer Registration
- `/police` - Police Involvement Information
- `/contact` - Contact Us
- `/donate` - Donate (QR + Card form)
- `/thank-you` - Thank You page
- `/admin` - Admin Dashboard (login protected)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
MONGODB_URI=mongodb://localhost:27017/New Life-foundation
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/New Life-foundation

EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password

ADMIN_PASSWORD=admin123
JWT_SECRET=your-secret-key-change-this-in-production
```

### 3. Gmail App Password Setup

To use Gmail with Nodemailer, you need to:

1. Enable 2-Factor Authentication on your Google account
2. Go to Google Account Settings > Security > App Passwords
3. Generate an app password for "Mail"
4. Use that app password as `EMAIL_PASS` in your `.env` file

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production

```bash
npm run build
npm start
```

## Database Models

- **Contact** - Contact form submissions
- **Report** - Harassment reports
- **Volunteer** - Volunteer registrations
- **Donation** - Donation records
- **HelpRequest** - Help requests (food/shelter/harassment)

## Admin Dashboard

Access the admin dashboard at `/admin`. Default password is set in `ADMIN_PASSWORD` environment variable.

The admin dashboard allows you to view:
- All contact messages
- All harassment reports
- All volunteer registrations
- All donations
- All help requests

## Email Notifications

All form submissions automatically send email notifications to the address specified in `EMAIL_USER`.

## Deployment

This project is ready for deployment on platforms like:
- Vercel (recommended for Next.js)
- Netlify
- AWS
- Any Node.js hosting platform

Make sure to:
1. Set all environment variables in your hosting platform
2. Ensure MongoDB is accessible (use MongoDB Atlas for cloud hosting)
3. Update CORS settings if needed

## Notes

- The payment form on the donate page is UI-only (fake) for demonstration purposes
- Replace the QR code placeholder with an actual QR code image
- The admin password should be changed in production
- JWT_SECRET should be a strong random string in production

## License

This project is created for New Life Foundation.




