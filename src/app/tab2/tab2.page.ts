import {Component, inject} from '@angular/core';
import { Router } from '@angular/router'; // Import the Router

@Component({
  selector: 'app-home',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false
})
export class Tab2Page {
  // Inject the router in the constructor
  private router = inject(Router);

  constructor() {}

  nextStep() {
    // Replace 'login' with the path to your actual next page
    this.router.navigate(['login']);
  }

}
