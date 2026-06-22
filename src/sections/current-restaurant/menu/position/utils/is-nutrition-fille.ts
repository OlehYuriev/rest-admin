import type { INutritionalValues } from 'src/types/menu-position';

export function isNutritionFilled(
  nutritional_values?: INutritionalValues,
  calories?: number
): boolean {
  if (!nutritional_values && !calories) return false;

  return (
    (nutritional_values?.protein ?? 0) > 0 ||
    (nutritional_values?.fat ?? 0) > 0 ||
    (nutritional_values?.carbohydrates ?? 0) > 0 ||
    (calories ?? 0) > 0
  );
}
