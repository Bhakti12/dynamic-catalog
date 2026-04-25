import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Item } from '../../models/item.model';
import { ItemCardComponent } from '../item-card/item-card.component';

/**
 * CategorySectionComponent — renders a titled section for a single category.
 * Contains a responsive grid of ItemCardComponents.
 */
@Component({
  selector: 'app-category-section',
  standalone: true,
  imports: [CommonModule, ItemCardComponent],
  templateUrl: './category-section.component.html',
  styleUrl: './category-section.component.css',
})
export class CategorySectionComponent {
  /** Name of the category (e.g. "Cars", "Phones") */
  @Input({ required: true }) categoryName!: string;
  /** Items belonging to this category */
  @Input({ required: true }) items!: Item[];
  /** Map of item → global index (for routing) */
  @Input({ required: true }) indexMap!: Map<Item, number>;
}
