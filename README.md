# Dhitrips Guest Website

A modern, production-ready guest-facing website for Dhitrips built with Nuxt 3, Vue 3, and Tailwind CSS. This application provides a seamless booking experience for guests to discover and reserve properties worldwide.

## Features

- **Server-Side Rendering (SSR)** for optimal SEO and performance
- **Responsive Design** optimized for desktop, tablet, and mobile devices
- **Authentication** via Laravel Sanctum (token-based SPA flow)
- **Property Search & Filters** with advanced filtering options
- **Booking Management** with Stripe payment integration
- **User Account** management with bookings, favorites, and profile
- **Interactive Maps** using Leaflet
- **Internationalization** support (English, Spanish, French)
- **Accessibility** compliant with WCAG standards
- **Type Safety** with TypeScript throughout
- **Comprehensive Testing** with Vitest and Cypress

## Tech Stack

- **Framework**: Nuxt 3 (Vue 3 with Composition API)
- **Styling**: Tailwind CSS
- **State Management**: Pinia
- **HTTP Client**: Axios
- **Payments**: Stripe
- **Maps**: Leaflet
- **Forms**: VeeValidate
- **i18n**: nuxt-i18n
- **Testing**: Vitest (unit) + Cypress (E2E)
- **CI/CD**: GitHub Actions

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Laravel API backend running (see API repository)

## Installation

1. **Clone the repository**

```bash
git clone https://github.com/your-org/dhitrips-website-frontend.git
cd dhitrips-website-frontend
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
NUXT_PUBLIC_API_BASE=http://localhost:8000/api/v1
NUXT_PUBLIC_API_URL=http://localhost:8000
NUXT_PUBLIC_APP_URL=http://localhost:3000
NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key
```

4. **Setup Laravel API for Sanctum**

Ensure your Laravel backend has CORS configured for the frontend URL and Sanctum is properly configured.

In your Laravel `.env`:

```env
SESSION_DOMAIN=localhost
SANCTUM_STATEFUL_DOMAINS=localhost:3000
```

In `config/cors.php`:

```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'supports_credentials' => true,
```

## Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Available Scripts

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run generate         # Generate static site
npm run preview          # Preview production build

# Quality
npm run lint             # Run ESLint
npm run lint:fix         # Fix ESLint issues
npm run format           # Format code with Prettier
npm run typecheck        # Run TypeScript type checking

# Testing
npm run test             # Run unit tests
npm run test:ui          # Run tests with UI
npm run test:coverage    # Generate coverage report
npm run test:e2e         # Run E2E tests (interactive)
npm run test:e2e:headless # Run E2E tests (headless)
```

## Project Structure

```
dhitrips-website-frontend/
├── assets/              # Static assets (CSS, images)
├── components/          # Vue components
│   ├── ui/             # Reusable UI components
│   ├── layout/         # Layout components
│   ├── property/       # Property-specific components
│   └── booking/        # Booking-specific components
├── composables/         # Vue composables
├── layouts/             # Nuxt layouts
├── middleware/          # Route middleware
├── pages/               # Application pages (auto-routed)
├── plugins/             # Nuxt plugins
├── public/              # Public static files
├── stores/              # Pinia stores
├── types/               # TypeScript type definitions
├── utils/               # Utility functions
├── tests/               # Unit tests
├── cypress/             # E2E tests
└── locales/             # i18n translation files
```

## Key Design Decisions

### Authentication Flow

The application uses Laravel Sanctum for authentication:

1. **CSRF Protection**: Before login/register, the app fetches a CSRF cookie from `/sanctum/csrf-cookie`
2. **Token Storage**: Auth tokens are stored in localStorage and attached to requests
3. **Cookie Support**: Sanctum cookies are used for SSR-authenticated requests
4. **Protected Routes**: Middleware guards routes requiring authentication

### State Management

- **Pinia stores** for global state (auth, properties, bookings)
- **Composables** for reusable logic and API calls
- **Persistent state** for auth and favorites using pinia-plugin-persistedstate

### SEO Optimization

- **SSR** for critical pages (home, search, property details)
- **Meta tags** generated dynamically per page
- **JSON-LD** structured data for properties
- **Sitemap** generation
- **Canonical URLs** for all pages

### Performance

- **Image optimization** with @nuxt/image
- **Lazy loading** for images and heavy components
- **Code splitting** for optimal bundle sizes
- **Server-side caching** for property listings
- **Prefetching** for critical routes

## Testing

### Unit Tests

Run unit tests with Vitest:

```bash
npm run test
```

Tests are located in `tests/` directory and cover:
- Utility functions
- Composables
- Store logic
- Component behavior

### E2E Tests

Run E2E tests with Cypress:

```bash
npm run test:e2e         # Interactive mode
npm run test:e2e:headless # Headless mode
```

E2E tests cover:
- Authentication flows
- Property search and filtering
- Booking process
- User account management

## Deployment

### Vercel (Recommended)

1. **Install Vercel CLI**

```bash
npm i -g vercel
```

2. **Deploy**

```bash
vercel
```

3. **Set Environment Variables**

In Vercel dashboard, add all environment variables from `.env.example`.

### Netlify

1. **Install Netlify CLI**

```bash
npm i -g netlify-cli
```

2. **Build and Deploy**

```bash
npm run build
netlify deploy --prod --dir=.output/public
```

### Docker

```bash
# Build image
docker build -t dhitrips-frontend .

# Run container
docker run -p 3000:3000 dhitrips-frontend
```

### Self-Hosted (Node.js)

```bash
# Build for production
npm run build

# Start production server
node .output/server/index.mjs
```

## Environment Variables

See `.env.example` for all available environment variables.

### Required Variables

- `NUXT_PUBLIC_API_BASE`: Backend API base URL
- `NUXT_PUBLIC_API_URL`: Backend API full URL
- `NUXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key

### Optional Variables

- `NUXT_PUBLIC_MAPBOX_TOKEN`: Mapbox access token
- `NUXT_PUBLIC_GOOGLE_MAPS_KEY`: Google Maps API key
- `NUXT_PUBLIC_SENTRY_DSN`: Sentry error tracking DSN
- OAuth credentials (Google, Facebook)

## API Integration

This frontend integrates with the Dhitrips Laravel REST API. Key endpoints:

- **Auth**: `/auth/login`, `/auth/register`, `/auth/logout`
- **Properties**: `/properties`, `/properties/{slug}`, `/search`
- **Bookings**: `/bookings`, `/bookings/{id}`
- **User**: `/user/profile`, `/user/bookings`, `/user/favorites`
- **Payments**: `/payments/create-intent`, `/payments/{id}/confirm`

See API documentation for complete endpoint reference.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility

The application follows WCAG 2.1 Level AA guidelines:

- Semantic HTML structure
- ARIA attributes where needed
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly
- Focus management

## Internationalization

Supported languages:

- English (default)
- Spanish
- French

Add new languages by:

1. Creating locale file in `locales/`
2. Adding locale config in `nuxt.config.ts`
3. Translating all keys from `en.json`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Run linting and tests
6. Submit a pull request

## License

Proprietary - Dhitrips © 2024

## Support

For issues and questions:
- Email: support@dhitrips.com
- Documentation: https://docs.dhitrips.com
- Issue Tracker: https://github.com/your-org/dhitrips-website-frontend/issues
