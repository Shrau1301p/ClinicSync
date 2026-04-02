import { Component, inject, OnInit } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon } from '@ionic/angular/standalone';
import { logoIonic } from 'ionicons/icons';
import { Router } from '@angular/router';

@Component({
  selector: 'app-on-boarding-page',
  templateUrl: './on-boarding-page.component.html',
  styleUrls: ['./on-boarding-page.component.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonIcon]
})
export class OnBoardingPageComponent implements OnInit {

  private router = inject(Router);

  constructor() { }

  ngOnInit() { }

  onClick() {
    console.log("Rendering to tabs");
    this.router.navigate(['/tabs']);
  }

}
