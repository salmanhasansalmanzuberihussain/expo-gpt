import { Platform } from 'react-native';

const DEV_BASE = Platform.select({
  ios: 'http://localhost:8787',
  android: 'http://10.0.2.2:8787',
}) || 'http://192.168.1.50:8787';

// set this after first Vercel deploy
const PROD_DOMAIN = 'https://YOUR_VERCEL.vercel.app';

export const API_BASE = __DEV__
  ? DEV_BASE
  : (Platform.OS === 'web'
      ? (typeof window !== 'undefined' && window.location?.origin) || PROD_DOMAIN
      : PROD_DOMAIN);

export const ENDPOINTS = {
  health: `${API_BASE}/api/health`,
  chatStream: `${API_BASE}/api/chat`,
  chatJson: `${API_BASE}/api/chat-json`,
};
