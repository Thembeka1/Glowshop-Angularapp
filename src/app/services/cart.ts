import { Injectable } from '@angular/core';

import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems: any[] = [];

  cartCount = new BehaviorSubject<number>(0);

  addToCart(product: any){

    this.cartItems.push(product);

    this.cartCount.next(this.cartItems.length);

  }

  getCartItems(){

    return this.cartItems;

  }

  removeItem(index: number){

    this.cartItems.splice(index, 1);

    this.cartCount.next(this.cartItems.length);

  }

  getTotal(){

    return this.cartItems.reduce(

      (total, item) => total + item.price,

      0

    );

  }

}