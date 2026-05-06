import AsyncStorage from '@react-native-async-storage/async-storage';

const ACCESS_TOKEN_TTL = 60 * 1000; // 1 minute
const REFRESH_TOKEN_TTL = 7 * 24 * 60 * 60 * 1000; // 7 days

const generateToken = (prefix = 'tok') => {
  const rand = Math.random().toString(36).substring(2);
  const time = Date.now().toString(36);
  return `${prefix}_${rand}${time}`;
};

export const fakeLogin = async (username, password) => {
  if (!username?.trim() || !password?.trim()) {
    throw new Error('Username and password are required');
  }

  const accessToken = generateToken('access');
  const refreshToken = generateToken('refresh');
  const accessExpiry = Date.now() + ACCESS_TOKEN_TTL;
  const refreshExpiry = Date.now() + REFRESH_TOKEN_TTL;

  await AsyncStorage.multiSet([
    ['accessToken', accessToken],
    ['refreshToken', refreshToken],
    ['accessTokenExpiry', String(accessExpiry)],
    ['refreshTokenExpiry', String(refreshExpiry)],
    ['username', username],
  ]);

  return { accessToken, refreshToken };
};

export const fakeRefreshToken = async () => {
  const refreshToken = await AsyncStorage.getItem('refreshToken');
  const refreshExpiry = await AsyncStorage.getItem('refreshTokenExpiry');

  if (!refreshToken) throw new Error('No refresh token');
  if (Date.now() > Number(refreshExpiry))
    throw new Error('Refresh token expired');

  // Issue a new access token
  const newAccessToken = generateToken('access');
  const newAccessExpiry = Date.now() + ACCESS_TOKEN_TTL;

  await AsyncStorage.multiSet([
    ['accessToken', newAccessToken],
    ['accessTokenExpiry', String(newAccessExpiry)],
  ]);

  return newAccessToken;
};

export const isAccessTokenExpired = async () => {
  const expiry = await AsyncStorage.getItem('accessTokenExpiry');
  if (!expiry) return true;
  return Date.now() > Number(expiry);
};

export const clearTokens = async () => {
  await AsyncStorage.multiRemove([
    'accessToken',
    'refreshToken',
    'accessTokenExpiry',
    'refreshTokenExpiry',
    'username',
  ]);
};
