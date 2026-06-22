import type { IProfile } from 'src/types/profile';

import { endpoints } from 'src/utils/endpoints';

import { getRequest, putRequest, postImageRequest } from './api-requests';

export async function fetchProfile(): Promise<IProfile> {
  const response = await getRequest<IProfile>(endpoints.profile.root);
  return response;
}

// ----------------------------------------------------------------------

export async function updateProfile(infoAdmin: Partial<IProfile>) {
  const response = await putRequest<IProfile, Partial<IProfile>>(
    endpoints.profile.adminUpdate,
    infoAdmin
  );
  return response;
}

// ----------------------------------------------------------------------

type TPasswords = {
  old_password: string;
  new_password: string;
};
export async function updateProfilePassword(passwords: TPasswords) {
  const response = await putRequest<IProfile, TPasswords>(endpoints.profile.password, passwords);
  return response;
}

// ----------------------------------------------------------------------

export async function uploadProfileImage(image: File): Promise<IProfile> {
  const response = await postImageRequest<IProfile>(endpoints.profile.photo, 'image', image);
  return response;
}
