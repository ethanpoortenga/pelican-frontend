# Pelican Frontend

A modern, responsive web application built with Next.js 15, React 19, and shadcn/ui components. Features a beautiful UI with dark mode support, authentication flow, and dashboard analytics.

## Features

- ⚡ **Next.js 15**: Latest App Router with server components
- 🎨 **shadcn/ui**: Beautiful, accessible component library
- 🌙 **Dark Mode**: System-aware theme switching
- 🔐 **Authentication**: Login/signup flow with JWT
- 📊 **Dashboard**: Analytics and data visualization
- 📱 **Responsive**: Mobile-first design approach
- 🎯 **TypeScript**: Full type safety
- 🚀 **Turbo**: Fast development with Turbopack

## Tech Stack

- **Framework**: Next.js 15.5
- **UI Library**: React 19.1
- **Styling**: Tailwind CSS 4 + shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: TanStack Query
- **Package Manager**: pnpm
- **Language**: TypeScript 5

## Getting Started

### Prerequisites

- Node.js 18 or higher
- pnpm package manager

### Installation

1. Install dependencies:
```bash
pnpm install
```

2. Run the development server:
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run linting (if configured)
- `pnpm typecheck` - Run TypeScript type checking

## Project Structure

```
pelican-frontend/
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── layout.tsx      # Root layout
│   │   ├── page.tsx        # Home page
│   │   ├── globals.css     # Global styles
│   │   ├── auth/           # Authentication pages
│   │   │   └── login/      # Login/Signup page
│   │   └── dashboard/      # Dashboard page
│   ├── components/         # React components
│   │   ├── providers.tsx   # Context providers
│   │   ├── navigation.tsx  # Navigation bar
│   │   └── ui/            # shadcn/ui components
│   └── lib/               # Utility functions
│       └── utils.ts       # Helper utilities
├── public/                # Static assets
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind configuration
├── components.json       # shadcn/ui configuration
└── package.json          # Dependencies
```

## Pages & Features

### Home Page (`/`)
- Landing page with hero section
- Feature highlights
- Call-to-action buttons

### Authentication (`/auth/login`)
- Combined login/signup form
- Tab-based interface
- Form validation
- Password visibility toggle
- Mock authentication (ready for backend integration)

### Dashboard (`/dashboard`)
- Metrics cards with trends
- Revenue overview chart placeholder
- Recent activity feed
- Multiple tabs (Overview, Analytics, Reports, Notifications)
- Real-time refresh capability
- Export functionality

## Components

### Navigation
- Responsive header with mobile menu
- Dark mode toggle
- User dropdown menu
- Quick navigation links

### UI Components (shadcn/ui)
- Button, Card, Input, Label
- Dialog, Sheet, Dropdown Menu
- Table, Tabs, Badge
- Avatar, Skeleton, Separator
- Form with react-hook-form
- Toast notifications with Sonner

## Styling

The application uses:
- **Tailwind CSS 4** for utility-first styling
- **CSS Variables** for theming
- **shadcn/ui** default theme (Neutral)
- **Inter** font from Google Fonts

## State Management

- **Zustand** for global state management
- **TanStack Query** for server state and caching
- **next-themes** for theme persistence

## Environment Setup

Create a `.env.local` file for environment variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## Backend Integration

The frontend is designed to work with the Pelican Backend API. Key integration points:

1. **Authentication**: Update auth endpoints in `/auth/login`
2. **Dashboard Data**: Connect to real API endpoints
3. **User Management**: Implement actual CRUD operations
4. **WebSocket**: Add real-time features if needed

## Development Tips

1. **Adding Components**: Use shadcn/ui CLI:
   ```bash
   pnpm dlx shadcn@latest add [component-name]
   ```

2. **Theme Customization**: Edit `src/app/globals.css` for color variables

3. **Type Safety**: Leverage TypeScript for better development experience

4. **Performance**: Use Next.js built-in optimizations (Image, Link, etc.)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Real backend integration
- [ ] Data visualization with charts
- [ ] User profile management
- [ ] File upload capabilities
- [ ] Real-time notifications
- [ ] Internationalization (i18n)
- [ ] PWA support
- [ ] E2E testing with Playwright

## License

MIT