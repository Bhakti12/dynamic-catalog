import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';
import { Item } from '../../models/item.model';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';

/**
 * ItemDetailComponent — renders a full detail page for a single item.
 * Reads the `:id` route param (index-based) and displays:
 *  - Item image, name, category badge
 *  - ALL properties by iterating over `itemprops` (fully dynamic)
 */
@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollRevealDirective],
  templateUrl: './item-detail.component.html',
  styleUrl: './item-detail.component.css',
})
export class ItemDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private dataService = inject(DataService);
  private cdr = inject(ChangeDetectorRef);

  item: Item | undefined;
  isLoading = true;
  notFound = false;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? parseInt(idParam, 10) : NaN;

    if (isNaN(id)) {
      this.notFound = true;
      this.isLoading = false;
      return;
    }

    this.dataService.getItemById(id).subscribe({
      next: (item) => {
        this.item = item;
        this.notFound = !item;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: () => {
        this.notFound = true;
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  /** Fallback handler for broken images */
  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/600x400/F3F4F6/6B7280?text=No+Image';
  }
}
