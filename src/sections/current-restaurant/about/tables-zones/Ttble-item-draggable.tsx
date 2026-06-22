import type { IZone, ITable } from 'src/types/zone';

import interact from 'interactjs';
import React, { useRef, useEffect, useCallback } from 'react';

import { TableItem } from './table-item';
import { HEIGHT_ZONE, WIDTH__ZONE, MIN_SIZE_TABLE } from './utils/constants';

interface TableItemProps {
  id: string;
  position_x: number;
  position_y: number;
  width: number;
  height: number;
  item: ITable;
  zone: IZone;
  onUpdate: (id: string, updates: Partial<ITable> | null) => void;
}

const TableItemDraggable: React.FC<TableItemProps> = ({
  id,
  item,
  position_x = 0,
  position_y = 0,
  width,
  height,
  onUpdate,
  zone,
}) => {
  const elementRef = useRef<HTMLDivElement | null>(null);

  const zoneSize = { width: WIDTH__ZONE, height: HEIGHT_ZONE };

  const roundToTwoDecimals = (num: number): number => parseFloat(num.toFixed(4));

  const isOverlapping = (element: HTMLElement, others: Element[]) => {
    const rect1 = element.getBoundingClientRect();
    return others.some((other) => {
      if (element === other) return false;
      const rect2 = other.getBoundingClientRect();
      return !(
        rect1.right <= rect2.left ||
        rect1.left >= rect2.right ||
        rect1.bottom <= rect2.top ||
        rect1.top >= rect2.bottom
      );
    });
  };

  // Логіка розставляння елементів на полі
  const arrangeItems = useCallback(() => {
    const currentElement = elementRef.current;
    if (!currentElement) return;

    // Отримуэмо всі елементи, що hidden === true
    const visibleTables = zone.tables.filter((t) => !t.hidden);
    const allElements = Array.from(document.querySelectorAll('.resize-drag')).filter((el) =>
      visibleTables.some((t) => t.id === el.getAttribute('data-id'))
    );

    if (currentElement && isOverlapping(currentElement, allElements)) {
      let newX = position_x;
      let newY = position_y;

      // Намагаємося розмістити елемент, перевіряючи, чи інші елементи перекривають
      while (isOverlapping(currentElement, allElements)) {
        newX += width;
        if (newX + width > zoneSize.width) {
          newX = 0;
          newY += height;
        }
        if (newY + height > zoneSize.height) {
          newY = 0;
          newX = 0;

          break;
        }
        // Оновлюємо позицію елемента у стані
        currentElement.style.transform = `translate(${newX}px, ${newY}px)`;
        currentElement.setAttribute('data-x', newX?.toString());
        currentElement.setAttribute('data-y', newY?.toString());

        onUpdate(id, { position_x: newX, position_y: newY });
      }
    }
  }, [
    zone.tables,
    position_x,
    position_y,
    width,
    zoneSize.width,
    zoneSize.height,
    height,
    onUpdate,
    id,
  ]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => arrangeItems(), []);

  const updateElementTransparency = useCallback(() => {
    const allElements = Array.from(document.querySelectorAll('.resize-drag')) as HTMLElement[];

    // Масив для груп елементів, що перетинаються
    const groups: HTMLElement[][] = [];

    // Функція для перевірки перетинів та додавання до груп
    const getOverlappingGroup = (element: HTMLElement, group: HTMLElement[]): boolean =>
      group.some((groupElement) => isOverlapping(element, [groupElement]));

    // Формуємо групи елементів, що перетинаються
    allElements.forEach((element) => {
      let addedToGroup = false;

      groups.forEach((group) => {
        if (getOverlappingGroup(element as HTMLElement, group)) {
          group.push(element); // Додаємо елемент у вже існуючу групу
          addedToGroup = true;
        }
      });

      if (!addedToGroup) {
        groups.push([element]); // Створюємо нову групу
      }
    });

    // Скидаємо прозорість та zIndex для всіх елементів
    allElements.forEach((element: HTMLElement) => {
      element.style.opacity = '1';
      element.style.zIndex = '1';
    });

    // Для кожної групи перетинів вибираємо один елемент і робимо його непрозорим
    groups.forEach((group) => {
      if (group.length > 1) {
        group.forEach((element) => {
          element.style.opacity = '0.7';
          element.style.zIndex = '2';
        });

        const firstElement = group[0];
        firstElement.style.opacity = '1';
        firstElement.style.zIndex = '1';
      }
    });
  }, []);

  useEffect(() => updateElementTransparency(), [updateElementTransparency]);
  useEffect(() => {
    if (elementRef.current) {
      interact(elementRef.current)
        .resizable({
          edges: { right: false, bottom: false, top: true, left: true },
          listeners: {
            move(event) {
              const newX = roundToTwoDecimals(
                parseFloat(elementRef.current?.getAttribute('data-x') || '0') + event.deltaRect.left
              );
              const newY = roundToTwoDecimals(
                parseFloat(elementRef.current?.getAttribute('data-y') || '0') + event.deltaRect.top
              );

              elementRef.current!.style.width = `${roundToTwoDecimals(event.rect.width)}px`;
              elementRef.current!.style.height = `${roundToTwoDecimals(event.rect.height)}px`;
              elementRef.current!.style.transform = `translate(${newX}px, ${newY}px)`;

              elementRef.current!.setAttribute('data-x', newX.toString());
              elementRef.current!.setAttribute('data-y', newY.toString());
            },
            end(event) {
              // Затримка оновлення стану тільки після завершення зміни розміру
              const newX = roundToTwoDecimals(
                parseFloat(elementRef.current?.getAttribute('data-x') || '0')
              );
              const newY = roundToTwoDecimals(
                parseFloat(elementRef.current?.getAttribute('data-y') || '0')
              );

              onUpdate(id, {
                position_x: newX,
                position_y: newY,
                width: roundToTwoDecimals(event.rect.width),
                height: roundToTwoDecimals(event.rect.height),
              });
              updateElementTransparency();
            },
          },
          modifiers: [
            interact.modifiers.restrictEdges({ outer: 'parent' }),
            interact.modifiers.restrictSize({
              min: { width: MIN_SIZE_TABLE, height: MIN_SIZE_TABLE },
            }),
          ],
          inertia: true,
        })
        .draggable({
          inertia: true,
          modifiers: [interact.modifiers.restrictRect({ restriction: 'parent', endOnly: true })],
          listeners: {
            move(event) {
              const newX = roundToTwoDecimals(
                parseFloat(elementRef.current?.getAttribute('data-x') || String(MIN_SIZE_TABLE)) +
                  event.dx
              );
              const newY = roundToTwoDecimals(
                parseFloat(elementRef.current?.getAttribute('data-y') || String(MIN_SIZE_TABLE)) +
                  event.dy
              );

              elementRef.current!.style.transform = `translate(${newX}px, ${newY}px)`;

              elementRef.current!.setAttribute('data-x', newX.toString());
              elementRef.current!.setAttribute('data-y', newY.toString());
            },
            end(event) {
              // Затримка оновлення стану тільки після завершення зміни позиціі
              const newX = roundToTwoDecimals(
                parseFloat(elementRef.current?.getAttribute('data-x') || String(MIN_SIZE_TABLE))
              );
              const newY = roundToTwoDecimals(
                parseFloat(elementRef.current?.getAttribute('data-y') || String(MIN_SIZE_TABLE))
              );

              onUpdate(id, { position_x: newX, position_y: newY });
              updateElementTransparency();
            },
          },
        });
    }
  }, [id, onUpdate, updateElementTransparency]);

  return (
    <TableItem
      item={item}
      position_x={position_x}
      position_y={position_y}
      width={width}
      height={height}
      onUpdate={onUpdate}
      ref={elementRef}
      customStyle={{
        transform: `translate(${position_x}px, ${position_y}px)`,
        position: 'absolute',
      }}
    />
  );
};

export default TableItemDraggable;
