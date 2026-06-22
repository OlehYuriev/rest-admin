import type { IEmployeeRole } from 'src/types/employee';

import { Link as RouterLink } from 'react-router-dom';
import { useRef, type Dispatch, type SetStateAction } from 'react';

import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import { Button, Tooltip, MenuItem, MenuList, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';
import { useNavigationInfo } from 'src/hooks/use-navigation-info';

import { handleError } from 'src/utils/errorHandler';

import { updateEmployeesRole } from 'src/api/employees';

import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Iconify } from 'src/components/iconify';
import { showToast } from 'src/components/show-toast';
import { ConfirmDialog } from 'src/components/custom-dialog';
import { usePopover, CustomPopover } from 'src/components/custom-popover';

// ----------------------------------------------------------------------

type Props = {
  row: IEmployeeRole;
  tableData: IEmployeeRole[];
  setTableData: Dispatch<SetStateAction<IEmployeeRole[]>>;
};

export function EmployeeRoleTableRow({ row, tableData, setTableData }: Props) {
  const confirm = useBoolean();
  const popover = usePopover();
  const undoDataRef = useRef<IEmployeeRole[]>([]);
  const router = useRouter();

  const { goToEditPage } = useNavigationInfo();

  function newStatusData(role: string): {
    updatedData: IEmployeeRole[];
    newStatus: IEmployeeRole | undefined;
    newStatusMessage: string;
  } {
    const updatedData: IEmployeeRole[] = tableData.map((person) =>
      person.role === role
        ? { ...person, position_status: person.position_status === 'active' ? 'blocked' : 'active' }
        : person
    );

    const newStatus = updatedData.find((item) => item.role === role);
    const newStatusMessage =
      newStatus?.position_status === 'active'
        ? 'Посада успішно розблокована'
        : 'Посада успішно заблокована';
    return { updatedData, newStatus, newStatusMessage };
  }

  const handleToggleStatus = async (role: string) => {
    undoDataRef.current = tableData;
    const { updatedData, newStatus, newStatusMessage } = newStatusData(role);
    try {
      setTableData(updatedData);
      await updateEmployeesRole({
        position_status: newStatus?.position_status,
        role,
      });

      showToast(newStatusMessage, undoToggleStatus);
    } catch (error) {
      console.error(error);
      setTableData(undoDataRef.current);
      handleError(error);
    }
  };

  const undoToggleStatus = async (toastId: string | number | undefined) => {
    const oldStatus = undoDataRef.current.find((item) => item.role === row.role);
    try {
      await updateEmployeesRole({
        position_status: oldStatus?.position_status,
        role: row.role,
      });
      setTableData(undoDataRef.current);
      toast.dismiss(toastId);
      toast.success('Статус відновлено успішно');
    } catch (error) {
      console.error(error);
      handleError(error);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    goToEditPage(paths.dashboard.about.employeeRoleEdit(row?.role));
  };
  return (
    <>
      <TableRow hover tabIndex={-1}>
        <TableCell>
          <Stack direction="row" alignItems="center">
            <Stack sx={{ typography: 'body2', flex: '1 1 auto', alignItems: 'flex-start' }}>
              <Link
                component={RouterLink}
                color="inherit"
                sx={{ cursor: 'pointer' }}
                to={paths.dashboard.about.employeeRoleEdit(row?.role)}
                onClick={handleClick}
              >
                {row.role}
              </Link>
            </Stack>
          </Stack>
        </TableCell>

        {/*        <TableCell sx={{ whiteSpace: 'nowrap' }}> {row.card}</TableCell> */}
        <TableCell sx={{ whiteSpace: 'nowrap' }}> {row.count}</TableCell>
        <TableCell key="status">
          <Label
            variant="soft"
            color={
              (row.position_status === 'active' && 'success') ||
              (row.position_status === 'blocked' && 'error') ||
              'default'
            }
          >
            {row.position_status === 'active' ? 'Активна' : 'Заблокована'}
          </Label>
        </TableCell>

        <TableCell>
          <Stack direction="row" alignItems="center">
            <Tooltip title="Редагування" placement="top" arrow>
              <Link
                component={RouterLink}
                sx={{ cursor: 'pointer' }}
                to={paths.dashboard.about.employeeRoleEdit(row?.role)}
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
              router.push(paths.dashboard.about.employeeRoleEdit(row?.role));
              popover.onClose();
            }}
          >
            <Iconify icon="solar:pen-bold" />
            Редагувати
          </MenuItem>
          <MenuItem
            onClick={() => {
              if (row.position_status === 'active') {
                confirm.onTrue();
              } else {
                handleToggleStatus(row.role);
              }
              popover.onClose();
            }}
          >
            {row.position_status === 'active' ? (
              <>
                <Iconify icon="solar:lock-bold" color="error.main" />
                Заблокувати
              </>
            ) : (
              <>
                <Iconify icon="flat-color-icons:ok" color="error.main" />
                Розблокувати
              </>
            )}
          </MenuItem>
        </MenuList>
      </CustomPopover>

      <ConfirmDialog
        open={confirm.value}
        onClose={confirm.onFalse}
        title="Ви точно хочете заблокувати?"
        content={
          <>
            <Typography variant="body2">Якщо ви заблокуєте посаду:</Typography>
            <Stack>1. Буде заблоковано всіх співробітників з цією посадою ;</Stack>
            <Stack>2. Ви завжди зможете відновити доступ до посади;</Stack>
          </>
        }
        action={
          <Button
            variant="contained"
            color="error"
            onClick={() => {
              handleToggleStatus(row.role);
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
