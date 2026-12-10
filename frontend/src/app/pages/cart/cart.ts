import {
  Component,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  CartService,
} from '../../core/services/cart';

import { Navbar } from '../../layout/navbar/navbar';

@Component({
  selector: 'app-cart',
  imports: [Navbar, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {
  readonly cartService = inject(CartService);

  readonly ordered = signal(false);

  increase(itemId: number): void {
    const item = this.cartService
      .items()
      .find((i) => i.product.id === itemId);

    if (item) {
      this.cartService.setQuantity(
        itemId,
        item.quantity + 1,
      );
    }
  }

  decrease(itemId: number): void {
    const item = this.cartService
      .items()
      .find((i) => i.product.id === itemId);

    if (item) {
      if (item.quantity <= 1) {
        this.cartService.remove(itemId);
      } else {
        this.cartService.setQuantity(
          itemId,
          item.quantity - 1,
        );
      }
    }
  }

  remove(itemId: number): void {
    this.cartService.remove(itemId);
  }

  clear(): void {
    this.cartService.clear();
    this.ordered.set(false);
  }

  checkout(): void {
    this.ordered.set(true);
    this.cartService.clear();
  }
}