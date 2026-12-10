import {
  computed,
  effect,
  Injectable,
  signal,
} from '@angular/core';

import {
  Product,
} from './products';

export interface CartItem {
  product: Product;
  quantity: number;
}

const CART_KEY = 'isabelita_cart';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly _items = signal<CartItem[]>(
    this.readStoredCart(),
  );

  readonly items = this._items.asReadonly();

  readonly count = computed(() =>
    this._items().reduce(
      (sum, item) => sum + item.quantity,
      0,
    ),
  );

  readonly total = computed(() =>
    this._items().reduce(
      (sum, item) =>
        sum + item.quantity * Number(item.product.precio),
      0,
    ),
  );

  constructor() {
    effect(() => {
      localStorage.setItem(
        CART_KEY,
        JSON.stringify(this._items()),
      );
    });
  }

  add(product: Product, quantity = 1): void {
    this._items.update((items) => {
      const existing = items.find(
        (item) => item.product.id === product.id,
      );

      if (existing) {
        return items.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }

      return [...items, { product, quantity }];
    });
  }

  setQuantity(productId: number, quantity: number): void {
    this._items.update((items) =>
      items
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: Math.max(1, quantity) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }

  remove(productId: number): void {
    this._items.update((items) =>
      items.filter((item) => item.product.id !== productId),
    );
  }

  clear(): void {
    this._items.set([]);
  }

  private readStoredCart(): CartItem[] {
    const stored = localStorage.getItem(CART_KEY);

    if (!stored) {
      return [];
    }

    try {
      return JSON.parse(stored) as CartItem[];
    } catch {
      localStorage.removeItem(CART_KEY);
      return [];
    }
  }
}