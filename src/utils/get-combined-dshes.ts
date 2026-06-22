import type { TOrderDishes } from 'src/types/orderDishes';

import { groupItemsById } from './group-items';

import type { GroupedItem } from './group-items';

export function getCombinedDishes(dishes: TOrderDishes[] | undefined): GroupedItem<TOrderDishes>[] {
  if (!dishes) return [];

  // Відокремлюємо з модифікаторами та без
  const withModifiers = dishes.filter((d) => d.modifiers && d.modifiers.length > 0);
  const withoutModifiers = dishes.filter((d) => !d.modifiers || d.modifiers.length === 0);

  // групуємо лише без модифікаторів
  const groupedWithoutModifiers = groupItemsById(
    withoutModifiers,
    (d) => d.dish.id,
    (d) => d.dish.price
  );

  // з модифікаторами відразу вважаємо ціну і quantity = 1
  const mappedWithModifiers = withModifiers.map((d) => ({
    ...d,
    quantity: 1,
    priceAll: d.dish.price,
  }));

  return [...groupedWithoutModifiers, ...mappedWithModifiers];
}
