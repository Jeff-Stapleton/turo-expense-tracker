import { clsx, type ClassValue } from 'clsx';

/**
 * Utility function for conditionally joining classNames together.
 * Useful for combining Tailwind CSS classes with conditional logic.
 *
 * @example
 * cn('px-4 py-2', isActive && 'bg-blue-500', 'rounded')
 * // Returns: 'px-4 py-2 bg-blue-500 rounded' (if isActive is true)
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
