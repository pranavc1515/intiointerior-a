import { Component } from '@angular/core';
import { StructuredData } from '../../services/structured-data';
import { Footer } from '../footer/footer';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import Swiper from 'swiper';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
Swiper.use([EffectCoverflow, Navigation]);
gsap.registerPlugin(ScrollTrigger);
import { Mousewheel } from 'swiper/modules';

Swiper.use([Autoplay, Mousewheel, Pagination]);
@Component({
  selector: 'app-home',
  imports: [Footer, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private sd: StructuredData) {}
  ngOnInit() {
    // Hide loader after short delay or after content fully loads
    setTimeout(() => {
      const loader = document.querySelector('.loader-wrap') as HTMLElement;
      if (loader) loader.style.display = 'none';
    }, 1000); // 1 sec delay, adjust if needed
    // LocalBusiness schema
    this.sd.injectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://intiointeriors.com#business',
      name: 'INTIO Interiors',
      description:
        "Pune's most trusted interior designing firm offering comprehensive interior design services including 3D visualization, turnkey solutions, and personalized designs for residential, commercial, and corporate spaces.",
      url: 'https://intiointeriors.com',
      logo: 'https://intiointeriors.com/assets/img/Intio-logo.png',
      image: 'https://intiointeriors.com/assets/img/Intio-logo.png',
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
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 18.5204,
        longitude: 73.8567,
      },
      areaServed: [
        { '@type': 'City', name: 'Pune' },
        { '@type': 'City', name: 'Mumbai' },
        { '@type': 'State', name: 'Maharashtra' },
        { '@type': 'Country', name: 'India' },
      ],
      serviceType: [
        'Interior Design Styling',
        'Turnkey Solutions',
        'Virtual Consultation',
        '3D Renders & Walkthroughs',
        'Residential Interior Design',
        'Commercial Interior Design',
        'Office Interior Design',
        'Modular Kitchen Design',
        'Luxury Villa Interior Design',
        'Apartment Interior Design',
      ],
      priceRange: '$$',
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: 4.9,
        reviewCount: 150,
        bestRating: 5,
        worstRating: 1,
      },
      sameAs: ['https://intiointeriors.com'],
      alternateName: ['INTIO', 'Intio Interiors', 'intiointeriors'],
      foundingDate: '2020',
      numberOfEmployees: {
        '@type': 'QuantitativeValue',
        value: '125',
      },
    });

    // Organization schema
    this.sd.injectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'INTIO Interiors',
      alternateName: ['INTIO', 'Intio Interiors', 'intiointeriors'],
      url: 'https://intiointeriors.com',
      logo: 'https://intiointeriors.com/assets/img/Intio-logo.png',
      image: 'https://intiointeriors.com/assets/img/Intio-logo.png',
      description:
        "Pune's most trusted interior designing firm offering comprehensive interior design services",
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+917507593066',
          contactType: 'Customer Service',
          areaServed: 'IN',
          availableLanguage: ['en', 'hi'],
        },
        {
          '@type': 'ContactPoint',
          telephone: '+917507593066',
          contactType: 'Sales',
          areaServed: 'IN',
          availableLanguage: ['en', 'hi'],
        },
      ],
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
      sameAs: ['https://intiointeriors.com'],
    });

    // Website schema
    this.sd.injectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'INTIO Interiors',
      alternateName: ['INTIO', 'Intio Interiors', 'intiointeriors'],
      url: 'https://intiointeriors.com',
      potentialAction: {
        '@type': 'SearchAction',
        target: 'https://intiointeriors.com/?s={search_term_string}',
        'query-input': 'required name=search_term_string',
      },
    });

    // LocalBusiness (OfferCatalog) schema
    this.sd.injectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://intiointeriors.com',
      name: 'INTIO Interiors',
      alternateName: ['INTIO', 'Intio Interiors', 'intiointeriors'],
      image: 'https://intiointeriors.com/assets/img/Intio-logo.png',
      logo: 'https://intiointeriors.com/assets/img/Intio-logo.png',
      url: 'https://intiointeriors.com',
      telephone: '+917507593066',
      priceRange: '$$',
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
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 18.5204,
        longitude: 73.8567,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
      areaServed: [
        { '@type': 'City', name: 'Pune' },
        { '@type': 'City', name: 'Mumbai' },
        { '@type': 'State', name: 'Maharashtra' },
        { '@type': 'Country', name: 'India' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Interior Design Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Interior Design Styling',
              description: 'Professional interior design styling services',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Turnkey Solutions',
              description: 'Complete turnkey interior design solutions',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: '3D Renders & Walkthroughs',
              description: '3D visualization and virtual walkthroughs',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Virtual Consultation',
              description: 'Online interior design consultation',
            },
          },
        ],
      },
    });

    // Breadcrumb schema
    this.sd.injectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://intiointeriors.com/',
        },
      ],
    });

    // FAQ schema
    this.sd.injectJsonLd({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What services does INTIO Interiors offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'INTIO Interiors offers comprehensive interior design services including Interior Design Styling, Turnkey Solutions, Virtual Consultation, and 3D Renders & Walkthroughs for residential, commercial, and corporate spaces in Pune and Mumbai.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where is INTIO Interiors located?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'INTIO Interiors has two offices in Pune, Maharashtra: Main Office at AWFIS - west block Amanora mall Pune, and Branch Office at Intio interiors shed 1 - ground floor Tulja Bhawani Mandir Rd, Bibvewadi Pune. We serve clients in Pune, Mumbai, and across India.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does INTIO Interiors provide free 3D designs?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, INTIO Interiors provides free 3D designs and walkthroughs to help you visualize your space before making any decisions.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the contact number for INTIO Interiors?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can contact INTIO Interiors at +917507593066 for free consultation and inquiries.',
          },
        },
      ],
    });
  }

  ngAfterViewInit() {
    // Slider 1 - Residential
    new Swiper('#projectSlide', {
      loop: false,
      mousewheel: { enabled: true, sensitivity: 4 },
      breakpoints: {
        0: { slidesPerView: 1 },
        576: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        992: { slidesPerView: 2 },
        1300: { slidesPerView: 3 },
        1400: { slidesPerView: 4 },
      },
    });

    // Slider 2 - Commercial
    new Swiper('#projectSlide2', {
      loop: false,
      mousewheel: { enabled: true, sensitivity: 4 },
      breakpoints: {
        0: { slidesPerView: 1 },
        576: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        992: { slidesPerView: 2 },
        1300: { slidesPerView: 3 },
        1400: { slidesPerView: 4 },
      },
    });

    // Slider 3 - Multipurpose
    new Swiper('#projectSlide3', {
      loop: false,
      mousewheel: { enabled: true, sensitivity: 4, releaseOnEdges: true },
      breakpoints: {
        0: { slidesPerView: 1 },
        576: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        992: { slidesPerView: 2 },
        1300: { slidesPerView: 3 },
        1400: { slidesPerView: 4 },
      },
    });
    new Swiper('#chooseSlide', {
      loop: true,
      centeredSlides: true,
      spaceBetween: 70,

      autoplay: {
        delay: 1000,
        disableOnInteraction: false,
      },

      pagination: {
        el: '.swiper-pagination',
        type: 'progressbar',
      },

      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 3 },
        1400: { slidesPerView: 4 },
      },
    });

    gsap.fromTo('.text-anime', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1 });

    const swiper = new Swiper('#gallerySlider4', {
      effect: 'coverflow',
      coverflowEffect: {
        rotate: 17,
        stretch: 190,
        depth: 190,
        modifier: 1,
        slideShadows: false,
      },
      centeredSlides: true,
      initialSlide: 2,
      slidesPerView: 1,
      breakpoints: {
        576: { slidesPerView: 1.3 },
        991: { slidesPerView: 1.5 },
        1200: { slidesPerView: 2 },
        1600: { slidesPerView: 3.3 },
      },
      navigation: {
        nextEl: '.slider-next',
        prevEl: '.slider-prev',
      },
    });
  }
}
