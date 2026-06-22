import type { IMenuCategoryItem } from 'src/types/menu-category';
import type { IMenuPositionItem, IngredientWithoutPosterDish } from 'src/types/menu-position';

import { toast } from 'sonner';
import { Link as RouterLink } from 'react-router-dom';
import { type Dispatch, type SetStateAction } from 'react';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Tooltip, Checkbox, MenuItem, MenuList, ListItemText, LinearProgress } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useNavigationInfo } from 'src/hooks/use-navigation-info';

import { fDate } from 'src/utils/format-time';
import { addComma } from 'src/utils/format-number';
import { getCategoryName } from 'src/utils/helper';
import { handleError } from 'src/utils/errorHandler';

import { updatePositionItem } from 'src/api/positions';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

import { requiredFields } from './constants';
import { getDishProgress } from './utils/get-dish-progress';
import { isNutritionFilled } from './utils/is-nutrition-fille';
import { getCompletionPercent } from './utils/get-completion-percent';
import { createPayload, formDataPosition, getIngredientsData } from './utils/utils';

import type { IHeadPosition } from './type';

// ----------------------------------------------------------------------

type Props = {
  row: IMenuPositionItem;
  selected: boolean;
  categories: IMenuCategoryItem[];
  tableData: IMenuPositionItem[];
  setTableData: Dispatch<SetStateAction<IMenuPositionItem[]>>;
  onSelectRow: () => void;
  /*  onDeleteRow: () => void; */
  visibleHead: IHeadPosition[];
};

