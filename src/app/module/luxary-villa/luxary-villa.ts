import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-luxary-villa',
  imports: [Footer, CommonModule, ReactiveFormsModule, FormsModule, ScrollWidget],
  templateUrl: './luxary-villa.html',
  styleUrl: './luxary-villa.css',
})
export class LuxaryVilla {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  luxuryVillaPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Luxury Villa Interior Design - INTIO Interiors',
    description:
      'Transform your luxury villa with INTIO Interiors premium villa interior design services. Elegant, sophisticated, and opulent villa designs in Pune and Mumbai.',
    url: 'https://intiointeriors.com/luxary-villa.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    about: {
      '@type': 'Service',
      name: 'Luxury Villa Interior Design',
      provider: {
        '@type': 'LocalBusiness',
        name: 'INTIO Interiors',
      },
    },
  };

  luxuryVillaBreadcrumbSchema = {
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
        name: 'Luxury Villa Interior Design',
        item: 'https://intiointeriors.com/luxary-villa.html',
      },
    ],
  };
  schemaPage = this.luxuryVillaPageSchema;
  schemaBreadcrumb = this.luxuryVillaBreadcrumbSchema;
}
