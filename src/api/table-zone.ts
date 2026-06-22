import type { IZone, ITable } from 'src/types/zone';
import type { IImageWithId } from 'src/types/image';

import { $api } from 'src/utils/axios';
import { endpoints } from 'src/utils/endpoints';

import { getRequest, putRequest, postRequest, deleteImagesRequest } from './api-requests';

export async function fetchZones(): Promise<IZone[]> {
  const response = await getRequest<IZone[]>(endpoints.admin.tableZone.zones);
  return response;
}

export async function updateZone(
  id: string,
  requestData: { zones: Omit<IZone, 'tables'>[] }
): Promise<IZone[]> {
  const response = await putRequest<IZone[], { zones: Omit<IZone, 'tables'>[] }>(
    endpoints.admin.tableZone.updateZone(id),
    requestData
  );

  return response;
}

type PostTables = {
  tables: Omit<ITable, 'restaurant_id' | 'zone_id' | 'images'>[];
};

export async function updateTable(requestData: PostTables): Promise<ITable[]> {
  const response = postRequest<ITable[], PostTables>(endpoints.admin.tableZone.root, requestData);
  return response;
}

export async function deleteImagesTable(id: string, removedFiles: IImageWithId[]): Promise<string> {
  const response = await deleteImagesRequest(endpoints.admin.tableZone.images(id), removedFiles);
  return response;
}

export async function saveImagesTable(id: string, files: File[]): Promise<File[]> {
  const formData = new FormData();
  files.forEach((file: File) => {
    formData.append('images', file);
  });

  const response = await $api.put<File[]>(endpoints.admin.tableZone.images(id), formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
}