export function MenuPositionTableRow({
  row,
  selected,
  onSelectRow,
  /*  onDeleteRow, */
  setTableData,
  tableData,
  categories,
  visibleHead,
}: Props) {
  const confirm = useBoolean();
  /*   const { currentLang } = useTranslate(); */
  const popover = usePopover();
  const progress = usePopover();
  const rowCategoriesName = getCategoryName(categories, row.category_id);
  const { goToEditPage } = useNavigationInfo();

  function newStatusData(id: string): {
    updatedData: IMenuPositionItem[];
    newStatus: IMenuPositionItem | undefined;
    newStatusMessage: string;
  } {
    const updatedData = tableData.map((item) =>
      item.id === id
        ? {
            ...item,
            hidden: (item.hidden === 1 ? 0 : 1) as 0 | 1,
          }
        : item
    );

    const newStatus = updatedData.find((item) => item.id === id);

    const newStatusMessage =
      newStatus?.hidden === 0 ? 'Позиція опублікована успішно' : 'Позиція схована успішно';

    return { updatedData, newStatus, newStatusMessage };
  }

  const handleToggleStatus = async (id: string) => {
    const { updatedData, newStatus, newStatusMessage } = newStatusData(id);
    if (!newStatus) return;

    const newStatusWithFormattedPrice: IngredientWithoutPosterDish = {
      ...newStatus,
      translations: {
        ua: {
          name: newStatus?.translations?.ua?.name,
          description: newStatus?.translations?.ua?.description,
        },
        en: {
          name: !newStatus?.translations?.en?.name
            ? newStatus?.translations?.ua?.name
            : newStatus?.translations?.en?.name,
          description: !newStatus?.translations?.en?.description
            ? newStatus?.translations?.ua?.description
            : newStatus?.translations?.en?.description,
        },
      },
      price: addComma(newStatus.price),
      category: newStatus.category_id,
      createIngredient: [],
      dish_image: newStatus?.dish_image?.m,
      weight: newStatus?.weight === null ? '' : newStatus?.weight,
      cooking_time: newStatus?.cooking_time === null ? 1 : newStatus?.cooking_time,
      kcal: String(newStatus?.kcal ?? 0),
      nutritional_values: {
        protein: String(newStatus?.nutritional_values?.protein ?? 0),
        fat: String(newStatus?.nutritional_values?.fat ?? 0),
        carbohydrates: String(newStatus?.nutritional_values?.carbohydrates ?? 0),
      },
      weights: newStatus?.weights?.map((weight) => ({ value: String(weight) })) || [],
    };

    try {
      const ingredientsData = getIngredientsData(newStatus.ingredients, []);

      const payload = createPayload(
        newStatusWithFormattedPrice,
        ingredientsData,
        newStatus?.hidden
      );
      const formData = formDataPosition(payload);
      await updatePositionItem(newStatus?.id || '', formData);

      setTableData(updatedData);

      toast.success(newStatusMessage);
    } catch (error) {
      console.error(error);

      handleError(error);
    }
  };
  const renderStatusPosition = (hidden: number) => (
    <>
      <Iconify icon={hidden === 0 ? 'solar:lock-bold' : 'flat-color-icons:ok'} color="error.main" />
      {hidden === 1 ? 'Опубліковати' : 'Сховати'}
    </>
  );

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    goToEditPage(paths.dashboard.menu.positionEdit(row?.id));
  };

  const nutritionFilled = isNutritionFilled(row.nutritional_values, row.kcal);

  const percent = getCompletionPercent(row, requiredFields, nutritionFilled);
  const percentColor = percent < 50 ? 'error' : percent < 80 ? 'warning' : 'success';
  const objProgress = getDishProgress(row);

  return (
    <>
      <TableRow hover selected={selected} aria-checked={selected} tabIndex={-1}>
        <TableCell padding="checkbox">
          <Checkbox id={row.id} checked={selected} onClick={onSelectRow} />
        </TableCell>

        <TableCell>
          <Stack direction="row" alignItems="center">
            <Avatar
              alt={row.translations?.ua?.name || ''}
              src={row?.dish_image?.m || ''}
              variant="rounded"
              sx={{ width: 64, height: 64, mr: 2 }}
            />
            <Stack sx={{ typography: 'body2' }}>
              <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
                <Link
                  component={RouterLink}
                  to={paths.dashboard.menu.positionEdit(row?.id)}
                  color="inherit"
                  onClick={handleClick}
                >
                  {row?.translations?.ua?.name || row?.translations?.en?.name || ''}
                </Link>
              </Stack>
            </Stack>
          </Stack>
        </TableCell>

        {visibleHead
          .filter((col) => col.visible)
          .map((col) => {
            switch (col.id) {
              case 'weight_flag':
                return (
                  <TableCell key={col.id} align="center">
                    <Checkbox checked={!!row?.weight_flag} disabled />
                  </TableCell>
                );

              case 'modifier_groups':
                return (
                  <TableCell key={col.id} align="center">
                    <Checkbox checked={(row?.modifier_groups?.length ?? 0) > 0} disabled />
                  </TableCell>
                );

              case 'category_id':
                return <TableCell key={col.id}> {rowCategoriesName || ''}</TableCell>;
              case 'info':
                return (
                  <TableCell key={col.id} align="center">
                    <Stack direction="row" justifyContent="center" alignItems="center" gap={1}>
                      <LinearProgress
                        value={percent}
                        variant="determinate"
                        color={percentColor}
                        sx={{ width: 1, height: 6, maxWidth: 80 }}
                      />{' '}
                      <IconButton
                        color={progress.open ? 'inherit' : 'default'}
                        onClick={progress.onOpen}
                      >
                        <Iconify icon="mdi:eye" width={20} />{' '}
                      </IconButton>
                    </Stack>
                    {percent}%
                  </TableCell>
                );
              case 'created':
                return (
                  <TableCell key={col.id} align="center">
                    <ListItemText
                      primary={fDate(row.created, 'DD.MM.YYYY')}
                      primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                      secondaryTypographyProps={{
                        mt: 0.5,
                        component: 'span',
                        typography: 'caption',
                      }}
                    />
                  </TableCell>
                );

              case 'synchronized':
                return (
                  <TableCell key={col.id} align="center">
                    <ListItemText
                      primary={fDate(row.synchronized, 'DD.MM.YYYY') || '-'}
                      primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                      secondaryTypographyProps={{
                        mt: 0.5,
                        component: 'span',
                        typography: 'caption',
                      }}
                    />
                  </TableCell>
                );

              case 'updated':
                return (
                  <TableCell key={col.id} align="center">
                    <ListItemText
                      primary={fDate(row.updated, 'DD.MM.YYYY')}
                      primaryTypographyProps={{ typography: 'body2', noWrap: true }}
                      secondaryTypographyProps={{
                        mt: 0.5,
                        component: 'span',
                        typography: 'caption',
                      }}
                    />
                  </TableCell>
                );

              case 'price':
                return (
                  <TableCell key={col.id}>
                    {row?.price === 0 ? 0 : addComma(row?.price) || ''} грн
                  </TableCell>
                );

              case 'merchantType':
                return <TableCell key={col.id}>{row?.merchantType || ''}</TableCell>;
              case 'dish_type':
                return <TableCell key={col.id}>{row?.dish_type || ''}</TableCell>;
              case 'status':
                return (
                  <TableCell key={col.id}>
                    <Label variant="soft" color={(row.hidden === 0 && 'info') || 'warning'}>
                      {row?.hidden && row?.hidden_on_poster
                        ? 'Приховано в Poster'
                        : row?.hidden && !row?.hidden_on_poster
                          ? 'Приховано в Tabster'
                          : 'Опубліковано'}
                    </Label>
                  </TableCell>
                );
              default:
                return null;
            }
          })}

        <TableCell>
          <Stack direction="row" alignItems="center" justifyContent="flex-end">
            <Tooltip title="Редагування" placement="top" arrow>
              <Link
                component={RouterLink}
                to={paths.dashboard.menu.positionEdit(row?.id)}
                color="inherit"
                sx={{ cursor: 'pointer' }}
              >
                <IconButton>
                  <Iconify icon="solar:pen-bold" />
                </IconButton>
              </Link>
            </Tooltip>

            <IconButton color={popover.open ? 'inherit' : 'default'} onClick={popover.onOpen}>
              <Iconify icon="eva:more-vertical-fill" />
            </IconButton>
          </Stack>
        </TableCell>
      </TableRow>
      <CustomPopover
        open={popover.open}
        anchorEl={popover.anchorEl}
        onClose={popover.onClose}
        slotProps={{ arrow: { placement: 'right-top' } }}
      >
        <MenuList>
          <MenuItem
            onClick={() => {
              handleToggleStatus(row?.id || '');
              confirm.onTrue();
              popover.onClose();
            }}
          >
            {renderStatusPosition(row.hidden)}
          </MenuItem>
        </MenuList>
      </CustomPopover>

      <CustomPopover
        open={progress.open}
        anchorEl={progress.anchorEl}
        onClose={progress.onClose}
        slotProps={{ arrow: { placement: 'right-top' } }}
      >
        {objProgress.map((item) => (
          <Stack key={item.name} flexDirection="row" alignItems="center" gap={1}>
            <Iconify
              icon={item.value ? 'flat-color-icons:ok' : 'mdi:close-circle'}
              color="error.main"
            />
            {item.name}
          </Stack>
        ))}
      </CustomPopover>
    </>
  );
}
