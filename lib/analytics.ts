// lib/analytics.ts
import Constants from 'expo-constants';

export type AnalyticsEvent = {
  name: string;
  timestamp?: number;
  payload?: Record<string, any>;
};

export const sendEvent = async ({ name, payload, timestamp }: AnalyticsEvent) => {
  const API_URL = Constants.expoConfig?.extra?.API_URL;

  if (!API_URL) {
    console.warn('⚠️ API_URL is not defined in expo constants.');
    return;
  }

  try {
    const body = {
      name,
      payload,
      timestamp: timestamp ?? Date.now(),
    };

    const response = await fetch(`${API_URL}/analytics`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      console.error(`❌ Analytics request failed: ${response.statusText}`);
    } else {
      console.log(`📡 Sent analytics event: ${name}`);
    }
  } catch (err) {
    console.error('❌ Failed to send analytics event', err);
  }
};
