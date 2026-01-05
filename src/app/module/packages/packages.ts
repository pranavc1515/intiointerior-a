import { Component, HostListener } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-packages',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './packages.html',
  styleUrl: './packages.css',
})
export class Packages {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  packagesPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Interior Design Packages & Pricing - INTIO Interiors',
    description:
      'Explore INTIO Interiors transparent pricing packages for interior design services. Unit-wise pricing with detailed inclusions, measurements, and zero hidden costs.',
    url: 'https://intiointeriors.com/packages.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
  };

  packagesBreadcrumbSchema = {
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
        name: 'Packages',
        item: 'https://intiointeriors.com/packages.html',
      },
    ],
  };

  schemaPage = this.packagesPageSchema;
  schemaBreadcrumb = this.packagesBreadcrumbSchema;
}
