import { fetchZones } from 'src/api/table-zone';
import { fetchRestaurantData } from 'src/api/restaurant';

export async function fetchRestaurantAndZones() {
  const [restaurant, zones] = await Promise.all([fetchRestaurantData(), fetchZones()]);

  return { restaurant, zones };
}
