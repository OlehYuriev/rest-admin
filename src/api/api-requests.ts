import type { IImageWithId } from 'src/types/image';

import { $api } from 'src/utils/axios';

export async function getRequest<T, U = undefined>(url: string, params?: U): Promise<T> {
  const response = await $api.get<T>(url, {
    params: params || undefined,
  });
  return response.data;
}

// ----------------------------------------------------------------------

export async function putRequest<T, U>(url: string, info: U): Promise<T> {
  const response = await $api.put<T>(url, info);
  return response.data;
}

// ----------------------------------------------------------------------

export async function patchRequest<T, U>(url: string, info: U): Promise<T> {
  const response = await $api.patch<T>(url, info);
  return response.data;
}

// ----------------------------------------------------------------------

export async function postRequest<T, U>(url: string, info: U): Promise<T> {
  const response = await $api.post<T>(url, info);
  return response.data;
}

// ----------------------------------------------------------------------

export async function postImageRequest<T>(url: string, fieldName: string, image: File): Promise<T> {
  const formData = new FormData();
  formData.append(fieldName, image);

  const response = await $api.post<T>(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
}

// ----------------------------------------------------------------------

export async function postImagesRequest<T>(
  url: string,
  fieldName: string,
  images: File[]
): Promise<T> {
  const formData = new FormData();
  images.forEach((image) => {
    formData.append(fieldName, image);
  });

  const response = await $api.post<T>(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
}

// ----------------------------------------------------------------------

export async function deleteImagesRequest(
  url: string,
  removedFiles: IImageWithId[]
): Promise<string> {
  const response = await $api.delete<string>(url, {
    data: {
      image_ids: removedFiles.map((file) => file.id),
    },
  });
  return response.data;
}
