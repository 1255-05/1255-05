# InkFlow Setup Guide

This guide will help you set up and run the InkFlow blogging platform on your local machine.

## 📋 Prerequisites

1. **Node.js** (v18 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **MongoDB**
   - **Option A: Local Installation**
     - Download from [mongodb.com](https://www.mongodb.com/try/download/community)
     - Start MongoDB: `mongod`
   
   - **Option B: MongoDB Atlas (Cloud)**
     - Create free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
     - Create a cluster and get connection string

3. **Git** (optional, for cloning)
   - Download from [git-scm.com](https://git-scm.com/)

## 🚀 Quick Start

### Step 1: Navigate to Project Directory

```bash
cd inkflow
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Next.js 16
- React 19
- NextAuth.js
- MongoDB & Mongoose
- Tailwind CSS
- TypeScript

### Step 3: Configure Environment Variables

The `.env.local` file is already created. Update it with your settings:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/inkflow

# For MongoDB Atlas, use:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inkflow

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-change-this-in-production

# Application
NODE_ENV=development
```

**Important**: Generate a secure `NEXTAUTH_SECRET`:
```bash
openssl rand -base64 32
```

### Step 4: Start MongoDB

**For Local MongoDB:**
```bash
mongod
```

**For MongoDB Atlas:**
- No action needed, it's already running in the cloud

### Step 5: Run the Development Server

```bash
npm run dev
```

The application will start at [http://localhost:3000](http://localhost:3000)

## 👥 Creating Your First Users

### 1. Create an Admin Account

1. Go to [http://localhost:3000/auth/signup](http://localhost:3000/auth/signup)
2. Fill in the registration form:
   - Name: Your Name
   - Email: admin@inkflow.com
   - Role: Select "Write and publish blogs"
   - Password: Your secure password
3. Click "Create Account"

**Note**: To make this user an admin, you'll need to update the database directly:

```javascript
// Using MongoDB Shell or Compass
db.users.updateOne(
  { email: "admin@inkflow.com" },
  { $set: { role: "admin" } }
)
```

### 2. Create an Author Account

1. Go to signup page
2. Select "Write and publish blogs" as role
3. Complete registration

### 3. Create a Reader Account

1. Go to signup page
2. Select "Read blogs" as role
3. Complete registration

## ✍️ Creating Your First Blog

1. **Sign in** as an Author or Admin
2. Click **"Write"** in the navigation bar or **"Create New Blog"** in dashboard
3. Fill in the blog details:
   - Title: Your blog title
   - Category: Choose from dropdown
   - Tags: Comma-separated (e.g., "technology, web, nextjs")
   - Cover Image: Optional image URL
   - Excerpt: Brief summary (optional)
   - Content: Your blog content
   - Status: Choose "Publish Now" or "Save as Draft"
4. Click **"Publish Blog"** or **"Save Draft"**

## 🎨 Exploring Features

### For Readers
- Browse blogs at `/blogs`
- Read individual blogs
- Like blogs (requires sign in)
- Comment on blogs (requires sign in)

### For Authors
- Access dashboard at `/dashboard`
- View your blog statistics
- Create, edit, and delete your blogs
- Manage drafts and published posts

### For Admins
- Access admin panel at `/admin`
- View platform statistics
- Manage all content
- Monitor activity

## 🔧 Troubleshooting

### MongoDB Connection Issues

**Error**: "MongooseServerSelectionError"

**Solutions**:
1. Ensure MongoDB is running: `mongod`
2. Check connection string in `.env.local`
3. For Atlas, verify IP whitelist and credentials

### Port Already in Use

**Error**: "Port 3000 is already in use"

**Solution**:
```bash
# Kill process on port 3000
# On Mac/Linux:
lsof -ti:3000 | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Build Errors

**Solution**:
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Rebuild
npm run build
```

## 📱 Testing Responsive Design

1. Open browser DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Test different screen sizes:
   - Mobile: 375px
   - Tablet: 768px
   - Desktop: 1920px

## 🔒 Security Checklist

Before deploying to production:

- [ ] Change `NEXTAUTH_SECRET` to a strong, unique value
- [ ] Update `MONGODB_URI` to production database
- [ ] Set `NODE_ENV=production`
- [ ] Enable MongoDB authentication
- [ ] Use HTTPS for `NEXTAUTH_URL`
- [ ] Review and update CORS settings
- [ ] Set up proper backup strategy

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🆘 Getting Help

If you encounter issues:

1. Check the console for error messages
2. Review the logs in terminal
3. Verify all environment variables
4. Ensure MongoDB is running
5. Check Node.js version compatibility

## 🎉 You're All Set!

Your InkFlow blogging platform is now ready to use. Start creating amazing content!

---

**Happy Blogging!** ✨
