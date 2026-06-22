import { Button } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';

import { paths } from 'src/routes/paths';
import { RouterLink } from 'src/routes/components';

import useScrollRestoration from 'src/hooks/useScrollRestoration';

import { DashboardContent } from 'src/layouts/dashboard';

import { useAuthContext } from 'src/auth/hooks';

import { HomesWelcome } from '../home-welcome';

export function HomeView() {
  const { user } = useAuthContext();
  useScrollRestoration(false);
  return (
    <DashboardContent maxWidth="xl">
      <Grid xs={12}>
        <HomesWelcome
          title={`${user?.name || ''} 🤙 
					Тебе вітає Tabster Консоль `}
          description="Давай зробимо так, щоб ваш заклад полюбили гості і почали рекомендувати його своїм друзям! "
          action={
            !user?.synced_with_poster && (
              <Button
                variant="contained"
                color="primary"
                component={RouterLink}
                href={paths.dashboard.about.integration}
              >
                Приєднати POS систему
              </Button>
            )
          }
        />
      </Grid>
    </DashboardContent>
  );
}
