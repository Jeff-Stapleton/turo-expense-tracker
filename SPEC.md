# Turo Expense Tracker - Technical Specification & Coding Standards

## Project Overview

A web application for tracking and managing expenses related to Turo vehicle rentals. Built with modern web technologies focusing on type safety, developer experience, and maintainability.

## Tech Stack

- **Framework**: Remix (React-based full-stack framework)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Database**: Prisma ORM
- **Testing**: Vitest + React Testing Library
- **Runtime**: Node.js 20+
- **Build Tool**: Vite

## File Structure

```
turo-expense-tracker/
├── app/
│   ├── components/          # Reusable React components
│   │   ├── ui/             # Base UI components (buttons, inputs, etc.)
│   │   └── features/       # Feature-specific components
│   ├── routes/             # Remix file-based routing
│   ├── lib/                # Utility functions and shared logic
│   ├── styles/             # Global styles and Tailwind config
│   ├── types/              # Shared TypeScript types
│   ├── hooks/              # Custom React hooks
│   ├── models/             # Data models and business logic
│   ├── services/           # External service integrations
│   ├── root.tsx            # Root component
│   ├── entry.client.tsx    # Client entry point
│   └── entry.server.tsx    # Server entry point
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── migrations/         # Database migrations
├── public/                 # Static assets
├── tests/                  # Test files (mirrors app structure)
└── SPEC.md                 # This file
```

## TypeScript Standards

### Strict Mode
- Always use TypeScript in strict mode (already configured)
- No implicit `any` types
- Enable all strict type checking options

### Type Definitions
```typescript
// ✅ DO: Use interfaces for objects that may be extended
interface User {
  id: string;
  name: string;
  email: string;
}

// ✅ DO: Use types for unions, intersections, and primitives
type Status = 'pending' | 'completed' | 'cancelled';
type UserWithRole = User & { role: string };

// ❌ DON'T: Use `any` - use `unknown` if type is truly unknown
const data: unknown = await fetchData();

// ✅ DO: Explicit return types for functions
function calculateTotal(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// ✅ DO: Use const assertions for literal types
const EXPENSE_CATEGORIES = ['fuel', 'maintenance', 'cleaning'] as const;
type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
```

### Naming Conventions
- **Files**: `kebab-case.tsx` or `kebab-case.ts`
- **Components**: `PascalCase`
- **Functions/Variables**: `camelCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Types/Interfaces**: `PascalCase`
- **Enums**: `PascalCase` (avoid enums, prefer const objects or unions)

```typescript
// ✅ DO
const MAX_UPLOAD_SIZE = 5 * 1024 * 1024;
const formatCurrency = (amount: number) => { /* ... */ };
interface ExpenseFormData { /* ... */ }
type PaymentMethod = 'card' | 'cash';

// ❌ DON'T
const max_upload_size = 5 * 1024 * 1024;
const FormatCurrency = (amount: number) => { /* ... */ };
enum PaymentMethod { Card, Cash }
```

## React/Remix Standards

### Component Structure
```typescript
// ✅ DO: Follow this order
import type { ComponentProps } from 'react';
import { useState } from 'react';
import { useLoaderData } from '@remix-run/react';

// Types first
interface ExpenseCardProps {
  expense: Expense;
  onDelete?: (id: string) => void;
}

// Component definition
export function ExpenseCard({ expense, onDelete }: ExpenseCardProps) {
  // Hooks at the top
  const [isDeleting, setIsDeleting] = useState(false);

  // Event handlers
  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete?.(expense.id);
  };

  // Render
  return (
    <div className="rounded-lg border p-4">
      {/* JSX */}
    </div>
  );
}
```

### Remix Route Patterns
```typescript
// ✅ DO: Type loaders and actions
import type { LoaderFunctionArgs, ActionFunctionArgs } from '@remix-run/node';
import { json } from '@remix-run/node';

export async function loader({ request, params }: LoaderFunctionArgs) {
  const expenses = await db.expense.findMany();
  return json({ expenses });
}

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  // Process form data
  return json({ success: true });
}

// ✅ DO: Use Remix's useLoaderData with type inference
export default function ExpensesRoute() {
  const { expenses } = useLoaderData<typeof loader>();
  // expenses is properly typed
}
```

### Component Best Practices
```typescript
// ✅ DO: Small, focused components
// ✅ DO: Extract reusable logic to hooks
// ✅ DO: Use composition over prop drilling
// ✅ DO: Prefer function components over class components
// ✅ DO: Use React.FC sparingly (only when children typing is needed)

// ❌ DON'T: Giant components with multiple responsibilities
// ❌ DON'T: Inline complex logic in JSX
// ❌ DON'T: Use index as key in lists
// ❌ DON'T: Mutate props or state directly
```

### Hooks Guidelines
```typescript
// ✅ DO: Custom hooks start with 'use'
function useExpenseForm(initialData?: Expense) {
  const [formData, setFormData] = useState(initialData);
  // Hook logic
  return { formData, updateField, submit };
}

