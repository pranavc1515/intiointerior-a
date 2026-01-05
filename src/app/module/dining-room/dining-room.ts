import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';
// import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-dining-room',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './dining-room.html',
  styleUrl: './dining-room.css',
})
export class DiningRoom {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  diningRoomPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Dining Room Interior Design - INTIO Interiors',
    description:
      'Transform your dining room with INTIO Interiors expert dining room interior design services. Modern, elegant, and functional dining room designs in Pune and Mumbai.',
    url: 'https://intiointeriors.com/dining-room.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    about: {
      '@type': 'Service',
      name: 'Dining Room Interior Design',
      provider: {
        '@type': 'LocalBusiness',
        name: 'INTIO Interiors',
      },
    },
  };

  diningRoomBreadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://intiointeriors.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Dining Room Interior Design',
        item: 'https://intiointeriors.com/dining-room.html',
      },
    ],
  };

  schemaDiningRoom = this.diningRoomPageSchema;
  schemaBreadcrumb = this.diningRoomBreadcrumbSchema;
}
