import { useMemo, useState, useEffect } from 'react';

import { Box } from '@mui/material';

type Props = {
  loading: boolean;
};
export function CalendarIndicator({ loading }: Props) {
  const [currentTime, setCurrentTime] = useState(new Date());

  const [mousePosition, setMousePosition] = useState<{ top: number; position: 'left' | 'right' }>({
    top: 0,
    position: 'left',
  });

  const currentFormattedTime = useMemo(() => {
    const hours = currentTime.getHours().toString().padStart(2, '0');
    const minutes = currentTime.getMinutes().toString().padStart(2, '0');

    return `${hours}:${minutes}`;
  }, [currentTime]);

  const handleMouseMove = (e: MouseEvent, calendarBody: Element | null) => {
    const line = document.querySelector('.fc-timeline-now-indicator-line');
    if (calendarBody && line) {
      const { top, left } = calendarBody.getBoundingClientRect();
      const { left: lineLeft } = line.getBoundingClientRect();
      const { scrollTop } = calendarBody;

      const leftWith = lineLeft - left < 100;

      setMousePosition({
        top: e.clientY - top + scrollTop,
        position: leftWith ? 'left' : 'right',
      });
    }
  };

  useEffect(() => {
    if (loading) {
      return undefined;
    }

    const calendarBody = document.querySelector('.fc-scroller .fc-timeline-body');
    const mouseMoveHandler = (e: MouseEvent) => {
      handleMouseMove(e, calendarBody);
    };

    if (calendarBody) {
      calendarBody.addEventListener('mousemove', mouseMoveHandler as EventListener);
    }

    return () => {
      if (calendarBody) {
        calendarBody.removeEventListener('mousemove', mouseMoveHandler as EventListener);
      }
    };
  }, [loading]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <Box
      sx={{
        position: 'absolute',
        top: `${mousePosition.top - 10}px`,
        [mousePosition.position]: 5,
      }}
      className="indicator-container-current-time"
    >
      {currentFormattedTime}
    </Box>
  );
}
