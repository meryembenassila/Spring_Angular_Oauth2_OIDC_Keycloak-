import {ChangeDetectorRef, Component} from '@angular/core';

@Component({
  selector: 'app-cutsomers',
  standalone: false,
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.css',
})
export class Customers {
 constructor(private cdr: ChangeDetectorRef) {
 }
  ngOnInit(): void{
    this.cdr.markForCheck();
  }
}
