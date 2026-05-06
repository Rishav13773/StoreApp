import {
  clearTokens,
  fakeRefreshToken,
  isAccessTokenExpired,
} from './fakeAuth';

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
});

API.interceptors.request.use(async config => {
  const expired = await isAccessTokenExpired();

  if (expired) {
    try {
      const newToken = await fakeRefreshToken();
      config.headers.Authorization = `Bearer ${newToken}`;
      return config;
    } catch (e) {
      // Refresh token also expired — force logout
      await clearTokens();
      return Promise.reject({ isSessionExpired: true });
    }
  }

  const token = await AsyncStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  res => res,
  async error => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const newToken = await fakeRefreshToken();
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return API(originalRequest);
      } catch (e) {
        await clearTokens();
        return Promise.reject({ isSessionExpired: true });
      }
    }

    return Promise.reject(error);
  },
);

export default API;
