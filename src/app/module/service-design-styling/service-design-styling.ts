import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

Swiper.use([Navigation]);
@Component({
  selector: 'app-service-design-styling',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './service-design-styling.html',
  styleUrl: './service-design-styling.css',
})
export class ServiceDesignStyling {
  activeIndex = 0;

  services = [
    {
      title: 'Interior Design',
      preview1: 'assets/img/service/ser_1_2.jpg',
      preview2: 'assets/img/service/ser_2.jpg',
    },
    {
      title: 'Project Management',
      preview1: 'assets/img/service/ser_1_3.jpg',
      preview2: 'assets/img/service/ser_3.jpg',
    },
    {
      title: 'Furniture Design',
      preview1: 'assets/img/service/ser_1_4.jpg',
      preview2: 'assets/img/service/ser_4.jpg',
    },
    {
      title: 'Exterior Design',
      preview1: 'assets/img/service/ser_1_5.jpg',
      preview2: 'assets/img/service/ser_5.jpg',
    },
  ];

  changeImage(index: number) {
    this.activeIndex = index;
  }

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
  serviceDesignStylingSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Interior Design Styling - INTIO Interiors',
    description:
      'Professional interior design styling services by INTIO Interiors. Transform your space with expert styling, color schemes, furniture selection, and decor in Pune and Mumbai.',
    url: 'https://intiointeriors.com/service-design-styling.html',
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

  serviceDesignStylingBreadcrumbSchema = {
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
        name: 'Interior Design Styling',
        item: 'https://intiointeriors.com/service-design-styling.html',
      },
    ],
  };
  schemaPage = this.serviceDesignStylingSchema;
  schemaBreadcrumb = this.serviceDesignStylingBreadcrumbSchema;
}
