import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PaymentService } from '../../services/payment-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment-component',
  imports: [CommonModule,FormsModule],
  templateUrl: './payment-component.html',
  styleUrl: './payment-component.css',
})





export class PaymentComponent {

  orderId: number = 0;
  amount: number = 0;
  transactionId: string = '';
  paymentStatus: string ='';

  errorMessage: string = '';

  constructor(private paymentService: PaymentService) {}

 /* makePayment() {
    const request = {
      orderId: this.orderId,
      amount: this.amount,
      paymentMethod: 'UPI',
      idempotencyKey: this.orderId.toString()
    };

    this.paymentService.createPayment(request).subscribe(res => {
      alert('Payment Initiated 💳');
    });
  }*/
 makePayment() {
  const request = {
    orderId: Number(this.orderId),
    amount: Number(this.amount),
    paymentMethod: 'UPI',
    idempotencyKey: crypto.randomUUID()
  };

  this.paymentService.createPayment(request).subscribe({
    next: (res) => {
      alert('Payment Initiated 💳');
    },
    error: (err) => {
      console.error('ERROR:', err);

      // IMPORTANT LINE
      const message = err?.error?.message || 'Payment failed ❌';

      //alert(message);
      this.errorMessage = message;
    }
  });
}

  getTransaction() {
    this.paymentService.getTransactionId(this.orderId).subscribe(res => {
      this.transactionId = res;
    });
  }

  markSuccess() {
  const req = {
    status: 'SUCCESS',
    gatewayTransactionId: this.transactionId
  };
this.paymentStatus='SUCCESS'
  this.paymentService.updatePaymentStatus(req).subscribe(res => {
    alert('Payment SUCCESS ✅');
  });


}

markFailed() {
  const req = {
    status: 'FAILED',
    gatewayTransactionId: this.transactionId
  };
this.paymentStatus='FAILED'
  this.paymentService.updatePaymentStatus(req).subscribe(res => {
    alert('Payment FAILED ❌');
  });
}
}

