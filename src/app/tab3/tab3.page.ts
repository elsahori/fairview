import {Component, inject} from '@angular/core';
import {Router} from "@angular/router";

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page {
  // Inject the router in the constructor
  private router = inject(Router);

  constructor() {}

  nextStep() {
    // Replace 'login' with the path to your actual next page
    this.router.navigate(['login']);
  }
}
