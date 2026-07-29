import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.html',
  styleUrls: ['./checkout.css']
})
export class CheckoutComponent {

  customer = {
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    payment: 'Cash on Delivery'
  };

  cartItems: any[] = [];
  total = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {

    this.cartItems = this.cartService.getCartItems();
    this.total = this.cartService.getTotal();

  }

  placeOrder() {

    console.log("loggedIn =", localStorage.getItem("loggedIn"));
  
    const isLoggedIn = localStorage.getItem('loggedIn');
  
    if (isLoggedIn !== 'true') {
  
      alert('Please login first before placing your order.');
  
      localStorage.setItem('redirectAfterLogin', '/checkout');
  
      this.router.navigate(['/login']);
  
      return;
    }
  
    if (
      !this.customer.fullName ||
      !this.customer.email ||
      !this.customer.phone ||
      !this.customer.address ||
      !this.customer.city ||
      !this.customer.postalCode
    ) {
  
      alert('Please complete all checkout details.');
      return;
  
    }
  
    alert('🎉 Order placed successfully!');
  
    this.cartService.clearCart();
  
    this.router.navigate(['/']);
  
  }



}