import type { IEmployeeItem } from 'src/types/employee';

import React, { useState } from 'react';
import { useRef, type Dispatch, type SetStateAction } from 'react';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Button, Tooltip, MenuItem, MenuList, Checkbox, Typography } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { handleError } from 'src/utils/errorHandler';

import { updateEmployee } from 'src/api/employees';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { showToast } from 'src/components/show-toast';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

import { EmployeeQuickNewEditForm } from './employee-quick-new-edit-form';

// ----------------------------------------------------------------------

type Props = {
  row: IEmployeeItem;
  selected: boolean;
  tableData: IEmployeeItem[];
  setTableData: Dispatch<SetStateAction<IEmployeeItem[]>>;
  fetchData: () => Promise<void>;
  /*   onSelectRow: () => void;
  onDeleteRow: () => void; */
};

export const EmployeeTableRow = React.memo(
  ({
    row,
    selected,
    tableData,
    setTableData,
    fetchData,
    /*   onSelectRow,
  onDeleteRow, */
  }: Props) => {
    const confirm = useBoolean();
    const quickEdit = useBoolean();
    const popover = usePopover();
    const undoDataRef = useRef<IEmployeeItem[]>([]);

    const [isChecked, setIsChecked] = useState(row?.isDefaultForPoster || false);

    function newStatusData(id: string): {
      updatedData: IEmployeeItem[];
      newStatus: IEmployeeItem | undefined;
      newStatusMessage: string;
    } {
      const updatedData = tableData.map((person) =>
        person.id === id
          ? { ...person, status: person.status === 'active' ? 'blocked' : 'active' }
          : person
      );

      const newStatus = updatedData.find((item) => item.id === id);
      const newStatusMessage =
        newStatus?.status === 'active'
          ? 'Співробітник успішно розблокований'
          : 'Співробітник успішно заблокований';

      return { updatedData, newStatus, newStatusMessage };
    }

    const handleToggleStatus = async (id: string) => {
      undoDataRef.current = tableData;
      const { updatedData, newStatus, newStatusMessage } = newStatusData(id);
      try {
        setTableData(updatedData);
        await updateEmployee(id, { status: newStatus?.status });
        showToast(newStatusMessage, undoToggleStatus);
      } catch (error) {
        console.error(error);
        setTableData(undoDataRef.current);
        handleError(error);
      }
    };

    const undoToggleStatus = async (toastId: string | number | undefined) => {
      const oldStatus = undoDataRef.current.find((item) => item.id === row.id);
      try {
        await updateEmployee(row.id, {
          status: oldStatus?.status,
        });
        setTableData(undoDataRef.current);
        toast.dismiss(toastId);
        toast.success('Статус відновлено успішно');
      } catch (error) {
        console.error(error);
        handleError(error);
      }
    };
    const renderStatusMenu = (status: string) => (
      <>
        <Iconify
          icon={status === 'active' ? 'solar:lock-bold' : 'flat-color-icons:ok'}
          color="error.main"
        />
        {status === 'active' ? 'Заблокувати' : 'Розблокувати'}
      </>
    );

    const onChangePreOderEmployee = async () => {
      try {
        const newChecked = !isChecked;
        setIsChecked(newChecked);

        await updateEmployee(row?.id, { isDefaultForPoster: newChecked });
        toast.success('Прийом попереднього замовлення успішно змінено');
      } catch (error) {
        console.error(error);
        handleError(error);
      }
    };

    return (
      <>
        <EmployeeQuickNewEditForm
          open={quickEdit.value}
          onClose={quickEdit.onFalse}
          currentUser={row}
          fetchData={fetchData}
        />
        <TableRow hover selected={selected} aria-checked={selected} tabIndex={-1}>
          <TableCell>
            <Stack direction="row" alignItems="center">
              <Avatar alt={row.name} src={row?.avatar?.s || ''} sx={{ mr: 2 }} />
              <Stack sx={{ typography: 'body2' }}>
                <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
                  <Link color="inherit" sx={{ cursor: 'pointer' }} onClick={quickEdit.onTrue}>
                    {row?.name}
                  </Link>
                </Stack>
              </Stack>
            </Stack>
          </TableCell>

          <TableCell sx={{ whiteSpace: 'nowrap' }}>{row.phone || 'Немає номеру'}</TableCell>

          <TableCell>{row?.externalRoleName || ''} </TableCell>
          <TableCell>{row?.telegramId || ''} </TableCell>
          <TableCell key="status">
            <Label variant="soft" color={(row.status === 'active' && 'success') || 'error'}>
              {row?.status === 'active'
                ? 'Активний'
                : row?.status === 'deleted_in_poster'
                  ? 'Видалениий в Poster'
                  : 'Заблокований'}
            </Label>
          </TableCell>
          <TableCell padding="checkbox" align="center">
            <Checkbox checked={isChecked} onClick={onChangePreOderEmployee} />
          </TableCell>

          <TableCell>
            <Stack direction="row" alignItems="center">
              <Tooltip title="Редагування" placement="top" arrow>
                <IconButton
                  color={quickEdit.value ? 'inherit' : 'default'}
                  onClick={quickEdit.onTrue}
                >
                  <Iconify icon="solar:pen-bold" />
                </IconButton>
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
                quickEdit.onTrue();
                popover.onClose();
              }}
            >
              <Iconify icon="solar:pen-bold" />
              Редагувати
            </MenuItem>
            <MenuItem
              onClick={() => {
                if (row.status === 'active') {
                  confirm.onTrue();
                } else {
                  handleToggleStatus(row.id);
                }
                popover.onClose();
              }}
            >
              {renderStatusMenu(row.status)}
            </MenuItem>
          </MenuList>
        </CustomPopover>

        <ConfirmDialog
          open={confirm.value}
          onClose={confirm.onFalse}
          title="Ви точно хочете заблокувати?"
          content={
            <>
              <Typography variant="body2">Якщо ви заблокуєте співробітника:</Typography>
              <Stack>1. В нього пропаде доступ до його акаунту;</Stack>
              <Stack>2. Ви завжди зможете відновити доступ до акаунту;</Stack>
              <Stack>3. Після відновлення доступу уся історія збережеться;</Stack>
            </>
          }
          action={
            <Button
              variant="contained"
              color="error"
              onClick={() => {
                handleToggleStatus(row.id);
                confirm.onFalse();
              }}
            >
              Заблокувати
            </Button>
          }
        />
      </>
    );
  }
);
