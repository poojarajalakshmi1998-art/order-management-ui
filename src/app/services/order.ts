import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface OrderRequest {
  productName: string;
  amount: number;
}

export interface OrderResponse {
  id: number;
  productName: string;
  amount: number;
  orderStatus: string;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
}

@Injectable({
  providedIn: 'root'
})

export class OrderService {

  private baseUrl = 'http://localhost:8085/order';

  constructor(private http: HttpClient) {}

  createOrder(req: OrderRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(
      `${this.baseUrl}/orders`,
      req,
      {
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }

  getOrders(page: number, size: number): Observable<PageResponse<OrderResponse>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);

    return this.http.get<PageResponse<OrderResponse>>(
      `${this.baseUrl}/orders`,
      { params }
    );
  }

  cancelOrder(id: number): Observable<OrderResponse> {
    return this.http.patch<OrderResponse>(
      `${this.baseUrl}/orders/${id}/cancel`,
      {},
      {
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}