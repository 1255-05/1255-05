# InkFlow - Deployment Guide

## 🚀 Deployment Options

InkFlow can be deployed to various platforms. Here are the most popular options:

## 1. Vercel (Recommended)

Vercel is the easiest option as it's built by the creators of Next.js.

### Steps:

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**
   Add these in Vercel dashboard:
   ```
   MONGODB_URI=<your-mongodb-atlas-uri>
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=<generate-secure-secret>
   NODE_ENV=production
   ```

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy automatically

### Generate NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

## 2. MongoDB Atlas Setup

For production, use MongoDB Atlas (cloud database):

1. **Create Account**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Sign up for free tier

2. **Create Cluster**
   - Click "Build a Database"
   - Choose "Free" tier
   - Select region closest to your users

3. **Create Database User**
   - Go to "Database Access"
   - Add new user with password
   - Save credentials securely

4. **Configure Network Access**
   - Go to "Network Access"
   - Add IP: `0.0.0.0/0` (allow from anywhere)
   - Or add specific IPs for better security

5. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your user password
   - Replace `<dbname>` with `inkflow`

   Example:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/inkflow?retryWrites=true&w=majority
   ```

## 3. Netlify

### Steps:

1. **Build Command**: `npm run build`
2. **Publish Directory**: `.next`
3. **Environment Variables**: Same as Vercel

Note: Netlify requires additional configuration for Next.js API routes.

## 4. Railway

Railway provides easy deployment with database included:

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login and Initialize**
   ```bash
   railway login
   railway init
   ```

3. **Add MongoDB**
   ```bash
   railway add mongodb
   ```

4. **Deploy**
   ```bash
   railway up
   ```

## 5. DigitalOcean App Platform

1. **Connect Repository**
   - Go to DigitalOcean App Platform
   - Connect your GitHub repo

2. **Configure Build**
   - Build Command: `npm run build`
   - Run Command: `npm start`

3. **Add Environment Variables**
   - Same as Vercel configuration

## 6. Self-Hosted (VPS)

For complete control, deploy to your own server:

### Prerequisites:
- Ubuntu 20.04+ server
- Node.js 18+
- MongoDB installed
- Nginx (reverse proxy)
- PM2 (process manager)

### Steps:

1. **Install Dependencies**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install MongoDB
   wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
   sudo apt update
   sudo apt install -y mongodb-org
   sudo systemctl start mongod
   sudo systemctl enable mongod
   
   # Install PM2
   sudo npm install -g pm2
   
   # Install Nginx
   sudo apt install -y nginx
   ```

2. **Clone and Setup Project**
   ```bash
   cd /var/www
   git clone <your-repo-url> inkflow
   cd inkflow
   npm install
   ```

3. **Configure Environment**
   ```bash
   nano .env.local
   ```
   Add your production variables

4. **Build Application**
   ```bash
   npm run build
   ```

5. **Start with PM2**
   ```bash
   pm2 start npm --name "inkflow" -- start
   pm2 save
   pm2 startup
   ```

6. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/inkflow
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   
   Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/inkflow /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

7. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

## 🔒 Production Checklist

Before deploying to production:

### Security
- [ ] Change `NEXTAUTH_SECRET` to strong random value
- [ ] Use production MongoDB with authentication
- [ ] Enable HTTPS/SSL
- [ ] Set secure CORS policies
- [ ] Enable rate limiting
- [ ] Review and update security headers

### Environment Variables
- [ ] `MONGODB_URI` - Production database
- [ ] `NEXTAUTH_URL` - Production domain
- [ ] `NEXTAUTH_SECRET` - Secure random string
- [ ] `NODE_ENV=production`

### Database
- [ ] Enable MongoDB authentication
- [ ] Set up database backups
- [ ] Configure connection pooling
- [ ] Add database indexes
- [ ] Set up monitoring

### Performance
- [ ] Enable caching
- [ ] Configure CDN for static assets
- [ ] Optimize images
- [ ] Enable compression
- [ ] Set up monitoring (e.g., Vercel Analytics)

### Monitoring
- [ ] Set up error tracking (e.g., Sentry)
- [ ] Configure logging
- [ ] Set up uptime monitoring
- [ ] Enable performance monitoring

### Backup
- [ ] Database backup strategy
- [ ] Code repository backup
- [ ] Environment variables backup
- [ ] Regular backup testing

## 📊 Post-Deployment

### Testing
1. Test all authentication flows
2. Create, edit, delete blogs
3. Test comments and likes
4. Verify role-based access
5. Test on multiple devices
6. Check performance metrics

### Monitoring
- Set up alerts for downtime
- Monitor database performance
- Track error rates
- Monitor user activity

### Maintenance
- Regular security updates
- Database optimization
- Performance monitoring
- User feedback collection

## 🆘 Troubleshooting

### Build Fails
- Check Node.js version (18+)
- Verify all dependencies installed
- Check environment variables
- Review build logs

### Database Connection Issues
- Verify MongoDB URI
- Check network access rules
- Verify database user credentials
- Test connection string locally

### Authentication Issues
- Verify NEXTAUTH_URL matches domain
- Check NEXTAUTH_SECRET is set
- Verify callback URLs
- Check cookie settings

### Performance Issues
- Enable caching
- Optimize database queries
- Use CDN for static assets
- Monitor server resources

## 📚 Additional Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [NextAuth.js Deployment](https://next-auth.js.org/deployment)

---

**Good luck with your deployment!** 🚀

If you encounter issues, check the logs and refer to the platform-specific documentation.
