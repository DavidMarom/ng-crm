import { Component, inject, signal, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-page1',
  templateUrl: './page1.html',
  styleUrl: './page1.css',
})
export class Page1 implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);

  ngOnInit() {
    this.productService.getProducts().subscribe(data => this.products.set(data));
  }
}
