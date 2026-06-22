import type { IImageWithId } from 'src/types/image';
import type { ITags, IAboutGeneralInfo, IUpdateRestaurant } from 'src/types/about-general-info';

import { endpoints } from 'src/utils/endpoints';

import {
  getRequest,
  putRequest,
  patchRequest,
  postImageRequest,
  postImagesRequest,
  deleteImagesRequest,
} from './api-requests';

export async function fetchRestaurantData(): Promise<IAboutGeneralInfo> {
  const response = await getRequest<IAboutGeneralInfo>(endpoints.admin.restaurants.root);
  return response;
}
// ----------------------------------------------------------------------

export async function updateRestaurantData(info: IUpdateRestaurant): Promise<IUpdateRestaurant> {
  const response = await putRequest<IUpdateRestaurant, IUpdateRestaurant>(
    endpoints.admin.restaurants.root,
    info
  );
  return response;
}

// ----------------------------------------------------------------------

export const fetchRestaurantTags = async (): Promise<ITags[]> => {
  const response = await getRequest<ITags[]>(endpoints.admin.restaurants.tags);
  return response;
};
// ----------------------------------------------------------------------

export async function uploadRestaurantLogo(image: File): Promise<IImageWithId> {
  const response = await postImageRequest<IImageWithId>(
    endpoints.admin.restaurants.logo,
    'restaurant_logo',
    image
  );
  return response;
}

// ----------------------------------------------------------------------

/*  */

export async function uploadRestaurantImages(images: File[]): Promise<IAboutGeneralInfo> {
  const response = await postImagesRequest<IAboutGeneralInfo>(
    endpoints.admin.restaurants.images,
    'restaurant_images',
    images
  );
  return response;
}

// ----------------------------------------------------------------------

export async function deleteImagesRestaurant(removedFiles: IImageWithId[]): Promise<string> {
  const response = await deleteImagesRequest(
    endpoints.admin.restaurants.imagesDelete,
    removedFiles
  );

  return response;
}

// ----------------------------------------------------------------------

export async function toggleRestaurantBlackout(data: boolean): Promise<IAboutGeneralInfo> {
  const response = await patchRequest<IAboutGeneralInfo, { workingInBlackout: boolean }>(
    endpoints.admin.restaurants.workingInBlackout,
    { workingInBlackout: data }
  );
  return response;
}
