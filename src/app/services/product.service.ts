import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { shareReplay } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);

  private products$ = this.http
    .get<Product[]>('https://fakestoreapi.com/products')
    .pipe(shareReplay(1));

  getProducts() {
    return this.products$;
  }
}
