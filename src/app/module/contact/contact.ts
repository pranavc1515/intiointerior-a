import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-contact',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Us - INTIO Interiors',
    description:
      'Contact INTIO Interiors for free interior design consultation. Call +917507593066. Expert interior design services in Pune and Mumbai.',
    url: 'https://intiointeriors.com/contact.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    mainEntity: {
      '@type': 'LocalBusiness',
      name: 'INTIO Interiors',
      telephone: '+917507593066',
      email: 'Interiorsintio@gmail.com',
      address: [
        {
          '@type': 'PostalAddress',
          streetAddress: 'AWFIS - west block Amanora mall',
          addressLocality: 'Pune',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        {
          '@type': 'PostalAddress',
          streetAddress: 'Intio interiors shed 1 - ground floor Tulja Bhawani Mandir Rd, Bibvewadi',
          addressLocality: 'Pune',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
      ],
    },
  };

  contactBreadcrumbSchema = {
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
        name: 'Contact Us',
        item: 'https://intiointeriors.com/contact.html',
      },
    ],
  };
}
