import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';

// Example component for testing
function Greeting({ name }: { name: string }) {
  return <h1>Hello, {name}!</h1>;
}

describe('Example Test Suite', () => {
  it('renders a greeting', () => {
    render(<Greeting name="World" />);
    expect(screen.getByText('Hello, World!')).toBeInTheDocument();
  });

  it('performs basic math', () => {
    expect(2 + 2).toBe(4);
  });
});
