import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

Swiper.use([Navigation]);
@Component({
  selector: 'app-service-renders',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, ScrollWidget],
  templateUrl: './service-renders.html',
  styleUrl: './service-renders.css',
})
export class ServiceRenders {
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
  service3DRendersSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: '3D Renders & Walkthroughs - INTIO Interiors',
    description:
      'Professional 3D interior visualization and virtual walkthrough services by INTIO Interiors. See your design before execution with photorealistic 3D renders in Pune and Mumbai.',
    url: 'https://intiointeriors.com/service-3d-renders.html',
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

  service3DRendersBreadcrumbSchema = {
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
        name: '3D Renders & Walkthroughs',
        item: 'https://intiointeriors.com/service-3d-renders.html',
      },
    ],
  };
  schemaPage = this.service3DRendersSchema;
  schemaBreadcrumb = this.service3DRendersBreadcrumbSchema;
}
