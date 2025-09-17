import { Component, AfterViewInit, OnDestroy, HostListener, ElementRef, Renderer2 } from '@angular/core';
import * as THREE from 'three';
import NET from 'vanta/dist/vanta.net.min';
import { AdministrationRoutingModule } from "../../../administration-routing.module";

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css'],
  imports: [AdministrationRoutingModule]
})
export class LandingPageComponent implements AfterViewInit, OnDestroy {
  private vantaEffect: any;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    this.initVanta();
    this.initNavbarScroll();
    this.initScrollAnimations();
    this.initRoadmapAnimations();
  }

  initVanta(): void {
    this.vantaEffect = NET({
      el: this.el.nativeElement.querySelector('#vanta-animation'),
      THREE: THREE,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      scale: 1.00,
      scaleMobile: 1.00,
      color: 0x020532,
      backgroundColor: 0x06061f,
      points: 12.00,
      maxDistance: 25.00,
      spacing: 17.00
    });
  }

  initNavbarScroll(): void {
    const nav = this.el.nativeElement.querySelector('nav');
    
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        this.renderer.addClass(nav, 'scrolled');
      } else {
        this.renderer.removeClass(nav, 'scrolled');
      }
    });
  }

  initScrollAnimations(): void {
    const sections = this.el.nativeElement.querySelectorAll('section');
    const options = { threshold: 0.3 };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          
          // Changement de fond selon la section
          if (target.id === 'accueil') {
            this.renderer.setStyle(document.body, 'background', 'linear-gradient(135deg, #06061f 0%, #0A1929 100%)');
          } else if (target.id === 'but') {
            this.renderer.setStyle(document.body, 'background', 'linear-gradient(135deg, #0A1929 0%, #102536 100%)');
          } else if (target.id === 'roadmap') {
            this.renderer.setStyle(document.body, 'background', 'linear-gradient(135deg, #102536 0%, #051021 100%)');
          } else if (target.id === 'contact') {
            this.renderer.setStyle(document.body, 'background', 'linear-gradient(135deg, #051021 0%, #1D405C 100%)');
          }
        }
      });
    }, options);

    sections.forEach((section: Element) => {
      observer.observe(section);
    });
  }

  initRoadmapAnimations(): void {
    const roadmapItems = this.el.nativeElement.querySelectorAll('.roadmap-content');
    const roadmapObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target as HTMLElement;
          this.renderer.setStyle(target, 'opacity', '1');
          this.renderer.setStyle(target, 'transform', 'translateX(0)');
        }
      });
    }, { threshold: 0.5 });

    roadmapItems.forEach((item: Element) => {
      const htmlItem = item as HTMLElement;
      this.renderer.setStyle(htmlItem, 'opacity', '0');
      this.renderer.setStyle(htmlItem, 'transition', 'all 0.8s ease');
      
      if (item.parentElement?.classList.contains('roadmap-item')) {
        this.renderer.setStyle(htmlItem, 'transform', 'translateX(-100px)');
      } else {
        this.renderer.setStyle(htmlItem, 'transform', 'translateX(100px)');
      }
      
      roadmapObserver.observe(item);
    });
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    const scrolled = window.pageYOffset;
    const parallaxElement = this.el.nativeElement.querySelector('.hero-content') as HTMLElement;
    if (parallaxElement) {
      this.renderer.setStyle(parallaxElement, 'transform', `translateY(${scrolled * 0.4}px)`);
    }
  }

  ngOnDestroy(): void {
    if (this.vantaEffect) {
      this.vantaEffect.destroy();
    }
  }
  
}