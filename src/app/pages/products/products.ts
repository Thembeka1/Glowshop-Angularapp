import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {

  products: any[] = [];
  filtered: any[] = [];
  searchText = '';

  selectedProduct: any = null;
  showModal = false;

  toastr = inject(ToastrService);

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts();
    this.filtered = this.products;
  }

  // ✅ SEARCH
  searchProduct(): void {
    const text = this.searchText.toLowerCase();

    this.filtered = this.products.filter(product =>
      product.name.toLowerCase().includes(text) ||
      product.description.toLowerCase().includes(text)
    );
  }

  // ✅ CATEGORY FIX (CASE INSENSITIVE)
  filterCategory(category: string): void {
    this.filtered = this.products.filter(product =>
      product.category.toLowerCase() === category.toLowerCase()
    );
  }

  // ✅ SHOW ALL
  showAllProducts(): void {
    this.filtered = this.products;
  }

  // ✅ CART
  addToCart(product: any): void {
    this.cartService.addToCart(product);
    alert('Added to cart');
  }

  // ✅ MODAL OPEN
  openProduct(product: any): void {
    this.selectedProduct = product;
    this.showModal = true;
  }

  // ✅ MODAL CLOSE
  closeModal(): void {
    this.showModal = false;
    this.selectedProduct = null;
  }
}