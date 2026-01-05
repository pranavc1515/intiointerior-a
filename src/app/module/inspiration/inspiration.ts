import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

Swiper.use([Navigation]);
@Component({
  selector: 'app-inspiration',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './inspiration.html',
  styleUrl: './inspiration.css',
})
export class Inspiration {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }
  ngAfterViewInit(): void {
    const buttons = document.querySelectorAll('.filter-menu button');
    const items = document.querySelectorAll('.filter-item');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        items.forEach((item) => {
          if (filter === '*' || item.classList.contains(filter?.substring(1) ?? '')) {
            (item as HTMLElement).style.display = 'block';
          } else {
            (item as HTMLElement).style.display = 'none';
          }
        });
      });
    });
  }
  inspirationPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Interior Design Inspiration - INTIO Interiors',
    description:
      'Get inspired with 1000+ interior design ideas, trends, and inspiration from INTIO Interiors. Explore curated collection of stunning visuals, expert tips, and creative design concepts.',
    url: 'https://intiointeriors.com/inspiration.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
  };

  inspirationBreadcrumbSchema = {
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
        name: 'Inspiration',
        item: 'https://intiointeriors.com/inspiration.html',
      },
    ],
  };
  schemaInspiration = this.inspirationPageSchema;
  schemaBreadcrumb = this.inspirationBreadcrumbSchema;
}