// ✅ DO: Extract complex logic to custom hooks
// ✅ DO: Keep hooks focused and single-purpose
// ❌ DON'T: Call hooks conditionally
// ❌ DON'T: Call hooks inside loops or callbacks
```

## Tailwind CSS Standards

### Class Organization
```typescript
// ✅ DO: Order classes logically (layout → spacing → colors → typography → effects)
<div className="flex items-center gap-4 rounded-lg bg-white p-6 text-lg font-semibold shadow-md">

// ✅ DO: Use clsx or cn utility for conditional classes
import { clsx } from 'clsx';

<button className={clsx(
  'rounded px-4 py-2',
  isPrimary ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800',
  isDisabled && 'opacity-50 cursor-not-allowed'
)}>

// ✅ DO: Extract repeated patterns to components
// ❌ DON'T: Use arbitrary values unless absolutely necessary
// ❌ DON'T: Mix Tailwind with inline styles
```

### Responsive Design
```typescript
// ✅ DO: Mobile-first approach
<div className="w-full md:w-1/2 lg:w-1/3">

// ✅ DO: Use Tailwind breakpoints (sm, md, lg, xl, 2xl)
// ✅ DO: Test on multiple screen sizes
```

### Theme Consistency
```typescript
// ✅ DO: Use Tailwind's color palette consistently
// ✅ DO: Define custom colors in tailwind.config.ts
// ✅ DO: Use semantic color names (primary, secondary, danger, etc.)
```

## Prisma/Database Standards

### Schema Conventions
```prisma
// ✅ DO: Use clear, descriptive model names (PascalCase)
model Expense {
  id          String   @id @default(cuid())
  amount      Decimal  @db.Decimal(10, 2)
  description String
  category    String
  date        DateTime
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  // Relations
  userId      String
  user        User     @relation(fields: [userId], references: [id])

  @@index([userId, date])
  @@map("expenses")
}

// ✅ DO: Use appropriate field types (Decimal for money)
// ✅ DO: Add indexes for frequently queried fields
// ✅ DO: Use @map for table names (plural snake_case)
// ✅ DO: Use descriptive relation names
```

### Query Patterns
```typescript
// ✅ DO: Use Prisma Client with type safety
import { prisma } from '~/lib/db.server';

const expenses = await prisma.expense.findMany({
  where: { userId },
  include: { user: true },
  orderBy: { date: 'desc' },
});

// ✅ DO: Handle errors gracefully
try {
  await prisma.expense.create({ data: expenseData });
} catch (error) {
  // Specific error handling
}

// ✅ DO: Use transactions for related operations
await prisma.$transaction([
  prisma.expense.create({ data: expense1 }),
  prisma.expense.create({ data: expense2 }),
]);

// ❌ DON'T: Import Prisma Client in client-side code
// ❌ DON'T: Expose raw database queries to the client
```

## Testing Standards

### Test Structure
```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ExpenseCard } from './expense-card';

describe('ExpenseCard', () => {
  const mockExpense = {
    id: '1',
    amount: 50.00,
    description: 'Gas',
    category: 'fuel',
    date: new Date('2024-01-15'),
  };

  it('renders expense details', () => {
    render(<ExpenseCard expense={mockExpense} />);
    expect(screen.getByText('Gas')).toBeInTheDocument();
    expect(screen.getByText('$50.00')).toBeInTheDocument();
  });

  it('calls onDelete when delete button is clicked', async () => {
    const onDelete = vi.fn();
    render(<ExpenseCard expense={mockExpense} onDelete={onDelete} />);
    await userEvent.click(screen.getByRole('button', { name: /delete/i }));
    expect(onDelete).toHaveBeenCalledWith('1');
  });
});
```

### Testing Best Practices
```typescript
// ✅ DO: Test user behavior, not implementation
// ✅ DO: Use accessible queries (getByRole, getByLabelText)
// ✅ DO: Test edge cases and error states
// ✅ DO: Mock external dependencies
// ✅ DO: Keep tests focused and isolated

// ❌ DON'T: Test internal state or implementation details
// ❌ DON'T: Use snapshots for everything
// ❌ DON'T: Write tests that depend on other tests
```

## Code Quality Standards

### General Principles
- **DRY**: Don't Repeat Yourself - extract reusable logic
- **KISS**: Keep It Simple, Stupid - avoid over-engineering
- **YAGNI**: You Aren't Gonna Need It - don't add features prematurely
- **Single Responsibility**: Each function/component does one thing well

### Code Review Checklist
- [ ] TypeScript types are properly defined (no `any`)
- [ ] Components are small and focused
- [ ] Functions have clear, single purposes
- [ ] Proper error handling is implemented
- [ ] Code is accessible (ARIA labels, keyboard navigation)
- [ ] Responsive design works on mobile/tablet/desktop
- [ ] No console.logs in production code
- [ ] Tests are written for new features
- [ ] No hardcoded values (use constants/env vars)

### Performance Considerations
```typescript
// ✅ DO: Memoize expensive calculations
import { useMemo } from 'react';

const total = useMemo(
  () => expenses.reduce((sum, e) => sum + e.amount, 0),
  [expenses]
);

// ✅ DO: Use lazy loading for routes
const ExpenseDetails = lazy(() => import('./expense-details'));

