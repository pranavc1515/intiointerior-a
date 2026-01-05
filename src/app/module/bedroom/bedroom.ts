import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';
// ---------- Schema.org Type Definitions (Minimal) ---------- //

interface WebSite {
  '@type': 'WebSite';
  name: string;
  url: string;
}

interface LocalBusiness {
  '@type': 'LocalBusiness';
  name: string;
}

interface Service {
  '@type': 'Service';
  name: string;
  provider: LocalBusiness;
}

interface WebPage {
  '@context': string;
  '@type': 'WebPage';
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  isPartOf: WebSite;
  about: Service;
}

interface ListItem {
  '@type': 'ListItem';
  position: number;
  name: string;
  item: string;
}

interface BreadcrumbList {
  '@context': string;
  '@type': 'BreadcrumbList';
  itemListElement: ListItem[];
}
@Component({
  selector: 'app-bedroom',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './bedroom.html',
  styleUrl: './bedroom.css',
})
export class Bedroom {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  // Re-use the existing interfaces from previous schemas:
  // WebSite, LocalBusiness, Service, WebPage, ListItem, BreadcrumbList

  bedroomPageSchema: WebPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Bedroom Interior Design - INTIO Interiors',
    description:
      'Create your dream bedroom with INTIO Interiors expert bedroom interior design services. Modern, cozy, and elegant bedroom designs in Pune and Mumbai.',
    url: 'https://intiointeriors.com/bed-room.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    about: {
      '@type': 'Service',
      name: 'Bedroom Interior Design',
      provider: {
        '@type': 'LocalBusiness',
        name: 'INTIO Interiors',
      },
    },
  };

  bedroomBreadcrumbSchema: BreadcrumbList = {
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
        name: 'Bedroom Interior Design',
        item: 'https://intiointeriors.com/bed-room.html',
      },
    ],
  };
}
