# MongoDB Database Setup - Complete Guide

## ✅ Database System Status

All database connections and API routes are now fully configured and ready to use!

## 📋 Database Models

### 1. Contact Model (`models/Contact.ts`)
- **Fields:**
  - `name` (required)
  - `email` (required)
  - `message` (required)
  - `createdAt` (auto-generated)

### 2. HelpRequest Model (`models/HelpRequest.ts`)
- **Fields:**
  - `type` (required): `'poverty'` | `'harassment'`
  - `name` (optional)
  - `city` (required)
  - `problem` (required)
  - `phone` (optional)
  - `emergency` (boolean, default: false)
  - `createdAt` (auto-generated)

### 3. Report Model (`models/Report.ts`)
- **Fields:**
  - `name` (optional)
  - `city` (required)
  - `message` (required)
  - `phone` (optional)
  - `anonymous` (boolean, default: false)
  - `createdAt` (auto-generated)

### 4. Volunteer Model (`models/Volunteer.ts`)
- **Fields:**
  - `name` (required)
  - `city` (required)
  - `skills` (required)
  - `availability` (required)
  - `phone` (required)
  - `createdAt` (auto-generated)

### 5. Donation Model (`models/Donation.ts`)
- **Fields:**
  - `name` (optional)
  - `amount` (required, number)
  - `method` (required): `'QR'` | `'Card'`
  - `createdAt` (auto-generated)

## 🔌 API Routes

### Public Routes (Save to Database)

1. **POST `/api/contact`** - Save contact message
   - Returns: `{ success: true, message: "...", contact: {...} }`

2. **POST `/api/help`** - Save help request
   - Body: `{ type, name?, city, problem, phone?, emergency? }`
   - Returns: `{ success: true, message: "...", helpRequest: {...} }`

3. **POST `/api/report`** - Save harassment report
   - Body: `{ name?, city, message, phone?, anonymous? }`
   - Returns: `{ success: true, message: "...", report: {...} }`

4. **POST `/api/volunteer`** - Save volunteer registration
   - Body: `{ name, city, skills, availability, phone }`
   - Returns: `{ success: true, message: "...", volunteer: {...} }`

5. **POST `/api/donate`** - Save donation
   - Body: `{ amount, name?, method: 'QR' | 'Card' }`
   - Returns: `{ success: true, message: "...", donation: {...} }`

### Admin Routes (View All Data)

1. **GET `/api/admin/contacts`** - Get all contact messages
   - Returns: `{ success: true, data: [...], count: number }`

2. **GET `/api/admin/help`** - Get all help requests
   - Returns: `{ success: true, data: [...], count: number }`

3. **GET `/api/admin/reports`** - Get all harassment reports
   - Returns: `{ success: true, data: [...], count: number }`

4. **GET `/api/admin/volunteers`** - Get all volunteers
   - Returns: `{ success: true, data: [...], count: number }`

5. **GET `/api/admin/donations`** - Get all donations
   - Returns: `{ success: true, data: [...], count: number, total: number }`

## 🚀 Quick Setup

### Step 1: Create `.env` file

Create a `.env` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/New Life-foundation
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
ADMIN_PASSWORD=admin123
JWT_SECRET=your-secret-key-change-this
```

### Step 2: MongoDB Options

**Option A: Local MongoDB**
```env
MONGODB_URI=mongodb://localhost:27017/New Life-foundation
```

**Option B: MongoDB Atlas (Cloud)**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/New Life-foundation
```

### Step 3: Test the Connection

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Submit a form on your website (Contact, Help, Report, Volunteer, or Donate)

3. Check the console - you should see:
   - ✅ MongoDB Connected Successfully
   - ✅ Email sent successfully (if email is configured)

4. Check your MongoDB database - the data should be saved!

## 📊 Database Features

✅ **Automatic Connection Caching** - Reuses connections for better performance  
✅ **Error Handling** - Graceful error messages  
✅ **Email Notifications** - Optional (works even if not configured)  
✅ **Type Safety** - Full TypeScript support  
✅ **Production Ready** - Optimized for Next.js App Router  

## 🔍 Viewing Data

### Method 1: Admin Dashboard
- Go to `/admin` page
- Login with your admin password
- View all data in organized tables

### Method 2: API Routes
- Use the admin API routes listed above
- Example: `GET http://localhost:3000/api/admin/contacts`

### Method 3: MongoDB Directly
- Use MongoDB Compass or any MongoDB client
- Connect to your database
- View collections: `contacts`, `helprequests`, `reports`, `volunteers`, `donations`

## ✨ Features

- **All forms save to database automatically**
- **Email notifications** (optional, won't break if not configured)
- **Admin dashboard** to view all submissions
- **Sorted by newest first** in admin routes
- **Type-safe** with TypeScript
- **Production-ready** code

## 🎯 What Happens When Someone Submits a Form?

1. Form data is sent to the API route
2. API connects to MongoDB
3. Data is saved to the appropriate collection
4. Email notification is sent (if configured)
5. Success response is returned to the user
6. User sees beautiful green success message

## 🔒 Security Notes

- Never commit `.env` file to Git (already in `.gitignore`)
- Use strong passwords in production
- Change `JWT_SECRET` to a random string
- Use MongoDB Atlas with proper authentication in production

## 📝 Example API Usage

### Save a Contact Message
```javascript
fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John Doe',
    email: 'john@example.com',
    message: 'Hello, I need help!'
  })
})
```

### Get All Contacts (Admin)
```javascript
fetch('/api/admin/contacts')
  .then(res => res.json())
  .then(data => console.log(data.data))
```

## ✅ Everything is Ready!

Just add your MongoDB URI and Gmail credentials to `.env` and everything will work automatically!



