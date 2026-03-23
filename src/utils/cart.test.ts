import { describe, it, expect } from 'vitest';
import { calculateTotal } from './cartUtils';
import type { CartItem } from '../types';

describe('Cart Utilities', () => {
  it('should calculate the total for multiple items', () => {
    const items: CartItem[] = [
      { id: 1, name: 'Item 1', price: 10, quantity: 2, description: '', image: '' },
      { id: 2, name: 'Item 2', price: 20, quantity: 1, description: '', image: '' },
    ];
    
    expect(calculateTotal(items)).toBe(40);
  });

  it('should return 0 for an empty cart', () => {
    expect(calculateTotal([])).toBe(0);
  });
});
