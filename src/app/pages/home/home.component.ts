import { Component, OnInit, inject, ChangeDetectorRef, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { Item } from '../../models/item.model';
import { CategorySectionComponent } from '../../components/category-section/category-section.component';
import { SkeletonCardComponent } from '../../components/skeleton-card/skeleton-card.component';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { SearchService } from '../../services/search.service';

/**
 * HomeComponent — the main catalog view.
 * Displays items grouped by category with search and filtering.
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, CategorySectionComponent, SkeletonCardComponent, ScrollRevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements OnInit {
  private dataService = inject(DataService);
  private cdr = inject(ChangeDetectorRef);
  private searchService = inject(SearchService);

  allItems: Item[] = [];
  filteredItems: Item[] = [];
  categories: string[] = [];
  selectedCategory = '';
  isLoading = true;
  hasError = false;

  constructor() {
    // React to search query changes from the header
    effect(() => {
      this.applyFilters();
    });
  }

  /** Map from Item → original index (for routing to /item/:id) */
  indexMap = new Map<Item, number>();

  ngOnInit() {
    this.loadData();
  }

  private loadData() {
    this.isLoading = true;
    this.dataService.getItems().subscribe({
      next: (data) => {
        this.allItems = data;
        this.filteredItems = [...data];
        
        // Build index map once
        data.forEach((item, idx) => this.indexMap.set(item, idx));
        
        // Extract unique categories
        this.categories = Array.from(new Set(data.map((i) => i.category))).sort();
        
        this.isLoading = false;
        this.applyFilters();
      },
      error: () => {
        this.hasError = true;
        this.isLoading = false;
        this.cdr.markForCheck();
      }
    });
  }

  applyFilters() {
    let filtered = [...this.allItems];

    // Category filter
    if (this.selectedCategory) {
      filtered = filtered.filter((i) => i.category === this.selectedCategory);
    }

    // Search filter (case-insensitive, matches item name)
    const query = this.searchService.searchQuery().trim();
    if (query) {
      const q = query.toLowerCase();
      filtered = filtered.filter((i) =>
        i.itemname.toLowerCase().includes(q)
      );
    }

    this.filteredItems = filtered;
    this.cdr.markForCheck();
  }

  /** Gets grouped items for the template */
  get groupedItems() {
    return this.dataService.groupByCategory(this.filteredItems);
  }

  /** Gets counts for display based on current filtering */
  get filteredStats() {
    const categoriesCount = this.groupedItems.size;
    const itemsCount = this.filteredItems.length;
    return {
      items: itemsCount,
      categories: categoriesCount
    };
  }
}
