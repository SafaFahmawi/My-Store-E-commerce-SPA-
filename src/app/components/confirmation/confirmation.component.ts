import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.scss']
})
export class ConfirmationComponent implements OnInit {
  customerName: string = '';
  totalAmount: number = 0;
  orderId: string = '';
  currentDate: Date = new Date();

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.customerName = params['name'] || 'Customer';
      this.totalAmount = Number(params['total']) || 0;
      this.orderId = Math.floor(Math.random() * 1000000).toString();
    });
  }
}