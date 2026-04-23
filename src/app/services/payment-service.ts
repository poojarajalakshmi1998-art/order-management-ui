import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PaymentRequest{
orderId: number;
paymentMethod: string;
  amount: number;
  idempotencyKey: string;

}
export interface PaymentResponse{
  paymentId: number;
  orderId: number;
  amount: number;
  paymentStatus: string;
  paymentMethod: string;
  gatewayTransactionId: string;
}
@Injectable({
  providedIn: 'root',
})
export class PaymentService {

constructor(private http:HttpClient){}


  private baseUrl = 'http://localhost:8085/payments';


  createPayment(req: PaymentRequest): Observable<PaymentResponse> {
    return this.http.post<PaymentResponse>(`${this.baseUrl}/createpayments`, req);
  }

  getTransactionId(orderId: number): Observable<string> {
    return this.http.get(`${this.baseUrl}/transactionid/${orderId}`, { responseType: 'text' });
  }

  updatePaymentStatus(req: any) {
  return this.http.patch(
    `http://localhost:8085/webhooks/payments/status`,
    req
  );
}
}
