import {Component, inject} from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'login.page.html',
  styleUrls: ['login.page.scss'],
  standalone: false
})
export class LoginPage {
  // Inject the router in the constructor
  private router = inject(Router);
  segmentValue: string = 'register';

  constructor() {}

  // This function runs every time the tab changes (between login and registration)
  segmentChanged(event: any) {
    this.segmentValue = event.detail.value;
  }

  sendHome(): void {
    // Not-implemented: login and registration logic
    if (this.segmentValue === 'login') {
      console.log('Perform Login Logic');
    } else {
      console.log('Perform Registration Logic');
    }

    // Navigating to the page after pressing continue button
    this.router.navigate(['/']);
  }
}