// ✅ DO: Optimize database queries (select only needed fields)
const expenses = await prisma.expense.findMany({
  select: { id: true, amount: true, description: true },
});

// ❌ DON'T: Premature optimization
```

## Error Handling

### Client-Side
```typescript
// ✅ DO: Use Error Boundaries for React errors
import { useRouteError, isRouteErrorResponse } from '@remix-run/react';

export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return <div>Error: {error.status} {error.statusText}</div>;
  }

  return <div>An unexpected error occurred</div>;
}
```

### Server-Side
```typescript
// ✅ DO: Return appropriate HTTP status codes
if (!expense) {
  throw new Response('Not Found', { status: 404 });
}

// ✅ DO: Log errors for debugging
console.error('Failed to create expense:', error);

// ✅ DO: Return user-friendly error messages
return json(
  { error: 'Unable to save expense. Please try again.' },
  { status: 500 }
);
```

## Accessibility Standards

```typescript
// ✅ DO: Use semantic HTML
<button type="button" onClick={handleClick}>
  Delete
</button>

// ✅ DO: Provide alt text for images
<img src={url} alt="Expense receipt" />

// ✅ DO: Use ARIA labels when necessary
<button aria-label="Delete expense">
  <TrashIcon />
</button>

// ✅ DO: Ensure keyboard navigation works
<div role="button" tabIndex={0} onKeyDown={handleKeyDown}>

// ✅ DO: Maintain color contrast ratios (WCAG AA minimum)
// ✅ DO: Test with screen readers
```

## Environment Variables

```typescript
// ✅ DO: Use .env for sensitive data
// ✅ DO: Prefix client-side vars with VITE_
// .env
DATABASE_URL="postgresql://..."
VITE_API_URL="https://api.example.com"

// ✅ DO: Validate required env vars on startup
if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is required');
}

// ❌ DON'T: Commit .env files to git
// ❌ DON'T: Use env vars in client code without VITE_ prefix
```

## Git Workflow

### Commit Messages
```
feat: add expense filtering by category
fix: correct currency formatting for negative amounts
refactor: extract expense form to separate component
docs: update API documentation
test: add tests for expense calculation
chore: update dependencies
```

### Branch Naming
- `feature/expense-categories` - New features
- `fix/currency-rounding` - Bug fixes
- `refactor/database-queries` - Code improvements
- `docs/api-updates` - Documentation

### Pull Request Guidelines
- Provide clear description of changes
- Reference related issues
- Ensure all tests pass
- Request review from team members
- Keep PRs focused and reasonably sized

## Security Best Practices

```typescript
// ✅ DO: Validate and sanitize user input
import { z } from 'zod';

const ExpenseSchema = z.object({
  amount: z.number().positive(),
  description: z.string().min(1).max(200),
  category: z.enum(['fuel', 'maintenance', 'cleaning']),
});

// ✅ DO: Use parameterized queries (Prisma does this automatically)
// ✅ DO: Implement authentication and authorization
// ✅ DO: Use CSRF protection (Remix has built-in support)
// ✅ DO: Sanitize output to prevent XSS

// ❌ DON'T: Trust client-side validation alone
// ❌ DON'T: Expose sensitive data in API responses
// ❌ DON'T: Store passwords in plain text
```

## API Design

### RESTful Conventions
```typescript
// ✅ DO: Use appropriate HTTP methods
// GET    /expenses          - List expenses
// GET    /expenses/:id      - Get single expense
// POST   /expenses          - Create expense
// PATCH  /expenses/:id      - Update expense
// DELETE /expenses/:id      - Delete expense

// ✅ DO: Return consistent response formats
return json({
  data: expenses,
  meta: { total, page, perPage },
});

// ✅ DO: Use proper status codes
// 200 OK, 201 Created, 204 No Content
// 400 Bad Request, 401 Unauthorized, 404 Not Found
// 500 Internal Server Error
```

## Documentation

```typescript
// ✅ DO: Document complex logic with comments
/**
 * Calculates the total mileage reimbursement based on IRS standard rate.
 * @param miles - Total miles driven
 * @param year - Tax year for determining rate
 * @returns Reimbursement amount in dollars
 */
function calculateMileageReimbursement(miles: number, year: number): number {
  const rate = getIRSMileageRate(year);
  return miles * rate;
}

// ✅ DO: Keep README.md up to date
// ✅ DO: Document API endpoints and data models
// ❌ DON'T: Write obvious comments
// ❌ DON'T: Leave outdated comments
```

## Dependencies

### Package Management
```typescript
// ✅ DO: Keep dependencies up to date
// ✅ DO: Audit for security vulnerabilities regularly
npm audit

// ✅ DO: Minimize bundle size
// ✅ DO: Use exact versions for critical packages

// ❌ DON'T: Install packages unnecessarily
// ❌ DON'T: Use deprecated packages
```

---

## Updates to This Document

This specification is a living document. When updating:
1. Discuss changes with the team
2. Update version/date at top of file
3. Document rationale for major changes
4. Ensure all existing code follows new standards (or create migration plan)

**Last Updated**: 2026-01-20
**Version**: 1.0.0
