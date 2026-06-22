import type { UseSetStateReturn } from 'src/hooks/use-set-state';
import type { ICalendarEvent, ICalendarFilters } from 'src/types/reservation';

import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import Drawer from '@mui/material/Drawer';
import { TextField } from '@mui/material';
import Divider from '@mui/material/Divider';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import ListItemText from '@mui/material/ListItemText';
import ListItemButton from '@mui/material/ListItemButton';

import { useDebounce } from 'src/hooks/use-debounce';

import { orderBy } from 'src/utils/helper';
import { fDateTime } from 'src/utils/format-time';

import { delayTime } from 'src/constants';

import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';

// ----------------------------------------------------------------------

type Props = {
  open: boolean;
  onClose: () => void;
  events: ICalendarEvent[];
  onClickEvent: (eventId: string) => void;
  filters: UseSetStateReturn<ICalendarFilters>;
};

export function CalendarFilters({ open, events, onClose, filters, onClickEvent }: Props) {
  const [phone, setPhone] = useState(filters.state.phone);
  const [number, setNumber] = useState(filters.state.number);

  const debouncedPhone = useDebounce(phone, delayTime);
  const debouncedNumber = useDebounce(number, delayTime);

  const handleFilterPhoneNumber = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(event.target.value);
  }, []);
  const handleFilterNumberReservation = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setNumber(event.target.value);
    },
    []
  );
  const canReset = !!phone || !!number;
  const onCanReset = useCallback(() => {
    setNumber('');
    setPhone('');
  }, []);
  useEffect(() => {
    if (debouncedPhone !== filters.state.phone) {
      filters.setState({ phone: debouncedPhone.trim() });
    }
  }, [debouncedPhone, filters]);

  useEffect(() => {
    if (debouncedNumber !== filters.state.number) {
      filters.setState({ number: debouncedNumber.trim() });
    }
  }, [debouncedNumber, filters]);

  const numberLimit = (e: React.FormEvent<HTMLDivElement>, limit: number) => {
    const input = e.target as HTMLInputElement;
    let { value } = input;

    value = value.replace(/[^0-9]/g, '');

    if (value.length > limit) {
      value = value.slice(0, limit);
    }

    input.value = value;
  };
  const renderHead = (
    <>
      <Box display="flex" alignItems="center" sx={{ py: 2, pr: 1, pl: 2.5 }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Фільтри
        </Typography>

        <Tooltip title="Скинути фільтри">
          <IconButton onClick={onCanReset}>
            <Badge color="error" variant="dot" invisible={!canReset}>
              <Iconify icon="solar:restart-bold" />
            </Badge>
          </IconButton>
        </Tooltip>

        <IconButton onClick={onClose}>
          <Iconify icon="mingcute:close-line" />
        </IconButton>
      </Box>

      <Divider sx={{ borderStyle: 'dashed' }} />
    </>
  );

  const renderNumber = (
    <Box display="flex" flexDirection="column" sx={{ my: 3, px: 2.5 }}>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Номер телефона
      </Typography>
      <TextField
        label="Номер телефона"
        value={phone}
        onChange={handleFilterPhoneNumber}
        onInput={(e) => numberLimit(e, 15)}
        fullWidth
        sx={{ mb: 2 }}
      />
      <Typography variant="subtitle2" sx={{ mb: 1 }}>
        Номер бронювання
      </Typography>
      <TextField
        label="Номер бронювання"
        value={number}
        fullWidth
        sx={{ mb: 2 }}
        onChange={handleFilterNumberReservation}
      />
    </Box>
  );

  const renderEvents = (
    <>
      <Typography variant="subtitle2" sx={{ px: 2.5, mb: 1 }}>
        Бронювання ({events.length})
      </Typography>

      <Box component="ul">
        {orderBy(events, ['end'], ['desc']).map((event) => (
          <Box component="li" key={event.id}>
            <ListItemButton
              onClick={() => onClickEvent(`${event.id}`)}
              sx={{ py: 1.5, borderBottom: (theme) => `dashed 1px ${theme.vars.palette.divider}` }}
            >
              <Box
                sx={{
                  top: 16,
                  left: 0,
                  width: 0,
                  height: 0,
                  position: 'absolute',
                  borderRight: '10px solid transparent',
                }}
              />

              <ListItemText
                disableTypography
                primary={
                  <Typography variant="subtitle2" sx={{ fontSize: 13, mt: 0.5 }}>
                    {event.title} ({event.guests})
                  </Typography>
                }
                secondary={
                  <Typography
                    variant="caption"
                    component="div"
                    sx={{ fontSize: 11, color: 'text.disabled' }}
                  >
                    {fDateTime(event.start, 'DD MMMM  HH:mm')} -{' '}
                    {fDateTime(event.end, 'DD MMMM  HH:mm')}
                  </Typography>
                }
                sx={{ display: 'flex', flexDirection: 'column-reverse' }}
              />
            </ListItemButton>
          </Box>
        ))}
      </Box>
    </>
  );

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{ backdrop: { invisible: true } }}
      PaperProps={{ sx: { width: 320 } }}
    >
      {renderHead}

      <Scrollbar>
        {renderNumber}
        {renderEvents}
      </Scrollbar>
    </Drawer>
  );
}
