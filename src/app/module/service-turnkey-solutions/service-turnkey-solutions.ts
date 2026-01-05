import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

Swiper.use([Navigation]);
@Component({
  selector: 'app-service-turnkey-solutions',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './service-turnkey-solutions.html',
  styleUrl: './service-turnkey-solutions.css',
})
export class ServiceTurnkeySolutions {
  activeIndex = 0;
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }

  ngAfterViewInit(): void {
    new Swiper('#testiSlide1', {
      loop: true,
      slidesPerView: 1,
      navigation: {
        nextEl: '.slider-next',
        prevEl: '.slider-prev',
      },
    });
  }
  serviceTurnkeySolutionsSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Turnkey Interior Solutions - INTIO Interiors',
    description:
      'Complete turnkey interior design and execution services by INTIO Interiors. End-to-end solutions from design to delivery for residential and commercial spaces in Pune and Mumbai.',
    url: 'https://intiointeriors.com/service-turnkey-solutions.html',
    provider: {
      '@type': 'LocalBusiness',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    areaServed: {
      '@type': 'City',
      name: ['Pune', 'Mumbai'],
    },
  };

  serviceTurnkeySolutionsBreadcrumbSchema = {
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
        name: 'Turnkey Solutions',
        item: 'https://intiointeriors.com/service-turnkey-solutions.html',
      },
    ],
  };
  schemaPage = this.serviceTurnkeySolutionsSchema;
  schemaBreadcrumb = this.serviceTurnkeySolutionsBreadcrumbSchema;
}
