import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-kids-room',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './kids-room.html',
  styleUrl: './kids-room.css',
})
export class KidsRoom {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  kidsRoomPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Kids Room Interior Design - INTIO Interiors',
    description:
      "Create fun and functional kids' rooms with INTIO Interiors expert children's room interior design services. Playful, safe, and creative kids room designs in Pune and Mumbai.",
    url: 'https://intiointeriors.com/kids-room.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    about: {
      '@type': 'Service',
      name: 'Kids Room Interior Design',
      provider: {
        '@type': 'LocalBusiness',
        name: 'INTIO Interiors',
      },
    },
  };

  kidsRoomBreadcrumbSchema = {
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
        name: 'Kids Room Interior Design',
        item: 'https://intiointeriors.com/kids-room.html',
      },
    ],
  };

  schemaPage = this.kidsRoomPageSchema;
  schemaBreadcrumb = this.kidsRoomBreadcrumbSchema;
}
