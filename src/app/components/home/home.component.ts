import { Component, ChangeDetectionStrategy, OnInit, OnDestroy, signal, AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ImageWithLoader } from '../image-with-loader/image-with-loader'
import { CountUpDirective } from '../../directives/count-up.directive';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, ImageWithLoader, CountUpDirective],
})
export class HomeComponent implements OnInit, OnDestroy {
  projects = [
    { src: 'assets/images/work_images/residential/Modern_living_room.jpg', alt: 'Modern Living Room', category: 'Interior Decor' },
    { src: 'assets/images/work_images/commercial/Corporate_Office_Space.jpg', alt: 'Corporate Office Space', category: 'Commercial' },
    { src: 'assets/images/work_images/residential/Luxury_Apartment_Interior.jpg', alt: 'Luxury Apartment Interior', category: 'Residential' },
    { src: 'assets/images/Government_Building_Hall.jpg', alt: 'Government Building Hall', category: 'Public Sector' },
    { src: 'assets/images/work_images/residential/Cozy_Dream_Home_Bedroom.jpg', alt: 'Cozy Dream Home Bedroom', category: 'Interior Decor' },
    { src: 'assets/images/work_images/residential/Sleek_kitchen_design.jpg', alt: 'Sleek Kitchen Design', category: 'Residential' },
  ];
  // projects = [
  //   { src: 'https://picsum.photos/seed/project1/800/600', alt: 'Modern Living Room' },
  //   { src: 'https://picsum.photos/seed/project2/800/600', alt: 'Corporate Office Space' },
  //   { src: 'https://picsum.photos/seed/project3/800/600', alt: 'Luxury Apartment Interior' },
  //   { src: 'https://picsum.photos/seed/project4/800/600', alt: 'Government Building Hall' },
  //   { src: 'https://picsum.photos/seed/project5/800/600', alt: 'Cozy Dream Home Bedroom' },
  //   { src: 'https://picsum.photos/seed/project6/800/600', alt: 'Sleek Kitchen Design' },
  // ];

  clients = [
    // { name: 'Apperal Export Promotion Council', logo: 'assets/clients/AEPC.jpg' },
    // { name: `D'Decor`, logo: 'assets/clients/DDecor.jpg' },
    // {name: 'DCA Architect', logo:'assets/clients/DCA-Architect.jpg'},
    { name: `D'Decor`, logo: 'DD' },
    { name: 'Apperal Export Promotion Council', logo: 'AE' },
    { name: 'DCA Architect', logo: 'DC' },
    { name: 'Apperal Training & Desing Centre', logo: 'AT' },
    { name: 'Hero Cycle', logo: 'HC' },
    { name: 'Indian Oil', logo: 'IO' },
  ];

   testimonials = [
    {
      quote: "I have waited my entire life for a design tool like this - nearly my entire life. With Innovative Decor, less is truly more. Period.",
      name: "Vermillion D. White",
      title: "CEO, planetX.ai",
      avatar: "assets/images/men-avatar.jpg"//"https://picsum.photos/seed/avatar1/200/200"
    },
    {
      quote: "Their attention to detail and commitment to quality is unparalleled. They transformed our office into a modern masterpiece.",
      name: "Fraya",
      title: "COO, Future Homes",
      avatar: "assets/images/women-avatar1.jpg"//"https://picsum.photos/seed/avatar2/200/200"
    },
    {
      quote: "Innovative Decor exceeded all our expectations. The team was professional, creative, and delivered a stunning residential project.",
      name: "John Smith",
      title: "Private Homeowner",
      avatar: "assets/images/men-avatar.jpg"//"https://picsum.photos/seed/avatar3/200/200"
    },
    {
      quote: "Their attention to detail and commitment to quality is unparalleled. They transformed our office into a modern masterpiece.",
      name: "Clara",
      title: "COO, Future Homes",
      avatar: "assets/images/women-avatar.png"//https://picsum.photos/seed/avatar2/200/200"
    }
  ];

  doubledClients = [...this.clients, ...this.clients];

  // Testimonials section is temporarily hidden — set to true to show it again.
  readonly showTestimonials = false;
  currentTestimonialIndex = signal(0);
  private intervalId?: number;
  private typeTimeoutId?: any;

  heroTitle = signal('');
  private titles = [
    'Crafting Spaces, Building Dreams',
    'Timeless Architecture & Design',
    'Transforming Ideas into Reality',
    'Bespoke Interiors for Modern Living'
  ];

  ngOnInit() {
    if (this.showTestimonials) {
      this.startTestimonialSlider();
    }
    this.typeHeroTitle();
  }

  typeHeroTitle() {
    let charIndex = 0;
    let titleIndex = 0;
    let isDeleting = false;

    const type = () => {
      const currentFullTitle = this.titles[titleIndex];
      this.heroTitle.set(currentFullTitle.substring(0, charIndex));

      let typeSpeed = 100;
      if (isDeleting) {
        typeSpeed = 50; // Delete faster
      }

      if (!isDeleting && charIndex === currentFullTitle.length) {
        typeSpeed = 2000; // Pause at the end before deleting
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % this.titles.length; // Move to next phrase
        typeSpeed = 500; // Pause before typing again
      }

      charIndex = isDeleting ? charIndex - 1 : charIndex + 1;
      this.typeTimeoutId = setTimeout(type, typeSpeed);
    };

    type();
  }

  ngOnDestroy() {
    clearInterval(this.intervalId);
    if (this.typeTimeoutId) {
      clearTimeout(this.typeTimeoutId);
    }
  }

  // ngAfterViewInit(): void {
  //   const marquee=document.querySelector('.animate-marquee') as HTMLElement;
  //   console.log("marquee -> ", marquee);
  //   if(marquee){
  //     const totalWidth=marquee.scrollWidth;
  //     console.log("total width -> ", totalWidth);
  //     const screenWidth=window.innerWidth;
  //     console.log("screen width -> ", screenWidth);
  //     const speedFactor = totalWidth/screenWidth;
  //     console.log("speed factor -> ", speedFactor);

  //     var updatedSpeed=Math.round(speedFactor * 10);
  //     console.log("updatedSpeed -> ", updatedSpeed)

  //     if(updatedSpeed>30) updatedSpeed = 6
  //     marquee.style.animationDuration=`${updatedSpeed}s`;
  //     // marquee.style.animationDuration =`${Math.round(speedFactor * 10)}s`;
  //   }
  // }

  scrollDown() {
    window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
  }

  startTestimonialSlider() {
    this.intervalId = window.setInterval(() => {
      this.currentTestimonialIndex.update(i => (i + 1) % this.testimonials.length);
    }, 3500); // Change every 3.5 seconds
  }

  selectTestimonial(index: number) {
    this.currentTestimonialIndex.set(index);
    clearInterval(this.intervalId);
    this.startTestimonialSlider();
  }

  nextTestimonial() {
    this.currentTestimonialIndex.update(i => (i + 1) % this.testimonials.length);
    clearInterval(this.intervalId);
    this.startTestimonialSlider();
  }

  prevTestimonial() {
    this.currentTestimonialIndex.update(i => (i - 1 + this.testimonials.length) % this.testimonials.length);
    clearInterval(this.intervalId);
    this.startTestimonialSlider();
  }
}
