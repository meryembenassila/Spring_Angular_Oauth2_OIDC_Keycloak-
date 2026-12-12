import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Products} from './ui/products/products';
import {Customers} from './ui/cutsomers/customers.component';
import {AuthGuard} from './guards/auth-guard';
import {Orders} from './ui/orders/orders';
import {OrdersDetails} from './ui/orders-details/orders-details';

const routes: Routes = [
  {
    path: "products",
    component: Products,
    canActivate: [AuthGuard],
    data: { roles: ['ADMIN'] }
  },
  {
    path: "customers",
    component: Customers,
    canActivate: [AuthGuard],
    data: { roles: ['USER'] }
  },
  {
    path: "orders",
    component: Orders,
    canActivate: [AuthGuard],
    data: { roles: ['USER'] }
  },
  {
    path: "order-details/:id",
    component: OrdersDetails,
    canActivate: [AuthGuard],
    data: { roles: ['USER'] }
  }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
