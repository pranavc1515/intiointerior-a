import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-scroll-widget',
  imports: [],
  templateUrl: './scroll-widget.html',
  styleUrl: './scroll-widget.css',
})
export class ScrollWidget {
  scrollProgress: number = 0;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrolled = window.scrollY;
    const fullHeight = document.documentElement.scrollHeight - window.innerHeight;
    this.scrollProgress = (scrolled / fullHeight) * 307; // 307 = full circle

    const circle = document.querySelector('.progress-circle circle') as SVGCircleElement;
    if (circle) {
      circle.style.strokeDashoffset = (307 - this.scrollProgress).toString();
    }

    const btn = document.querySelector('.scroll-top') as HTMLElement;
    if (btn) {
      btn.classList.toggle('show', scrolled > 200);
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
