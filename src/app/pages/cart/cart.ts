import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit {

  cartItems: any[] = [];
  total = 0;

  constructor(private cartService: CartService,
  private router: Router) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getCartItems();
    this.total = this.cartService.getTotal();
  }

  remove(index: number) {
    this.cartService.removeItem(index);
    this.loadCart();
  }

  increaseQty(index: number) {
    this.cartService.increaseQty(index);
    this.loadCart();
  }

  decreaseQty(index: number) {
    this.cartService.decreaseQty(index);
    this.loadCart();
  }
  checkout(): void {

    const isLoggedIn = localStorage.getItem('loggedIn');
  
    alert('loggedIn = ' + isLoggedIn);
  
    if (isLoggedIn !== 'true') {
  
      alert('Please login first before checkout.');
  
      localStorage.setItem('redirectAfterLogin', '/checkout');
  
      this.router.navigate(['/login']);
  
      return;
    }
  
    alert('Going to checkout');
  
    this.router.navigate(['/checkout']);
  
  }
}

