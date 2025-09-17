import { Component, AfterViewInit, OnDestroy, HostListener, ElementRef ,Renderer2} from '@angular/core';
import { RouterModule } from '@angular/router';
import * as THREE from 'three';
import NET from 'vanta/dist/vanta.net.min';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    
    RouterModule
  ],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements AfterViewInit, OnDestroy {
  private vantaEffect: any;



  // FAQ
  faqs = [
    { question: 'Comment fonctionne la plateforme ?', answer: 'Elle connecte enseignants et étudiants pour partager du savoir.', open: false },
    { question: 'Puis-je utiliser la plateforme gratuitement ?', answer: 'Oui, certaines fonctionnalités sont accessibles gratuitement.', open: false },
    { question: 'Est-ce que mes données sont sécurisées ?', answer: 'Oui, toutes les données sont chiffrées et protégées.', open: false }
  ];


  constructor(private el: ElementRef,private renderer: Renderer2) {}

  ngAfterViewInit(): void {
    this.initVanta();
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
      color: 0x3fd5ff,
      backgroundColor: 0xffffff,
      points: 12.00,
      maxDistance: 25.00,
      spacing: 17.00
    });
  }

  initScrollAnimations(): void {
    const sections = this.el.nativeElement.querySelectorAll('section');
    const nav = this.el.nativeElement.querySelector('nav');
    const options = { threshold: 0.5 };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Changer la couleur de fond du body
          const target = entry.target as HTMLElement;
          if (target.id === 'accueil') {
            document.body.style.backgroundColor = '#06061f';
            if (nav) (nav as HTMLElement).style.backgroundColor = 'rgba(29, 64, 92, 0.9)';
          } else if (target.id === 'but') {
            document.body.style.backgroundColor = '#0A1929';
            if (nav) (nav as HTMLElement).style.backgroundColor = 'rgba(10, 25, 41, 0.9)';
          } else if (target.id === 'roadmap') {
            document.body.style.backgroundColor = '#102536';
            if (nav) (nav as HTMLElement).style.backgroundColor = 'rgba(16, 37, 54, 0.9)';
          } else if (target.id === 'contact') {
            document.body.style.backgroundColor = '#1D405C';
            if (nav) (nav as HTMLElement).style.backgroundColor = 'rgba(29, 64, 92, 0.9)';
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
          target.style.opacity = '1';
          target.style.transform = 'translateX(0)';
        }
      });
    }, { threshold: 0.5 });

    roadmapItems.forEach((item: Element) => {
      const htmlItem = item as HTMLElement;
      htmlItem.style.opacity = '0';
      htmlItem.style.transition = 'all 0.8s ease';
      
      if (item.parentElement?.classList.contains('roadmap-item')) {
        htmlItem.style.transform = 'translateX(-100px)';
      } else {
        htmlItem.style.transform = 'translateX(100px)';
      }
      
      roadmapObserver.observe(item);
    });
  }

  @HostListener('window:scroll', ['$event'])
  onWindowScroll() {
    const scrolled = window.pageYOffset;
    const parallaxElement = this.el.nativeElement.querySelector('.hero-content') as HTMLElement;
    if (parallaxElement) {
      parallaxElement.style.transform = `translateY(${scrolled * 0.4}px)`;
    }
  }

  ngOnDestroy(): void {
    if (this.vantaEffect) {
      this.vantaEffect.destroy();
    }
  }
  
}