import Card from '@mui/material/Card';
import { Box, Stack, Avatar, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import { DashboardContent } from 'src/layouts/dashboard';

import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';

import { VisitorsChecksList } from '../visitors-checks/visitors-checks-list';

// ----------------------------------------------------------------------

export function VisitorsDetailsView() {
  return (
    <DashboardContent maxWidth="xl">
      <CustomBreadcrumbs
        heading="Інформація про Відвідувача"
        links={[
          { name: 'Головна', href: paths.dashboard.root },
          { name: 'Інформація про Відвідувача' },
        ]}
      />
      <Card>
        {' '}
        <Stack direction="row" sx={{ p: 3 }}>
          <Avatar alt="" src="" sx={{ width: 48, height: 48, mr: 2 }} />

          <Stack spacing={0.5} alignItems="flex-start" sx={{ typography: 'body2' }}>
            <Typography variant="subtitle2">User</Typography>

            <Box sx={{ color: 'text.secondary' }}>Phone</Box>
          </Stack>
        </Stack>
        <VisitorsChecksList />
      </Card>
    </DashboardContent>
  );
}
