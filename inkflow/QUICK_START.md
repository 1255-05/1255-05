# InkFlow - Quick Start Guide

## ⚡ 5-Minute Setup

### 1. Install Dependencies
```bash
cd inkflow
npm install
```

### 2. Configure Environment
The `.env.local` file is already created. Update if needed:
```env
MONGODB_URI=mongodb://localhost:27017/inkflow
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key
```

### 3. Start MongoDB
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas (cloud) - no action needed
```

### 4. Run the Application
```bash
npm run dev
```

### 5. Open Browser
Visit: **http://localhost:3000**

## 🎯 First Steps

### Create Your First Account
1. Click **"Get Started"** on homepage
2. Fill in registration form
3. Choose role: **"Write and publish blogs"** (for Author)
4. Click **"Create Account"**

### Create Your First Blog
1. Sign in with your credentials
2. Click **"Write"** in navigation
3. Fill in blog details:
   - Title: "My First Blog"
   - Category: Choose any
   - Content: Write your content
   - Status: "Publish Now"
4. Click **"Publish Blog"**

### View Your Blog
1. Go to **"Explore"** or visit `/blogs`
2. Find your blog in the list
3. Click to read full content

## 📋 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🔑 Default Roles

- **Reader**: Browse and read blogs, comment, like
- **Author**: Create, edit, publish blogs + Reader permissions
- **Admin**: Full platform access + Author permissions

## 📍 Important URLs

- Homepage: `/`
- Sign Up: `/auth/signup`
- Sign In: `/auth/signin`
- Blogs: `/blogs`
- Dashboard: `/dashboard`
- Create Blog: `/dashboard/create`
- Admin Panel: `/admin` (admin only)
- About: `/about`

## 🆘 Common Issues

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod
```

### Port 3000 Already in Use
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9
```

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

## 📚 Need More Help?

- **Full Setup**: See `SETUP_GUIDE.md`
- **Features**: See `FEATURES.md`
- **Project Info**: See `README.md`

## 🎉 You're Ready!

Start creating amazing content with **InkFlow**! 🚀

---

**InkFlow** - Where Ideas Flow Freely ✨
