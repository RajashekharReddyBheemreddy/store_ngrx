import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../envirnoment/envirnoment';
import { Observable } from 'rxjs';
import { Icategory, Iproducts } from './items.model';

@Injectable({
  providedIn: 'root',
})
export class ItemsService {
  // dependency injection of httpclient for performing get operation
  private http = inject(HttpClient);
  // get request for categories
  getItems(): Observable<Icategory[]> {
    return this.http.get<Icategory[]>(`${environment.baseUrl}categories`);
  }
  // get request for products
  getProducts(): Observable<Iproducts[]> {
    return this.http.get<Iproducts[]>(`${environment.baseUrl}products`);
  }
  // get products with specific id
  getProductById(id: number): Observable<Iproducts[]> {
    return this.http.get<Iproducts[]>(
      `${environment.baseUrl}categories/${id}/products`
    );
  }
}
