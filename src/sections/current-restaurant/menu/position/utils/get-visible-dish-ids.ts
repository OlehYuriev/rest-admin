import type { IMenuPositionItem } from 'src/types/menu-position';

export const getVisibleDishIds = (
  dataFiltered: IMenuPositionItem[],
  selected: string[]
): string[] => {
  const filteredCategories = dataFiltered.filter((dish) => selected.includes(dish.id));

  const noHiddenDish = filteredCategories.filter(
    (dish) => dish.hidden === 0 && dish.hidden_on_poster === 0
  );
  const matchingIds = noHiddenDish.map((dish) => dish.id);
  return matchingIds;
};
