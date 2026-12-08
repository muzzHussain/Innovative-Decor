import { Component, ChangeDetectionStrategy, computed, signal, HostListener, OnDestroy } from '@angular/core';

/** Columns per breakpoint, matching Tailwind's md (768) and xl (1280). */
function columnCountFor(width: number): number {
  if (width >= 1280) return 4;
  if (width >= 768) return 3;
  return 2;
}

interface Project {
  id: number;
  category: string;
  title: string;
  imageUrl: string;
  /** Intrinsic image size — reserves space in the masonry grid before the image loads. */
  width: number;
  height: number;
}

@Component({
  selector: 'app-work',
  templateUrl: './work.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkComponent implements OnDestroy {
  allProjects: Project[] = [
    // Images in work_images/<category>/ — the folder matches the category.
    // Commercial
    { id: 1, category: 'Commercial', title: 'Metropolis Corporate Tower', imageUrl: 'assets/images/Metropolis_Corporate_Tower.jpg', width: 640, height: 630 },
    { id: 8, category: 'Commercial', title: 'Hero Cycle Showroom', imageUrl: 'assets/images/work_images/commercial/Hero_cycle_showroom.jpg', width: 404, height: 316 },
    { id: 13, category: 'Commercial', title: 'Corporate Office Space', imageUrl: 'assets/images/work_images/commercial/Corporate_Office_Space.jpg', width: 474, height: 829 },
    { id: 23, category: 'Commercial', title: 'Corporate Office Tower', imageUrl: 'assets/images/work_images/commercial/Gemini_Generated_Image_xw1f6txw1f6txw1f.png', width: 1344, height: 756 },
    { id: 19, category: 'Commercial', title: 'Executive Lounge', imageUrl: 'assets/images/work_images/commercial/Gemini_Generated_Image_kt2h3bkt2h3bkt2h.png', width: 1344, height: 756 },
    // Residential
    { id: 2, category: 'Residential', title: 'Apartments', imageUrl: 'assets/images/work_images/residential/Apartments.jpg', width: 736, height: 736 },
    { id: 4, category: 'Residential', title: 'Villa Wardrobe', imageUrl: 'assets/images/villa_wardobe.jpg', width: 474, height: 842 },
    { id: 6, category: 'Residential', title: 'Wooden Tent', imageUrl: 'assets/images/wooden_tent_house.jpg', width: 736, height: 1104 },
    { id: 14, category: 'Residential', title: 'Modern Living Room', imageUrl: 'assets/images/work_images/residential/Modern_living_room.jpg', width: 736, height: 1111 },
    { id: 15, category: 'Residential', title: 'Luxury Apartment Interior', imageUrl: 'assets/images/work_images/residential/Luxury_Apartment_Interior.jpg', width: 735, height: 946 },
    { id: 16, category: 'Residential', title: 'Cozy Dream Home Bedroom', imageUrl: 'assets/images/work_images/residential/Cozy_Dream_Home_Bedroom.jpg', width: 736, height: 1107 },
    { id: 17, category: 'Residential', title: 'Sleek Kitchen Design', imageUrl: 'assets/images/work_images/residential/Sleek_kitchen_design.jpg', width: 736, height: 1104 },
    { id: 18, category: 'Residential', title: 'Master Bedroom Suite', imageUrl: 'assets/images/work_images/residential/Gemini_Generated_Image_xavtd4xavtd4xavt.png', width: 1376, height: 768 },
    // Government
    { id: 3, category: 'Government', title: 'City Central Library', imageUrl: 'assets/images/City_Central_Library.jpg', width: 736, height: 552 },
    { id: 7, category: 'Government', title: 'AEPC', imageUrl: 'assets/images/work_images/government/AEPC.jpg', width: 735, height: 490 },
    { id: 20, category: 'Government', title: 'Government Office Reception', imageUrl: 'assets/images/work_images/government/Gemini_Generated_Image_bzu136bzu136bzu1.png', width: 1344, height: 756 },
    { id: 21, category: 'Government', title: 'Public Service Centre', imageUrl: 'assets/images/work_images/government/Gemini_Generated_Image_g5pt2xg5pt2xg5pt.png', width: 1344, height: 756 },
    { id: 22, category: 'Government', title: 'Conference Boardroom', imageUrl: 'assets/images/work_images/government/Gemini_Generated_Image_wmtruswmtruswmtr.png', width: 1344, height: 756 },
    // Retail
    { id: 9, category: 'Retail', title: 'Courtyard Fashion Boutique', imageUrl: 'assets/images/work_images/retail/Gemini_Generated_Image_1s3981s3981s3981.png', width: 1200, height: 896 },
    { id: 10, category: 'Retail', title: 'Jewellery Showroom', imageUrl: 'assets/images/work_images/retail/Gemini_Generated_Image_2thwr82thwr82thw.png', width: 1200, height: 896 },
    { id: 11, category: 'Retail', title: 'Curved-Ceiling Fashion Store', imageUrl: 'assets/images/work_images/retail/Gemini_Generated_Image_8j6yv98j6yv98j6y.png', width: 1200, height: 896 },
  ];

  categories = ['All', ...new Set(this.allProjects.map(p => p.category))];

  activeCategory = signal('All');
  filteredProjects = computed(() => {
    const category = this.activeCategory();
    return category === 'All' ? this.allProjects : this.allProjects.filter(p => p.category === category);
  });

  /** Index into filteredProjects of the project open in the lightbox, or null. */
  selectedIndex = signal<number | null>(null);
  selectedProject = computed(() => {
    const i = this.selectedIndex();
    return i === null ? null : this.filteredProjects()[i];
  });

  loaded = signal<ReadonlySet<number>>(new Set());

  columnCount = signal(columnCountFor(window.innerWidth));

  /**
   * Pinterest-style masonry: each project goes into the currently shortest column
   * (heights estimated from image aspect ratios), so columns stay balanced and
   * tiles read roughly left-to-right.
   */
  columns = computed(() => {
    const count = this.columnCount();
    const cols: { project: Project; index: number }[][] = Array.from({ length: count }, () => []);
    const heights = new Array<number>(count).fill(0);
    this.filteredProjects().forEach((project, index) => {
      const shortest = heights.indexOf(Math.min(...heights));
      cols[shortest].push({ project, index });
      heights[shortest] += project.height / project.width;
    });
    return cols;
  });

  @HostListener('window:resize')
  onResize() {
    this.columnCount.set(columnCountFor(window.innerWidth));
  }

  countFor(category: string): number {
    return category === 'All' ? this.allProjects.length : this.allProjects.filter(p => p.category === category).length;
  }

  filterProjects(category: string) {
    this.activeCategory.set(category);
  }

  onImageLoad(id: number) {
    this.loaded.update(s => new Set(s).add(id));
  }

  viewProject(index: number) {
    this.selectedIndex.set(index);
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    this.selectedIndex.set(null);
    document.body.style.overflow = '';
  }

  next() {
    const i = this.selectedIndex();
    if (i !== null) this.selectedIndex.set((i + 1) % this.filteredProjects().length);
  }

  prev() {
    const i = this.selectedIndex();
    const n = this.filteredProjects().length;
    if (i !== null) this.selectedIndex.set((i - 1 + n) % n);
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (this.selectedIndex() === null) return;
    if (event.key === 'Escape') this.closeModal();
    else if (event.key === 'ArrowRight') this.next();
    else if (event.key === 'ArrowLeft') this.prev();
  }

  ngOnDestroy() {
    document.body.style.overflow = '';
  }
}
