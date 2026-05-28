import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { ProductService } from '../../services/product';

import { CartService } from '../../services/cart';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {

  products: any[] = [];

  constructor(

    private productService: ProductService,

    private cartService: CartService

  ){}

  ngOnInit(): void {

    this.products = this.productService.getProducts();

  }

  addToCart(product: any){

    this.cartService.addToCart(product);

    alert('Added To Cart');

  }

}