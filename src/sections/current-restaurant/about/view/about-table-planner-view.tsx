import type { IZone, ITable } from 'src/types/zone';

import { useState, useCallback } from 'react';

import { Box, Tab, Tabs } from '@mui/material';

import { ZonePlaner } from '../tables-zones/zone-planner';

type Props = {
  data: IZone[] | null;
  fetchData: () => Promise<IZone[]>;
};
export function AboutTablePlannerView({ data, fetchData }: Props) {
  const [zones, setZones] = useState<IZone[]>(data || []);

  const [selected, setSelected] = useState(data?.[0]?.id || '');

  const handleTabChange = (_: React.SyntheticEvent, newValue: string) => {
    setSelected(newValue);
  };

  //------------------------------------------------------------------------------------------

  const updateItem = useCallback(
    (zoneId: string, itemId: string, updates: Partial<ITable> | null) => {
      setZones((prevZones) =>
        prevZones?.map((zone) =>
          zone.id === zoneId
            ? {
                ...zone,
                tables: updates
                  ? zone?.tables?.map((item) =>
                      item.id === itemId ? { ...item, ...updates } : item
                    )
                  : zone?.tables?.filter((item) => item.id !== itemId),
              }
            : zone
        )
      );
    },
    []
  );

  const editZone = useCallback((zoneId: string, updatedZone: Partial<IZone>) => {
    setZones((prevZones) => {
      const updatedZones = prevZones?.map((zone) =>
        zone.id === zoneId ? { ...zone, ...updatedZone } : zone
      );

      return updatedZones;
    });
  }, []);

  //------------------------------------------------------------------------------------------

  const filteredZones = zones?.filter((zone) => zone.id === selected);

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          rowGap: 2,
        }}
      >
        {zones && zones.length > 0 && (
          <Tabs
            value={selected}
            onChange={handleTabChange}
            sx={{
              px: 1.5,
              minHeight: 36,
            }}
          >
            {zones.map((tab) => (
              <Tab
                key={tab.id}
                value={tab.id}
                label={tab?.translations?.ua?.name || ''}
                sx={{ p: 0, minHeight: 36 }}
              />
            ))}
          </Tabs>
        )}
      </Box>

      {filteredZones &&
        filteredZones.map((zone) => (
          <ZonePlaner
            key={zone.id}
            editZone={editZone}
            updateItem={updateItem}
            zone={zone}
            fetchData={fetchData}
            setZones={setZones}
          />
        ))}
    </>
  );
}
