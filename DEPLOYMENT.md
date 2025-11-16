# Deployment Guide

This guide covers deploying the Dhitrips Guest Website to various platforms.

## Table of Contents

1. [Vercel Deployment](#vercel-deployment)
2. [Netlify Deployment](#netlify-deployment)
3. [Docker Deployment](#docker-deployment)
4. [Self-Hosted (Node.js)](#self-hosted-nodejs)
5. [Environment Configuration](#environment-configuration)
6. [Post-Deployment Checklist](#post-deployment-checklist)

## Vercel Deployment

Vercel provides the easiest deployment experience for Nuxt 3 applications with automatic SSR support.

### Prerequisites

- Vercel account
- GitHub/GitLab/Bitbucket repository

### Steps

1. **Install Vercel CLI** (optional)

```bash
npm i -g vercel
```

2. **Deploy via CLI**

```bash
vercel
```

Or **Deploy via GitHub Integration**:

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Vercel will auto-detect Nuxt 3
5. Configure environment variables
6. Deploy

### Environment Variables

Add these in Vercel dashboard → Project Settings → Environment Variables:

```
NUXT_PUBLIC_API_BASE=https://api.dhitrips.com/api/v1
NUXT_PUBLIC_API_URL=https://api.dhitrips.com
NUXT_PUBLIC_APP_URL=https://dhitrips.com
NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
NUXT_PUBLIC_MAPBOX_TOKEN=pk.xxxxx
```

### Custom Domain

1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Wait for SSL certificate provisioning

### Build Configuration

Vercel automatically uses:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".output",
  "installCommand": "npm install"
}
```

## Netlify Deployment

### Prerequisites

- Netlify account
- Git repository

### Steps

1. **Install Netlify CLI**

```bash
npm i -g netlify-cli
```

2. **Build**

```bash
npm run build
```

3. **Deploy**

```bash
netlify deploy --prod --dir=.output/public
```

Or **Deploy via Git Integration**:

1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Select your repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.output/public`
5. Add environment variables
6. Deploy

### Netlify Configuration

Create `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = ".output/public"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Docker Deployment

### Dockerfile

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:18-alpine

WORKDIR /app

COPY --from=builder /app/.output ./.output
COPY --from=builder /app/package*.json ./

ENV NUXT_HOST=0.0.0.0
ENV NUXT_PORT=3000

EXPOSE 3000

CMD ["node", ".output/server/index.mjs"]
```

### Build and Run

```bash
# Build image
docker build -t dhitrips-frontend:latest .

# Run container
docker run -d \
  -p 3000:3000 \
  -e NUXT_PUBLIC_API_BASE=https://api.dhitrips.com/api/v1 \
  -e NUXT_PUBLIC_API_URL=https://api.dhitrips.com \
  -e NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx \
  --name dhitrips-frontend \
  dhitrips-frontend:latest
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NUXT_PUBLIC_API_BASE=https://api.dhitrips.com/api/v1
      - NUXT_PUBLIC_API_URL=https://api.dhitrips.com
      - NUXT_PUBLIC_APP_URL=https://dhitrips.com
      - NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
    restart: unless-stopped
```

Run:

```bash
docker-compose up -d
```

## Self-Hosted (Node.js)

### Prerequisites

- Node.js 18+ installed on server
- PM2 or similar process manager
- Nginx or Apache for reverse proxy

### Steps

1. **Build on server**

```bash
cd /var/www/dhitrips-frontend
npm ci --production
npm run build
```

2. **Install PM2**

```bash
npm install -g pm2
```

3. **Create PM2 ecosystem file**

Create `ecosystem.config.js`:

```javascript
module.exports = {
  apps: [{
    name: 'dhitrips-frontend',
    script: './.output/server/index.mjs',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NUXT_HOST: '0.0.0.0',
      NUXT_PORT: 3000,
      NODE_ENV: 'production',
      NUXT_PUBLIC_API_BASE: 'https://api.dhitrips.com/api/v1',
      NUXT_PUBLIC_API_URL: 'https://api.dhitrips.com',
      NUXT_PUBLIC_APP_URL: 'https://dhitrips.com',
      NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: 'pk_live_xxxxx',
    }
  }]
}
```

4. **Start with PM2**

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Nginx Configuration

Create `/etc/nginx/sites-available/dhitrips`:

```nginx
server {
    listen 80;
    server_name dhitrips.com www.dhitrips.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site:

```bash
sudo ln -s /etc/nginx/sites-available/dhitrips /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d dhitrips.com -d www.dhitrips.com
```

## Environment Configuration

### Production Environment Variables

```env
# API
NUXT_PUBLIC_API_BASE=https://api.dhitrips.com/api/v1
NUXT_PUBLIC_API_URL=https://api.dhitrips.com
NUXT_PUBLIC_APP_URL=https://dhitrips.com

# Stripe (Production Keys)
NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx

# Maps
NUXT_PUBLIC_MAPBOX_TOKEN=pk.xxxxx
NUXT_PUBLIC_GOOGLE_MAPS_KEY=AIzaxxxxx

# Error Tracking
NUXT_PUBLIC_SENTRY_DSN=https://xxxxx@sentry.io/xxxxx

# OAuth
NUXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID=xxxxx.apps.googleusercontent.com
NUXT_PUBLIC_FACEBOOK_APP_ID=xxxxx
```

### Security Considerations

1. **Never commit** `.env` files
2. **Use secrets management** (Vercel Secrets, AWS Secrets Manager, etc.)
3. **Rotate keys** regularly
4. **Separate** development and production keys
5. **Enable HTTPS** in production

## Post-Deployment Checklist

### Functionality

- [ ] Home page loads correctly
- [ ] Property search works
- [ ] Property detail pages render
- [ ] Authentication flow works
- [ ] Booking process completes
- [ ] Payment integration works (test mode first)
- [ ] Account pages accessible
- [ ] Favorites system works
- [ ] Mobile responsiveness verified

### Performance

- [ ] Lighthouse score > 90
- [ ] Page load time < 3s
- [ ] Images optimized and lazy-loaded
- [ ] API responses cached appropriately
- [ ] CDN configured (if applicable)

### SEO

- [ ] Meta tags present on all pages
- [ ] OpenGraph tags working
- [ ] Structured data (JSON-LD) valid
- [ ] Sitemap accessible
- [ ] Robots.txt configured
- [ ] Canonical URLs set
- [ ] 404 pages customized

### Security

- [ ] HTTPS enabled
- [ ] CORS configured correctly
- [ ] CSP headers set
- [ ] XSS protection enabled
- [ ] Sanctum cookies working
- [ ] Rate limiting configured (backend)
- [ ] Input validation working

### Monitoring

- [ ] Error tracking configured (Sentry)
- [ ] Analytics configured (GA, etc.)
- [ ] Uptime monitoring set up
- [ ] Performance monitoring active
- [ ] Log aggregation configured

### Backup & Recovery

- [ ] Database backups automated (backend)
- [ ] Disaster recovery plan documented
- [ ] Rollback procedure tested
- [ ] Environment variables backed up securely

## Troubleshooting

### Build Failures

**Issue**: Build fails with module errors

```bash
# Clear cache and rebuild
rm -rf node_modules .nuxt .output
npm install
npm run build
```

### API Connection Issues

**Issue**: Frontend can't connect to API

1. Check CORS configuration on backend
2. Verify API URL in environment variables
3. Check network/firewall rules
4. Test API endpoint directly

### SSR Hydration Mismatches

**Issue**: Hydration errors in browser console

1. Ensure data fetching is consistent between server/client
2. Check for browser-only code running on server
3. Verify environment variables are accessible

### Performance Issues

1. Enable server-side caching
2. Optimize images
3. Review bundle size
4. Use CDN for static assets
5. Enable gzip compression

## Rollback Procedure

### Vercel

```bash
# List deployments
vercel ls

# Promote previous deployment
vercel promote [deployment-url]
```

### Docker

```bash
# Tag current version
docker tag dhitrips-frontend:latest dhitrips-frontend:backup

# Pull previous version
docker pull dhitrips-frontend:previous-tag

# Restart with previous version
docker-compose down
docker-compose up -d
```

### PM2

```bash
# If using git tags
git checkout v1.0.0
npm ci --production
npm run build
pm2 restart dhitrips-frontend
```

## Support

For deployment issues:
- Check logs: `pm2 logs` (PM2) or platform dashboard
- Review build output
- Contact support@dhitrips.com
