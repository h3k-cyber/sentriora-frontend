# Sentriora Web

Frontend application for Sentriora — AI-assisted cybersecurity workspace (METIS) and enterprise security services.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Authentication**: Supabase Auth
- **Hosting**: Netlify

## Project Structure

```
sentriora-web/
├── src/
│   ├── components/       # Shared UI components (Header, Footer, Layout)
│   ├── pages/            # Public pages (Home, METIS, Enterprise, etc.)
│   ├── dashboard/        # Customer dashboard pages
│   ├── context/          # React context providers (Auth)
│   ├── lib/              # Utilities (Supabase client)
│   ├── App.tsx           # Main app with routing
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles + Tailwind
├── public/               # Static assets
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── netlify.toml
├── .env.example
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm
- Supabase project (credentials in `.env`)

### Installation

```bash
cd sentriora-web
npm install
cp .env.example .env
# Edit .env with your Supabase credentials
npm run dev
```

### Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `VITE_API_URL` | Backend API URL (Cloudflare Worker) |

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Pages

### Public Pages
- `/` — Homepage
- `/metis` — METIS product overview
- `/enterprise` — Enterprise services
- `/pricing` — Pricing for both divisions
- `/request-access` — METIS private beta request
- `/contact` — Contact form
- `/about` — Company information
- `/resources` — Research, tools, webinars
- `/methodology` — Assessment methodology
- `/privacy` — Privacy policy
- `/terms` — Terms of service
- `/login` — User login
- `/register` — User registration
- `/forgot-password` — Password reset request
- `/reset-password` — Password reset
- `*` — Custom 404 page

### Dashboard Pages (Protected)
- `/dashboard/overview` — Dashboard home
- `/dashboard/profile` — User profile
- `/dashboard/settings` — Account settings
- `/dashboard/subscription` — Subscription management
- `/dashboard/notifications` — Notifications center
- `/dashboard/enquiries` — Support enquiries
- `/dashboard/metis` — METIS demo workspace

## Design System

### Colors
- **Background**: `#080C14`
- **Surface**: `#111827`
- **Primary**: `#00D9A5`
- **Secondary**: `#22B8E6`
- **Text**: `#F8FAFC`
- **Muted**: `#94A3B8`
- **Border**: `#1E293B`

### Typography
- **Sans**: Inter
- **Mono**: JetBrains Mono

## Deployment

### Netlify

1. Connect repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables in Netlify dashboard
5. Deploy

The `netlify.toml` handles SPA redirects automatically.

## Authentication

Uses Supabase Auth with:
- Email/password registration
- Email verification
- Password recovery
- Session management
- Protected routes via `ProtectedRoute` component

## API Integration

Frontend communicates with Cloudflare Worker backend at `VITE_API_URL`. API client in `src/lib/api.ts`.

## License

Private — Sentriora Ltd