import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-modular-kitchen',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './modular-kitchen.html',
  styleUrl: './modular-kitchen.css',
})
export class ModularKitchen {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  modularKitchenPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Modular Kitchen Design - INTIO Interiors',
    description:
      'Design your dream modular kitchen with INTIO Interiors expert kitchen design services. Modern, functional, and stylish modular kitchen designs in Pune and Mumbai.',
    url: 'https://intiointeriors.com/modular-kitchen.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    about: {
      '@type': 'Service',
      name: 'Modular Kitchen Design',
      provider: {
        '@type': 'LocalBusiness',
        name: 'INTIO Interiors',
      },
    },
  };

  modularKitchenBreadcrumbSchema = {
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
        name: 'Modular Kitchen Design',
        item: 'https://intiointeriors.com/modular-kitchen.html',
      },
    ],
  };

  schemaPage = this.modularKitchenPageSchema;
  schemaBreadcrumb = this.modularKitchenBreadcrumbSchema;
}
