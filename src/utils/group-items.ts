export type GroupedItem<T> = T & {
  quantity: number;
  priceAll: number;
};

export const groupItemsById = <T>(
  items: T[],
  getId: (item: T) => string | number,
  getPrice: (item: T) => number
): GroupedItem<T>[] =>
  items.reduce((acc: GroupedItem<T>[], item) => {
    const id = getId(item);
    const price = getPrice(item);
    const existingItem = acc.find((groupedItem) => getId(groupedItem) === id);

    if (existingItem) {
      existingItem.quantity += 1;
      existingItem.priceAll += price || 0;
    } else {
      acc.push({
        ...item,
        quantity: 1,
        priceAll: price || 0,
      });
    }

    return acc;
  }, []);
