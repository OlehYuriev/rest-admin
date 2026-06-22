import type { StackProps } from '@mui/material/Stack';

import Stack from '@mui/material/Stack';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

export type TableSelectedActionProps = StackProps & {
  dense?: boolean;
  rowCount: number;
  numSelected: number;
  action?: React.ReactNode;
  onSelectAllRows: (checked: boolean) => void;
};

export function TableSelectedAction({
  dense,
  action,
  rowCount,
  numSelected,
  onSelectAllRows,
  sx,
  ...other
}: TableSelectedActionProps) {
  const PANEL_HEIGHT = dense ? 38 : 58;

  return (
    <Stack
      direction="row"
      alignItems="center"
      sx={{
        pl: 1,
        pr: 2,
        top: {
          xs: 'var(--layout-header-mobile-height)',
          md: 'var(--layout-header-desktop-height)',
        },
        left: 0,
        width: 1,
        zIndex: numSelected ? 9 : -1,
        height: PANEL_HEIGHT,
        position: 'sticky',
        bgcolor: 'primary.lighter',
        opacity: numSelected ? 1 : 0,
        ...(dense && { height: PANEL_HEIGHT }),
        ...sx,
      }}
      {...other}
    >
      <Checkbox
        indeterminate={!!numSelected && numSelected < rowCount}
        checked={!!rowCount && numSelected === rowCount}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
          onSelectAllRows(event.target.checked)
        }
      />

      <Typography
        variant="subtitle2"
        sx={{
          ml: 2,
          flexGrow: 1,
          color: 'primary.main',
          ...(dense && { ml: 3 }),
        }}
      >
        {numSelected} Вибрано
      </Typography>

      {action && action}
    </Stack>
  );
}
