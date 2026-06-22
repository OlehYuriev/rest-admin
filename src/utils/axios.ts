import type { refreshResponse } from 'src/types/refreshResponse';

import axios from 'axios';

import { getStorage, setStorage } from 'src/hooks/use-local-storage';

import { CONFIG } from 'src/config-global';

import { STORAGE_ACCESS_TOKEN } from 'src/auth/context/jwt/constant';

import { endpoints } from './endpoints';
import { getCookie, setCookie } from './cookie';
import { removeStorageAndCookie } from './remove-storage-and-cookie';
// ----------------------------------------------------------------------

export const $api = axios.create({
  withCredentials: true,
  baseURL: CONFIG.serverUrl,
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
});

// ----------------------------------------------------------------------

// ----------------------------------------------------------------------
$api.interceptors.request.use((config) => {
  const accessToken = getStorage(STORAGE_ACCESS_TOKEN);

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// ----------------------------------------------------------------------

$api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response && error.response.status === 401 && !originalRequest._isRetry) {
      originalRequest._isRetry = true;

      const refreshToken = getCookie('refreshToken');

      if (!refreshToken) {
        console.error('Refresh token відсутній');
        removeStorageAndCookie(STORAGE_ACCESS_TOKEN);
        return Promise.reject(error);
      }
      try {
        const response = await axios.post<refreshResponse>(
          CONFIG.serverUrl + endpoints.auth.refresh,
          {},
          {
            withCredentials: true,
            headers: {
              Accept: 'application/json',
              Authorization: `Bearer ${refreshToken}`,
            },
          }
        );

        const { accessToken } = response.data;

        setStorage(STORAGE_ACCESS_TOKEN, accessToken);

        setCookie('refreshToken', response.data.refreshToken, response.data.refreshTokenExpires);

        $api.defaults.headers.common.Authorization = `Bearer ${accessToken}`;
        return await $api.request(originalRequest);
      } catch (e) {
        if (e.response && e.response.status === 401) {
          removeStorageAndCookie(STORAGE_ACCESS_TOKEN);
          console.error('Refresh token expired, redirecting to login');
        }

        console.error('Refresh token update failed:', e);
        return Promise.reject(e);
      }
    }

    return Promise.reject(error);
  }
);
