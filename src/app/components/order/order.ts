import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService, OrderRequest, OrderResponse } from '../../services/order';
import { PaymentService } from '../../services/payment-service';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order.html',
  styleUrls: ['./order.css']
})
export class Order implements OnInit {

  order: OrderRequest = {
    productName: '',
    amount: 0
  };

  orders: OrderResponse[] = [];

  page = 0;
  size = 5;
  totalPages = 0;

  constructor(
    private orderService: OrderService,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');

    if (!token) {
      alert('Please login first');
      return;
    }

    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrders(this.page, this.size).subscribe({
      next: (res: any) => {
        console.log('API RESPONSE:', res);

        // ✅ IMPORTANT FIX
        this.orders = Array.isArray(res.content) ? res.content : [];

        this.totalPages = res.totalPages ?? 0;

        console.log('ORDERS:', this.orders);
      },
      error: (err) => {
        console.error('GET ERROR:', err);
      }
    });
  }

  createOrder() {
    if (!this.order.productName || this.order.amount <= 0) {
      alert('Enter valid product name and amount');
      return;
    }

    this.orderService.createOrder(this.order).subscribe({
      next: () => {
        alert('Order Created ✅');
        this.order = { productName: '', amount: 0 };
        this.loadOrders();
      },
      error: (err) => {
        console.error('CREATE ERROR:', err);
      }
    });
  }

  cancelOrder(id: number) {
    this.orderService.cancelOrder(id).subscribe({
      next: () => {
        alert('Order Cancelled ❌');
        this.loadOrders();
      },
      error: (err) => {
        console.error('CANCEL ERROR:', err);
      }
    });
  }

  nextPage() {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.loadOrders();
    }
  }

  prevPage() {
    if (this.page > 0) {
      this.page--;
      this.loadOrders();
    }
  }

  // ✅ IMPORTANT for Angular rendering
  trackById(index: number, item: OrderResponse) {
    return item.id;
  }
}