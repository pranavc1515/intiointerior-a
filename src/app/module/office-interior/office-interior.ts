import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-office-interior',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './office-interior.html',
  styleUrl: './office-interior.css',
})
export class OfficeInterior {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  officeInteriorPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Office Interior Design - INTIO Interiors',
    description:
      'Design productive and inspiring office spaces with INTIO Interiors expert commercial office interior design services. Modern, functional, and professional office designs in Pune and Mumbai.',
    url: 'https://intiointeriors.com/office-interior.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    about: {
      '@type': 'Service',
      name: 'Office Interior Design',
      provider: {
        '@type': 'LocalBusiness',
        name: 'INTIO Interiors',
      },
    },
  };

  officeInteriorBreadcrumbSchema = {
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
        name: 'Office Interior Design',
        item: 'https://intiointeriors.com/office-interior.html',
      },
    ],
  };
  schemaPage = this.officeInteriorPageSchema;
  schemaBreadcrumb = this.officeInteriorBreadcrumbSchema;
}
