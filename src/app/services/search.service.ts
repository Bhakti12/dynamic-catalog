import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SearchService {
  /** Reactive search query signal */
  searchQuery = signal('');

  /** Updates the search query */
  setQuery(q: string) {
    this.searchQuery.set(q);
  }
}
