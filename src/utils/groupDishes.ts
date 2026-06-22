import type { IMenuPositionItem } from 'src/types/menu-position';

type GroupedDish = IMenuPositionItem & {
  quantity: number;
  price: number;
};

export const groupDishesById = (dishes: IMenuPositionItem[]): GroupedDish[] =>
  dishes.reduce((acc: GroupedDish[], dish) => {
    const existingDish = acc.find((item) => item.id === dish.id);

    if (existingDish) {
      existingDish.quantity += 1;
      existingDish.price += dish.price || 0;
    } else {
      acc.push({
        ...dish,
        quantity: 1,
        price: dish.price || 0,
      });
    }

    return acc;
  }, []);
