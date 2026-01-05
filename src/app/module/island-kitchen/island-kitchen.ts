import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-island-kitchen',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './island-kitchen.html',
  styleUrl: './island-kitchen.css',
})
export class IslandKitchen {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  islandKitchenPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Island Kitchen Design - INTIO Interiors',
    description:
      'Create stunning island kitchens with INTIO Interiors expert kitchen island design services. Modern, spacious, and functional kitchen island designs in Pune and Mumbai.',
    url: 'https://intiointeriors.com/island-kitchen.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    about: {
      '@type': 'Service',
      name: 'Island Kitchen Design',
      provider: {
        '@type': 'LocalBusiness',
        name: 'INTIO Interiors',
      },
    },
  };

  islandKitchenBreadcrumbSchema = {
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
        name: 'Island Kitchen Design',
        item: 'https://intiointeriors.com/island-kitchen.html',
      },
    ],
  };

  schemaPage = this.islandKitchenPageSchema;
  schemaBreadcrumb = this.islandKitchenBreadcrumbSchema;
}
