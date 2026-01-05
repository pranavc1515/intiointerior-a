import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-study-office',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './study-office.html',
  styleUrl: './study-office.css',
})
export class StudyOffice {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  studyOfficePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Study Room & Home Office Design - INTIO Interiors',
    description:
      'Design productive study rooms and home offices with INTIO Interiors expert interior design services. Functional, ergonomic, and inspiring workspace designs in Pune and Mumbai.',
    url: 'https://intiointeriors.com/study-office.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    about: {
      '@type': 'Service',
      name: 'Study Room & Home Office Design',
      provider: {
        '@type': 'LocalBusiness',
        name: 'INTIO Interiors',
      },
    },
  };

  studyOfficeBreadcrumbSchema = {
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
        name: 'Study Room & Home Office Design',
        item: 'https://intiointeriors.com/study-office.html',
      },
    ],
  };
  schemaPage = this.studyOfficePageSchema;
  schemaBreadcrumb = this.studyOfficeBreadcrumbSchema;
}
