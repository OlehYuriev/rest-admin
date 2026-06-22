import type { IZone, ITable } from 'src/types/zone';
import type { Dispatch, SetStateAction } from 'react';

import { toast } from 'sonner';
import React, { useState } from 'react';

import { Box, Stack, Button, styled, Tooltip, IconButton } from '@mui/material';

import { handleError } from 'src/utils/errorHandler';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

import { ZoneForm } from './zone-form';
import { TableItem } from './table-item';
import { saveTable } from './utils/savet-table';
import TableItemDraggable from './Ttble-item-draggable';
import { getDropPosition } from './utils/get-drop-position';
import { HEIGHT_ZONE, WIDTH__ZONE } from './utils/constants';

// ----------------------------------------------------------------------

interface Prop {
  editZone: (zoneId: string, updatedZone: Partial<IZone>) => void;
  zone: IZone;
  updateItem: (zoneId: string, itemId: string, updates: Partial<ITable>) => void;
  fetchData: () => Promise<IZone[]>;
  setZones: Dispatch<SetStateAction<IZone[]>>;
}
const VisuallyHiddenInput = styled('input')({
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

// ----------------------------------------------------------------------

export function ZonePlaner({ zone, editZone, updateItem, fetchData, setZones }: Prop) {
  const availableTables = zone.tables.filter((t) => t.hidden);
  const visibleTables = zone.tables.filter((t) => !t.hidden);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [downloadFile, setDownloadFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [deleteImage, setDeleteImage] = useState(false);

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setDownloadFile(file);

    const reader = new FileReader();
    setDeleteImage(false);
    reader.onload = () => {
      setPreviewImage(reader.result as string); // data URL
    };

    reader.readAsDataURL(file);
  }
  function hendleDeleteImage() {
    setPreviewImage(null);
    setDownloadFile(null);
    setDeleteImage(true);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  }
  function ubdateTable(table: ITable, posX: number, posY: number, tableId: string): ITable {
    const updatedTable: ITable = {
      ...table,
      position_x: posX,
      position_y: posY,
      hidden: 0,
    };

    setZones((prev) =>
      prev.map((z) =>
        z.id === zone.id
          ? {
              ...z,
              tables: z.tables.map((t) => (t.id === tableId ? updatedTable : t)),
            }
          : z
      )
    );
    return updatedTable;
  }
  const IsImage = previewImage || zone?.zonePlanImage;
  return (
    <>
      <Box sx={{ my: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button
          component="label"
          role={undefined}
          variant="contained"
          tabIndex={-1}
          startIcon={<Iconify icon="mdi:file-upload-outline" />}
        >
          Додати планування зали
          <VisuallyHiddenInput
            ref={inputRef}
            type="file"
            onChange={(event) => handleFileChange(event)}
            accept="image/svg+xml"
          />
        </Button>
        {IsImage && !deleteImage && (
          <Stack direction="row" alignItems="center" sx={{ maxWidth: '30%', minWidth: 0, gap: 1 }}>
            <Iconify icon="mdi:file-outline" />
            <Box
              sx={{
                flexGrow: 1,
                minWidth: 0,
                whiteSpace: 'nowrap',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
              }}
            >
              {downloadFile?.name || zone.zonePlanImage || ''}
            </Box>
          </Stack>
        )}
        {IsImage && !deleteImage && (
          <Tooltip title="Видалення файлу" placement="top" arrow>
            <IconButton onClick={() => hendleDeleteImage()}>
              <Iconify icon="solar:trash-bin-trash-bold" color="error.main" />
            </IconButton>
          </Tooltip>
        )}
      </Box>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        sx={{
          position: 'relative',
          background: '#fff',

          mb: 3,
          gap: 5,
        }}
      >
        <Scrollbar
          sx={{
            '& .simplebar-track': {
              backgroundColor: '#f1f1f1',
            },
          }}
        >
          <Box sx={{ height: 15 }} />
          <Box
            key={zone.id}
            onDragOver={(e) => e.preventDefault()} // обов'язково, щоб drop працював
            onDrop={async (e) => {
              const tableId = e.dataTransfer.getData('table-id');
              const table = zone.tables.find((t) => t.id === tableId);
              if (!table) return;

              const { posX, posY } = getDropPosition(e);

              ubdateTable(table, posX, posY, tableId);

              const updatedTable = ubdateTable(table, posX, posY, tableId);

              try {
                await saveTable(updatedTable);
                toast.success('Збережено успішно');
              } catch (error) {
                console.log(error);
                handleError(error);
              }
            }}
            sx={{
              width: WIDTH__ZONE,
              height: HEIGHT_ZONE,
              position: 'relative',
              marginBottom: 2,
              boxSizing: 'border-box',
              backgroundImage:
                previewImage && !deleteImage
                  ? `url(${previewImage})`
                  : zone?.zonePlanImage && !deleteImage
                    ? `url(${zone.zonePlanImage})`
                    : 'url(/assets/background/grid.svg)',
              backgroundRepeat: IsImage && !deleteImage ? 'no-repeat' : 'repeat',
              backgroundPosition: 'top left',
              backgroundSize: IsImage ? 'contain' : 'auto',
              order: { xs: 2, md: 1 },
            }}
          >
            {visibleTables.map((item) => (
              <TableItemDraggable
                key={item.id}
                id={item.id}
                position_x={item.position_x}
                position_y={item.position_y}
                width={item.width}
                height={item.height}
                item={item}
                zone={zone}
                onUpdate={(id, updates) => {
                  updateItem(zone.id, id, updates as Partial<ITable>);
                }}
              />
            ))}
          </Box>
        </Scrollbar>
      </Stack>
      <Stack
        display="flex"
        flexWrap="wrap"
        gap={1}
        flexDirection="row"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        {availableTables.map((item) => (
          <Box
            key={item.id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData('table-id', item.id);
            }}
          >
            <TableItem
              item={item}
              position_x={item.position_x}
              position_y={item.position_y}
              width={item.width}
              height={item.height}
              onUpdate={(id, updates) => {
                updateItem(zone.id, id, updates as Partial<ITable>);
              }}
              customStyle={{
                position: 'relative',
                cursor: 'move',
              }}
            />
          </Box>
        ))}
      </Stack>
      <ZoneForm
        zone={zone}
        editZone={editZone}
        fetchData={fetchData}
        setZones={setZones}
        downloadFile={downloadFile}
        deleteFile={deleteImage}
      />
    </>
  );
}
