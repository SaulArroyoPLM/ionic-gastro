import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonButton, IonIcon, IonButtons } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { menuOutline, notificationsOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-header',
  templateUrl: 'header.page.html',
  styleUrls: ['header.page.scss'],
  imports: [IonHeader, IonToolbar, IonButton, IonIcon, IonButtons, CommonModule, RouterModule],
})
export class HeaderPage {
  constructor() { }
}
