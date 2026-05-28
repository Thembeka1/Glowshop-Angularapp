import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { CartService } from '../../services/cart';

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

  constructor(private cartService: CartService){}

  ngOnInit(): void {

    this.cartItems = this.cartService.getCartItems();

    this.total = this.cartService.getTotal();

  }

  remove(index: number){

    this.cartService.removeItem(index);

    this.cartItems = this.cartService.getCartItems();

    this.total = this.cartService.getTotal();

  }

}