import type { ITable } from 'src/types/zone';

import { forwardRef } from 'react';

import { Box, Tooltip, IconButton } from '@mui/material';

import { useBoolean } from 'src/hooks/use-boolean';

import { Iconify } from 'src/components/iconify';

import { TableQuickNewEditForm } from './table-quick-new-edit-form';

type TableItemProps = {
  item: ITable;
  position_x: number;
  position_y: number;
  width: number;
  height: number;
  onUpdate: (id: string, updates: Partial<ITable> | null) => void;
  customStyle?: React.CSSProperties;
};
const TableItem = forwardRef<HTMLDivElement, TableItemProps>((props, ref) => {
  const { item, position_x, position_y, width, height, onUpdate, customStyle } = props;
  const quickEdit = useBoolean();

  return (
    <>
      <TableQuickNewEditForm
        open={quickEdit.value}
        onClose={quickEdit.onFalse}
        table={item}
        onUpdate={onUpdate}
      />

      <Box
        ref={ref}
        className="resize-drag"
        data-x={position_x}
        data-y={position_y}
        data-id={item.id}
        sx={{
          width,
          height,
          overflow: 'hidden',
          borderRadius: `${item.shape === 'circle' ? '350px' : 0}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: item.hidden ? 'common.black' : 'primary.main',
          color: 'common.white',
          touchAction: 'none',
          zIndex: 1,
          '&:hover .resize-drag__button': { opacity: 1 },
          ...customStyle,
        }}
      >
        <Box
          component="span"
          sx={{
            whiteSpace: 'nowrap',
            textOverflow: 'ellipsis',
            overflow: 'hidden',
            maxWidth: '90%',
          }}
        >
          {item.translations.ua.name}
        </Box>
        <Tooltip
          className="resize-drag__button"
          title="Редагувати"
          placement="top"
          arrow
          sx={{
            position: 'absolute',
            top: 2,
            right: 2,
            transform: 'translate(50%, -50%)',
            opacity: 0,
            transition: 'opacity 0.3s ease-in-out',
          }}
        >
          <IconButton color={quickEdit.value ? 'inherit' : 'default'} onClick={quickEdit.onTrue}>
            <Iconify icon="solar:pen-bold" sx={{ width: 15 }} />
          </IconButton>
        </Tooltip>
      </Box>
    </>
  );
});

export { TableItem };
