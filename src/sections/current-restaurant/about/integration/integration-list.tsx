import type { IIntegrationSystem } from 'src/types/integration-system';

import Box from '@mui/material/Box';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { IntegrationItem } from './integration-item';
import { IntegrationItemPayment } from './integration-item-payment';

// ----------------------------------------------------------------------

type Props = {
  systems: IIntegrationSystem[];
};

export function IntegrationList({ systems }: Props) {
  return (
    <>
      <Box
        gap={3}
        display="grid"
        gridTemplateColumns={{ xs: 'repeat(1, 1fr)', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }}
      >
        {systems.map((system) => (
          <IntegrationItem key={system.id} system={system} />
        ))}
        <IntegrationItemPayment />
      </Box>
      {systems.length > 8 && (
        <Pagination
          count={8}
          sx={{
            mt: { xs: 8, md: 8 },
            [`& .${paginationClasses.ul}`]: { justifyContent: 'center' },
          }}
        />
      )}
    </>
  );
}
