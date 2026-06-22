import type { UseTableReturn } from 'src/components/table';
import type { UseBooleanReturn } from 'src/hooks/use-boolean';
import type { IMenuPositionItem } from 'src/types/menu-position';
import type { IMenuCategoryItem } from 'src/types/menu-category';

import { toast } from 'sonner';

import { changeCategory } from 'src/api/category';
import { hideDishes, changeMerchantType } from 'src/api/positions';

import { rowInPage } from 'src/components/table';

import { getVisibleDishIds } from './utils/get-visible-dish-ids';
import { GenericQuickEditDialog } from './generic-quick-edit-dialog';
import { MenuPositionQuickChange } from './menu-position-quick-change';
import {
  ChangeFOPTOVQuickEditSchema,
  ChangeHiddenQuickEditSchema,
  ChangeCategoryQuickEditSchema,
} from './utils/scheme';

type Props = {
  quicFOPTOV: UseBooleanReturn;
  quickCategory: UseBooleanReturn;
  quickEdit: UseBooleanReturn;
  fetchData: () => Promise<void>;
  table: UseTableReturn;
  dataFiltered: IMenuPositionItem[];
  categories: IMenuCategoryItem[];
};
export function MenuQuickEditModal({
  quicFOPTOV,
  quickCategory,
  quickEdit,
  fetchData,
  table,
  dataFiltered,
  categories,
}: Props) {
  const dataInPage = rowInPage(dataFiltered, table.page, table.rowsPerPage);
  return (
    <>
      {' '}
      <MenuPositionQuickChange open={quicFOPTOV.value} onClose={quicFOPTOV.onFalse}>
        <GenericQuickEditDialog
          title="Змінити ФОП/ТОВ"
          fieldName="type"
          options={[
            { id: 'ФОП', value: 'ФОП' },
            { id: 'ТОВ', value: 'ТОВ' },
          ]}
          defaultValues={{ type: 'ФОП' }}
          resolver={ChangeFOPTOVQuickEditSchema}
          onSubmitHandler={async (data) => {
            const dihes = { dishIds: table.selected };
            await changeMerchantType(data.type, dihes);
          }}
          onClose={quicFOPTOV.onFalse}
          fetchData={fetchData}
          table={table}
          dataInPage={dataInPage.length}
          dataFilteredLength={dataFiltered.length}
        />
      </MenuPositionQuickChange>
      <MenuPositionQuickChange open={quickCategory.value} onClose={quickCategory.onFalse}>
        <GenericQuickEditDialog
          title="Змінити категорію"
          fieldName="category"
          options={categories.map((c) => ({ id: c.id, value: c?.translations?.ua?.name }))}
          defaultValues={{ category: categories[0]?.id || '' }}
          resolver={ChangeCategoryQuickEditSchema(categories)}
          onSubmitHandler={async (data) => {
            const categoryName = categories.find((category) => category.id === data.category)
              ?.translations.ua.name;

            const matchingIds = getVisibleDishIds(dataFiltered, table.selected);

            const hiddenCategory =
              categories.find((category) => data.category === category.id)?.status === 'hidden';

            if (hiddenCategory && matchingIds.length > 0) {
              await hideDishes({ dishIds: matchingIds, hidden: 1 });
            }
            await changeCategory((data as any).category, table.selected);
            toast.success(`Страви успішно переміщені до категорії ${categoryName || ''}`);
          }}
          onClose={quickCategory.onFalse}
          fetchData={fetchData}
          table={table}
          dataInPage={dataInPage.length}
          dataFilteredLength={dataFiltered.length}
        />
      </MenuPositionQuickChange>
      <MenuPositionQuickChange open={quickEdit.value} onClose={quickEdit.onFalse}>
        <GenericQuickEditDialog
          title="Змінити статус"
          fieldName="hidden"
          options={[
            { id: '1', value: 'Сховано' },
            { id: '0', value: 'Опубліковано' },
          ]}
          defaultValues={{ hidden: '0' }}
          resolver={ChangeHiddenQuickEditSchema}
          onSubmitHandler={async (data) => {
            const matchedItems = dataFiltered.filter((item) => table.selected.includes(item.id));

            const hasNullCategory = matchedItems.some((item) => item.category_id === null);
            if (hasNullCategory) {
              toast.error('Категорія не повинна бути порожньою.');
              return;
            }
            await hideDishes({ dishIds: table.selected, hidden: Number((data as any).hidden) });
            toast.success(
              (data as any).hidden === '1' ? 'Сховано успішно' : 'Опубліковано успішно'
            );
          }}
          onClose={quickEdit.onFalse}
          fetchData={fetchData}
          table={table}
          dataInPage={dataInPage.length}
          dataFilteredLength={dataFiltered.length}
        />
      </MenuPositionQuickChange>
    </>
  );
}
