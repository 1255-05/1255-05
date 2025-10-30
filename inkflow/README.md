# InkFlow - Modern Blogging Platform

![InkFlow Logo](https://img.shields.io/badge/InkFlow-Where%20Ideas%20Flow%20Freely-blueviolet?style=for-the-badge)

## 🌟 Overview

**InkFlow** is a modern, full-featured blogging platform built with Next.js 14, TypeScript, and Tailwind CSS. It provides an intuitive interface for writers to create, publish, and manage their blogs while offering readers an engaging experience to discover and interact with content.

### ✨ Key Features

- 🎨 **Eye-Catching Design**: Modern, responsive UI with gradient effects and smooth animations
- 🔐 **Secure Authentication**: JWT-based authentication with NextAuth.js
- 👥 **Role-Based Access Control**: Three user roles (Admin, Author, Reader)
- ✍️ **Rich Blog Editor**: Create and edit blogs with formatting options
- 💬 **Comment System**: Engage with readers through comments
- ❤️ **Like Functionality**: Show appreciation for content
- 📊 **Dashboard**: Manage your blogs and view statistics
- 🛡️ **Admin Panel**: Platform management for administrators
- 📱 **Fully Responsive**: Works seamlessly on all devices

## 🚀 Technology Stack

- **Frontend**: Next.js 14 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS with custom gradients and animations
- **Authentication**: NextAuth.js with JWT
- **Database**: MongoDB with Mongoose ODM
- **Fonts**: Inter & Playfair Display (Google Fonts)

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js 18+ installed
- MongoDB instance (local or cloud)
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd inkflow
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Update the `.env.local` file with your configuration:
   ```env
   # MongoDB Connection
   MONGODB_URI=mongodb://localhost:27017/inkflow
   
   # NextAuth Configuration
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key-change-this-in-production
   
   # Application
   NODE_ENV=development
   ```

4. **Start MongoDB**
   
   Make sure your MongoDB instance is running:
   ```bash
   # For local MongoDB
   mongod
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
inkflow/
├── app/                      # Next.js App Router
│   ├── api/                  # API routes
│   │   ├── auth/            # Authentication endpoints
│   │   ├── blogs/           # Blog CRUD operations
│   │   └── comments/        # Comment operations
│   ├── auth/                # Authentication pages
│   ├── blogs/               # Blog listing and detail pages
│   ├── dashboard/           # User dashboard
│   ├── admin/               # Admin panel
│   └── about/               # About page
├── components/              # Reusable React components
│   ├── Logo.tsx            # InkFlow logo component
│   ├── Navbar.tsx          # Navigation bar
│   ├── Footer.tsx          # Footer component
│   └── Providers.tsx       # Session provider wrapper
├── lib/                     # Utility functions
│   ├── auth.ts             # NextAuth configuration
│   └── mongodb.ts          # MongoDB connection
├── models/                  # Mongoose models
│   ├── User.ts             # User model
│   ├── Blog.ts             # Blog model
│   └── Comment.ts          # Comment model
├── types/                   # TypeScript type definitions
└── middleware.ts           # Route protection middleware
```

## 👤 User Roles

### Reader
- Browse and read published blogs
- Comment on blogs
- Like/unlike blogs
- Manage profile

### Author
- All Reader permissions
- Create, edit, and delete own blogs
- Publish or save as draft
- View blog statistics

### Admin
- All Author permissions
- Access admin panel
- View platform statistics
- Manage all users and content

## 🎯 Core Features

### Authentication
- User registration with role selection
- Secure login with JWT tokens
- Protected routes with middleware
- Session management

### Blog Management
- Create blogs with rich text content
- Add categories and tags
- Upload cover images (URL-based)
- Draft and publish functionality
- Edit and delete blogs
- View count tracking
- Reading time estimation

### Engagement
- Comment on blogs
- Like/unlike functionality
- Author profiles
- Blog statistics

### Dashboard
- Personal blog management
- Statistics overview
- Quick actions
- Draft management

### Admin Panel
- Platform statistics
- User management
- Content moderation
- Activity monitoring

## 🎨 Design Features

- **Gradient Backgrounds**: Beautiful color transitions
- **Smooth Animations**: Hover effects and transitions
- **Custom Logo**: Animated SVG logo with gradient
- **Responsive Design**: Mobile-first approach
- **Modern Typography**: Google Fonts integration
- **Card-Based Layouts**: Clean, organized content display

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- HTTP-only cookies
- Role-based access control
- Protected API routes
- Input validation

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/[...nextauth]` - NextAuth endpoints

### Blogs
- `GET /api/blogs` - Get all blogs
- `POST /api/blogs` - Create new blog
- `GET /api/blogs/[id]` - Get single blog
- `PUT /api/blogs/[id]` - Update blog
- `DELETE /api/blogs/[id]` - Delete blog
- `POST /api/blogs/[id]/like` - Toggle like

### Comments
- `GET /api/comments?blog=[id]` - Get blog comments
- `POST /api/comments` - Create comment

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

### Environment Variables for Production

Make sure to update these for production:
- `MONGODB_URI`: Your production MongoDB connection string
- `NEXTAUTH_URL`: Your production domain
- `NEXTAUTH_SECRET`: A strong, unique secret key
- `NODE_ENV`: Set to "production"

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- MongoDB for the database solution
- NextAuth.js for authentication

## 📧 Contact

For questions or support, please open an issue in the repository.

---

**InkFlow** - Where Ideas Flow Freely 🌊✨
