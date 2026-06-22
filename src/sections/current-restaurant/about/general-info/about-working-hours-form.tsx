import { Grid } from '@mui/material';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';

import { DayRow } from './day-row';
import { DAYS_OF_WEEK } from './constant';

// ----------------------------------------------------------------------

export function AboutWorkingHoursForm() {
  const renderProperties = (
    <Card>
      <CardHeader
        title="Години роботи закладу"
        subheader="Це буде показуватись в інформації про заклад для користувачів додатку"
        sx={{ mb: 3 }}
      />

      <Divider />
      <Grid
        container
        spacing={2}
        sx={{
          p: 3,
          '& .MuiFormHelperText-root': {
            position: { sm: 'absolute' },
            bottom: { sm: '-1.5rem' },
          },
        }}
      >
        {DAYS_OF_WEEK.map((day, index) => (
          <DayRow key={day.en} day={day} index={index} />
        ))}
      </Grid>
    </Card>
  );

  return <Stack sx={{ mx: 'auto', maxWidth: { xs: 720, xl: 880 } }}>{renderProperties}</Stack>;
}
