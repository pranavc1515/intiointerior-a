import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SafeUrlPipe } from '../../safe-url-pipe';
import Swiper from 'swiper';
import { Navigation } from 'swiper/modules';
import { ScrollWidget } from '../scroll-widget/scroll-widget';

Swiper.use([Navigation]);
@Component({
  selector: 'app-portfolio',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule, SafeUrlPipe, ScrollWidget],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  ngOnInit(): void {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
  }

  ngAfterViewInit() {
    new Swiper('#testiSlide1', {
      loop: true,
      slidesPerView: 1,
      navigation: {
        nextEl: '.slider-next',
        prevEl: '.slider-prev',
      },
    });
  }
  portfolioPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Portfolio - INTIO Interiors',
    description:
      'Explore INTIO Interiors portfolio showcasing stunning residential, commercial, and corporate interior design projects in Pune, Mumbai, and across India.',
    url: 'https://intiointeriors.com/portfolio.html',
    inLanguage: 'en-IN',
    isPartOf: {
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      url: 'https://intiointeriors.com',
    },
  };

  portfolioBreadcrumbSchema = {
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
        name: 'Portfolio',
        item: 'https://intiointeriors.com/portfolio.html',
      },
    ],
  };
  schemaPage = this.portfolioPageSchema;
  schemaBreadcrumb = this.portfolioBreadcrumbSchema;
  showVideoModal = false;
  videoUrl: string = '';

  openVideo(videoId: string) {
    this.videoUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1`;
    this.showVideoModal = true;
  }

  closeVideo() {
    this.videoUrl = '';
    this.showVideoModal = false;
  }
}
