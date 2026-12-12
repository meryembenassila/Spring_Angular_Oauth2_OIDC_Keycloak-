import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Router} from '@angular/router';

@Component({
  selector: 'app-orders',
  standalone: false,
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {
  getOrderDetails(order:any) {
     this.router.navigateByUrl("order-details/"+order.id)
  }

  public orders: any[] = [];

  constructor(private http: HttpClient,private cdr: ChangeDetectorRef,private router :Router) {}

  ngOnInit(): void {
    this.http.get<any[]>(
      "http://localhost:8088/api/orders"
    ).subscribe({
      next: data => {
        this.orders = data;
        this.cdr.markForCheck();
        console.log(data);
      },
      error: err => {
        console.log(err);
      }
    });
  }
}
