import type { Dispatch, SetStateAction } from 'react';
import type { UsePopoverReturn } from 'src/components/custom-popover';

import { useState } from 'react';

import { Box, Stack, Button, Checkbox } from '@mui/material';

import { CustomPopover } from 'src/components/custom-popover';

import type { IHeadPosition } from './type';

type Props = {
  popover: UsePopoverReturn;
  visibleHead: IHeadPosition[];
  setVisibleHead: Dispatch<SetStateAction<IHeadPosition[]>>;
};
export function ColumnVisibilityPopover({ popover, visibleHead, setVisibleHead }: Props) {
  const [pendingHead, setPendingHead] = useState(visibleHead);

  const togglePendingColumn = (id: string) => {
    setPendingHead((prev) =>
      prev.map((col) =>
        col.id === id && col.visible !== undefined ? { ...col, visible: !col.visible } : col
      )
    );
  };
  const applyColumnChanges = () => {
    setVisibleHead(pendingHead);
    popover.onClose();
  };
  const toggleableColumns = pendingHead.filter((col) => !col.alwaysVisible);
  return (
    <CustomPopover
      open={popover.open}
      anchorEl={popover.anchorEl}
      onClose={popover.onClose}
      slotProps={{ arrow: { placement: 'top-center' } }}
    >
      {toggleableColumns.map((column) => (
        <Stack key={column.id} flexDirection="row" alignItems="center" gap={1}>
          <Checkbox checked={column.visible} onClick={() => togglePendingColumn(column.id)} />
          {column.label}
        </Stack>
      ))}
      <Box display="flex" justifyContent="center" m={1}>
        <Button variant="contained" onClick={applyColumnChanges} color="primary">
          Застосувати
        </Button>
      </Box>
    </CustomPopover>
  );
}
