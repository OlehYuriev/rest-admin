import type { IMenuPositionItem } from 'src/types/menu-position';

function getValueByPath(obj: any, path: string): any {
  return path.split('.').reduce((acc, key) => acc?.[key], obj);
}
export function getCompletionPercent(
  position: IMenuPositionItem,
  fields: string[],
  nutritionFilled: boolean
): number {
  const total = fields.length + 1;

  const filled = fields.filter((path) => {
    const value = getValueByPath(position, path);

    if (value === null || value === undefined) return false;
    if (typeof value === 'number' && value <= 0) return false;
    if (typeof value === 'string') return value.trim() !== '';
    return true;
  }).length;

  return Math.round(((filled + (nutritionFilled ? 1 : 0)) / total) * 100);
}
