/**
 * Represents a single dynamic property of an item.
 * Uses label/value pairs so the UI never hardcodes field names.
 */
export interface ItemProp {
  label: string;
  value: string;
}

/**
 * Represents a catalog item.
 * `itemprops` is the dynamic property bag — the UI iterates over it
 * instead of referencing specific keys like "price" or "RAM".
 */
export interface Item {
  itemname: string;
  category: string;
  image: string;
  itemprops: ItemProp[];
}
