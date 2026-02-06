import { Component, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { IonHeader, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonIcon, IonFooter } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common'; // Import CommonModule
import { HeaderPage } from '../../componentes/header/header.page';
import { FooterPage } from '../../componentes/footer/footer.page';

import { addIcons } from 'ionicons';
import { arrowForwardOutline } from 'ionicons/icons';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [CommonModule, HeaderPage, FooterPage, IonHeader, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonIcon, IonFooter],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HomePage implements AfterViewInit {

  images = [
    '../../assets/images/slider/banner_productos_01.png',
    '../../assets/images/slider/banner_productos_02.png',
    '../../assets/images/slider/banner_productos_03.png',
  ];
  @ViewChild('swiper', { read: ElementRef }) swiperRef?: ElementRef;


  constructor() {
    addIcons({ arrowForwardOutline });
  }
  ngAfterViewInit() {
    // Inicializa el swiper después de que la vista esté lista
    if (this.swiperRef?.nativeElement) {
      const swiperEl = this.swiperRef.nativeElement;

      // Configura las propiedades del swiper
      Object.assign(swiperEl, {
        slidesPerView: 'auto',
        spaceBetween: 15,
        centeredSlides: true,
        loop: true,
        speed: 500,
        autoplay: {
          delay: 3000,
        },
        pagination: {
          enabled: true,
        }
      });

      // Inicializa el swiper
      swiperEl.initialize();
    }
  }


}
