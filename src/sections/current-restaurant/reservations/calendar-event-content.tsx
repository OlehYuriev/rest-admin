import type { EventClickArg, EventContentArg } from '@fullcalendar/core';

import { Box, Button } from '@mui/material';

import { Iconify } from 'src/components/iconify';

type Props = {
  eventInfo: EventContentArg;
  resources: { id: string; zone: string; table: string }[];
  setTabFormValue: (value: string) => void;
  onClickEvent: (arg: EventClickArg) => void;
};

export function CalendarEventContent({
  eventInfo,
  resources,
  setTabFormValue,
  onClickEvent,
}: Props) {
  const { event, view: currentView } = eventInfo;
  const { title } = event;
  const { status, guests, table } = event.extendedProps;
  const currentTable = resources.find((item) => item.id === table);

  if (currentView.type === 'listDay') {
    return (
      <Box sx={{ display: 'flex', gap: 1.75, alignItems: 'center' }}>
        <Box sx={{ color: 'text.secondary' }}>{currentTable?.table}</Box>
        <Box>
          <Box
            component="span"
            sx={{
              width: 10,
              height: 10,
              display: 'inline-block',
              borderRadius: '50%',
              mr: 1,
              bgcolor:
                status === 'pre_order' || status === 'finished'
                  ? 'grey.600'
                  : status === 'active'
                    ? 'primary.main'
                    : 'error.dark',
            }}
          />
          {title} ({guests})
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        bgcolor:
          status === 'pre_order' || status === 'finished'
            ? 'grey.600'
            : status === 'active'
              ? 'primary.main'
              : 'error.dark',
        color: 'common.white',
        padding: 0.5,
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        textWrap: 'nowrap',

        '&:hover .fc-delete-button': {
          opacity: 1,
        },
      }}
    >
      {title} ({guests})
      <Button
        size="small"
        onClick={() => {
          if (event.extendedProps.tabsterUser) {
            setTabFormValue('pre-order');
          }
          onClickEvent(eventInfo as unknown as EventClickArg);
        }}
        sx={{
          minWidth: 0,
          p: 0,
        }}
      >
        <Iconify icon="solar:bill-list-linear" width={24} />
      </Button>
    </Box>
  );
}
