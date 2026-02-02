import {Component, inject} from '@angular/core';
import { Router } from '@angular/router';
import {IonButton, IonContent, IonIcon} from "@ionic/angular/standalone"; // Import the Router

@Component({
  selector: 'app-home',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [
    IonButton,
    IonIcon,
    IonContent
  ]
})
class Tab1Page {

  // Inject the router in the constructor
  private router = inject(Router);

  constructor() {}

  nextStep() {
    // Replace 'login' with the path to your actual next page
    this.router.navigate(['/login']);
  }

}

export default Tab1Page
