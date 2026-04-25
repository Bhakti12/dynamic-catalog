import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Item } from '../../models/item.model';

/**
 * ItemCardComponent — renders a preview card for a single item.
 * Shows the item image and name. The entire card is a RouterLink
 * that navigates to the item detail page using the item's index.
 */
@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './item-card.component.html',
  styleUrl: './item-card.component.css',
})
export class ItemCardComponent {
  /** The item data to display */
  @Input({ required: true }) item!: Item;
  /** The index of the item in the original array — used for routing */
  @Input({ required: true }) itemIndex!: number;

  /** Fallback handler for broken images */
  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.src = 'https://placehold.co/400x300/F3F4F6/6B7280?text=No+Image';
  }
}
