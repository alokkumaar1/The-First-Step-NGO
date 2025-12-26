# Environment Variables Setup

Since the `.env` file cannot be created automatically (it's in .gitignore for security), please create it manually:

## Steps:

1. Create a new file named `.env` in the root directory (same level as `package.json`)

2. Copy and paste the following content:

```env
MONGODB_URI=mongodb://localhost:27017/New Life-foundation
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
ADMIN_PASSWORD=admin123
JWT_SECRET=your-secret-key-change-this-in-production
```

3. Replace the placeholder values:
   - **MONGODB_URI**: Your MongoDB connection string (local or MongoDB Atlas)
   - **EMAIL_USER**: Your Gmail address
   - **EMAIL_PASS**: Gmail app password (see instructions below)
   - **ADMIN_PASSWORD**: Choose a secure password for admin login
   - **JWT_SECRET**: Generate a random string (you can use: `openssl rand -base64 32`)

## Getting Gmail App Password:

1. Go to your Google Account: https://myaccount.google.com
2. Click on **Security** in the left sidebar
3. Enable **2-Step Verification** if not already enabled
4. Scroll down and click on **App passwords**
5. Select **Mail** and **Other (Custom name)**
6. Enter "New Life Foundation" as the name
7. Click **Generate**
8. Copy the 16-character password (spaces don't matter)
9. Paste it as `EMAIL_PASS` in your `.env` file

## Important Notes:

- Never commit the `.env` file to Git (it's already in .gitignore)
- Use strong passwords in production
- For production, use MongoDB Atlas or a secure cloud database
- Change `JWT_SECRET` to a strong random string in production




