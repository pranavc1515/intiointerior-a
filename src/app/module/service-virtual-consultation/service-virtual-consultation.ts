import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

Swiper.use([Navigation]);
@Component({
  selector: 'app-service-virtual-consultation',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './service-virtual-consultation.html',
  styleUrl: './service-virtual-consultation.css',
})
export class ServiceVirtualConsultation {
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
  serviceVirtualConsultationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Virtual Interior Design Consultation - INTIO Interiors',
    description:
      'Get expert interior design consultation online with INTIO Interiors virtual consultation services. Free visual consultation and expert advice for your interior design project.',
    url: 'https://intiointeriors.com/service-virtual-consultation.html',
    provider: {
      '@type': 'LocalBusiness',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
  };

  serviceVirtualConsultationBreadcrumbSchema = {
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
        name: 'Virtual Consultation',
        item: 'https://intiointeriors.com/service-virtual-consultation.html',
      },
    ],
  };

  schemaPage = this.serviceVirtualConsultationSchema;
  schemaBreadcrumb = this.serviceVirtualConsultationBreadcrumbSchema;
}
