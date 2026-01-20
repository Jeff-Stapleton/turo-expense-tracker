# Turo Expense Tracker

A modern web application for tracking and managing expenses related to Turo vehicle rentals.

## Tech Stack

- **Framework**: [Remix](https://remix.run/) - Full-stack React framework
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Database**: [Prisma ORM](https://www.prisma.io/) - Type-safe database ORM
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/react)
- **Runtime**: Node.js 20+

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd turo-expense-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Initialize the database:
```bash
npx prisma migrate dev --name init
```

5. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run typecheck` - Run TypeScript type checking
- `npm run lint` - Run ESLint
- `npm test` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report

## Project Structure

```
turo-expense-tracker/
├── app/
│   ├── components/       # Reusable React components
│   ├── routes/          # Remix file-based routes
│   ├── lib/             # Utility functions
│   ├── styles/          # Global styles
│   ├── types/           # TypeScript type definitions
│   └── hooks/           # Custom React hooks
├── prisma/
│   └── schema.prisma    # Database schema
├── public/              # Static assets
├── tests/               # Test files
└── SPEC.md             # Technical specification and coding standards
```

## Development Guidelines

**IMPORTANT**: All code must follow the standards defined in [SPEC.md](./SPEC.md).

Key principles:
- Type safety: No `any` types, use strict TypeScript
- Component structure: Small, focused, single-responsibility components
- Styling: Tailwind CSS utility classes, mobile-first responsive design
- Testing: Write tests for all new features
- Accessibility: Follow WCAG AA standards
- Code quality: DRY, KISS, YAGNI principles

## Database

This project uses Prisma ORM with SQLite (for development). To work with the database:

```bash
# Create a migration
npx prisma migrate dev --name <migration-name>

# Open Prisma Studio (database GUI)
npx prisma studio

# Generate Prisma Client
npx prisma generate

# Reset database (careful!)
npx prisma migrate reset
```

## Testing

Tests are written using Vitest and React Testing Library:

```bash
# Run tests in watch mode
npm test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

## Deployment

Build the production bundle:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## Environment Variables

Required environment variables:

- `DATABASE_URL` - Database connection string

See `.env.example` for all available environment variables.

## Contributing

1. Read [SPEC.md](./SPEC.md) for coding standards
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Run `npm run typecheck` and `npm run lint`
6. Commit with clear message following conventional commits
7. Submit a pull request

## License

[Add your license here]
