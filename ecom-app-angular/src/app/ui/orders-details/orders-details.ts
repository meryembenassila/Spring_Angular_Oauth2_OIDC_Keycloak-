import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-orders-details',
  standalone: false,
  templateUrl: './orders-details.html',
  styleUrl: './orders-details.css',
})
export class OrdersDetails implements OnInit {

  orderId: string;
  orderDetails: any;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {
    this.orderId = this.route.snapshot.params['id'];
  }

  ngOnInit() {
    this.http.get("http://localhost:8088/api/orders/" + this.orderId)
      .subscribe({
        next: order => {
          this.orderDetails = order;
          console.log(this.orderDetails)
          this.cdr.markForCheck();
        },
        error: err => {
          console.log(err);
        }
      });
  }

  getTotal(orderDetails: any): number {
    let total: number = 0;

    orderDetails.productItems.forEach((pi:any) => {
      total = total + (pi.price * pi.quantity);
    });

    return total;
  }
}


