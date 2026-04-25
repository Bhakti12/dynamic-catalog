import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay } from 'rxjs';
import { Item } from '../models/item.model';

/**
 * DataService — loads item data from assets/data.json.
 * Provides methods to fetch all items, a single item by index,
 * and to group items by category dynamically.
 */
@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);

  /** Cache the HTTP call so multiple subscribers share one request */
  private items$: Observable<Item[]> = this.http
    .get<Item[]>('assets/data.json')
    .pipe(shareReplay(1));

  /** Returns all items from the catalog */
  getItems(): Observable<Item[]> {
    return this.items$;
  }

  /** Returns a single item by its index in the original array */
  getItemById(id: number): Observable<Item | undefined> {
    return this.items$.pipe(map((items) => items[id]));
  }

  /**
   * Groups items by their `category` field.
   * Returns a Map<string, Item[]> so the UI can iterate over categories
   * without knowing which categories exist in advance.
   */
  groupByCategory(items: Item[]): Map<string, Item[]> {
    const grouped = new Map<string, Item[]>();
    for (const item of items) {
      const existing = grouped.get(item.category) || [];
      existing.push(item);
      grouped.set(item.category, existing);
    }
    return grouped;
  }

  /** Extracts a unique, sorted list of category names from the dataset */
  getCategories(items: Item[]): string[] {
    return [...new Set(items.map((i) => i.category))].sort();
  }
}
