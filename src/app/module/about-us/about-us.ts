import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

interface WebSite {
  '@type': 'WebSite';
  name: string;
  url: string;
}

interface AggregateRating {
  '@type': 'AggregateRating';
  ratingValue: number;
  reviewCount: number;
}

interface LocalBusiness {
  '@type': 'LocalBusiness';
  name: string;
  description: string;
  numberOfEmployees: string;
  aggregateRating: AggregateRating;
}

interface AboutPage {
  '@context': string;
  '@type': 'AboutPage';
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  isPartOf: WebSite;
  mainEntity: LocalBusiness;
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
  selector: 'app-about-us',
  imports: [Footer, CommonModule, ReactiveFormsModule, FormsModule, ScrollWidget],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }

  // ---------- JSON-LD Objects Converted to TS Objects ---------- //

  aboutPageSchema: AboutPage = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Us - INTIO Interiors',
    description:
      "Learn about INTIO Interiors, Pune's most trusted interior designing firm. We offer comprehensive interior design services with 125+ expert designers, 1000+ skilled artisans, and end-to-end solutions.",
    url: 'https://intiointeriors.com/about.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    mainEntity: {
      '@type': 'LocalBusiness',
      name: 'INTIO Interiors',
      description: "Pune's most trusted interior designing firm",
      numberOfEmployees: '125+',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: 4.9,
        reviewCount: 1000,
      },
    },
  };

  breadcrumbSchema: BreadcrumbList = {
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
        name: 'About Us',
        item: 'https://intiointeriors.com/about.html',
      },
    ],
  };
}
