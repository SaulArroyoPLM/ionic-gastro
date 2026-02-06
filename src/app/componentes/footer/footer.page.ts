import { Component, OnInit } from '@angular/core';
import { IonFooter, IonToolbar } from '@ionic/angular/standalone';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-footer',
  templateUrl: 'footer.page.html',
  styleUrls: ['footer.page.scss'],
  imports: [IonFooter, IonToolbar],
})
export class FooterPage {

}
