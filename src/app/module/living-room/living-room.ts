import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

@Component({
  selector: 'app-living-room',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './living-room.html',
  styleUrl: './living-room.css',
})
export class LivingRoom {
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
  livingRoomPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Living Room Interior Design - INTIO Interiors',
    description:
      'Transform your living room with INTIO Interiors expert interior design services. Modern, elegant, and functional living room designs in Pune and Mumbai.',
    url: 'https://intiointeriors.com/living-room.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    about: {
      '@type': 'Service',
      name: 'Living Room Interior Design',
      provider: {
        '@type': 'LocalBusiness',
        name: 'INTIO Interiors',
      },
    },
  };

  livingRoomBreadcrumbSchema = {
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
        name: 'Living Room Interior Design',
        item: 'https://intiointeriors.com/living-room.html',
      },
    ],
  };

  schemaPage = this.livingRoomPageSchema;
  schemaBreadcrumb = this.livingRoomBreadcrumbSchema;
}
