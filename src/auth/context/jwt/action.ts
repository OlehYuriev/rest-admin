import type { AxiosResponse } from 'axios';

import { v4 as uuidv4 } from 'uuid';

import { setStorage } from 'src/hooks/use-local-storage';

import { $api } from 'src/utils/axios';
import { setCookie } from 'src/utils/cookie';
import { endpoints } from 'src/utils/endpoints';
import { removeStorageAndCookie } from 'src/utils/remove-storage-and-cookie';

import { STORAGE_ACCESS_TOKEN } from './constant';
// ----------------------------------------------------------------------

export type SignInParams = {
  email: string;
  password: string;
};
export type admin = {
  id: string;
  name: string;
  role: string;
};
export type AuthResponse = {
  tokens: {
    accessToken: 'string';
    accessTokenExpires: 'string';
    refreshToken: 'string';
    refreshTokenExpires: 'string';
  };
  admin: admin;
};
export type SignUpParams = {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
};

/** **************************************
 * Sign in
 *************************************** */
export const login = async ({
  email,
  password,
}: SignInParams): Promise<AxiosResponse<AuthResponse>> => {
  const deviceId = uuidv4();

  const params = { email, password, deviceId };

  return $api.post<AuthResponse>(endpoints.auth.signIn, params);
};

export const signInWithPassword = async ({ email, password }: SignInParams) => {
  try {
    const response = await login({ email, password });

    setStorage(STORAGE_ACCESS_TOKEN, response.data.tokens.accessToken);
    setCookie(
      'refreshToken',
      response.data.tokens.refreshToken,
      response.data.tokens.refreshTokenExpires
    );
  } catch (error) {
    console.error('Error during sign in:', error.response ? error.response.data : error.message);

    throw error.message;
  }
};

/** **************************************
 * Sign out
 *************************************** */
export const signOut = async (): Promise<void> => {
  try {
    await $api.post(endpoints.auth.logout, {});

    removeStorageAndCookie(STORAGE_ACCESS_TOKEN);
  } catch (error) {
    console.error('Error during sign out:', error);
    throw error;
  }
};
