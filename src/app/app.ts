import { Component } from '@angular/core';
import { SalesPersonList } from './sales-person-list/sales-person-list';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [
    SalesPersonList
  ]
})
export class AppComponent { }
