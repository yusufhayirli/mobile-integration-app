import * as Battery from 'expo-battery';
import Constants from 'expo-constants';
import * as Device from 'expo-device';
import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

export type DeviceInfo = {
  modelName: string | null;
  os: string;
  osVersion: string;
  batteryLevel: number | null;
  location?: {
    latitude: number;
    longitude: number;
  };
};

export const useDeviceInfo = (): DeviceInfo | null => {
  const [info, setInfo] = useState<DeviceInfo | null>(null);

  const API_URL = Constants.expoConfig?.extra?.API_URL;

  const sendToBackend = async (deviceInfo: DeviceInfo) => {
    try {
      await fetch(`${API_URL}/device`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(deviceInfo),
      });
      console.log('✅ Sent device info to backend');
    } catch (error) {
      console.error('❌ Failed to send device info:', error);
    }
  };

  useEffect(() => {
    const fetchInfo = async () => {
      try {
        const batteryLevel = await Battery.getBatteryLevelAsync();
        const { status } = await Location.requestForegroundPermissionsAsync();

        let locationData;
        if (status === 'granted') {
          const location = await Location.getCurrentPositionAsync({});
          locationData = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          };
        }

        const deviceInfo: DeviceInfo = {
          modelName: Device.modelName ?? null,
          os: Device.osName ?? 'Unknown',
          osVersion: Device.osVersion ?? 'Unknown',
          batteryLevel,
          location: locationData,
        };

        setInfo(deviceInfo);
        sendToBackend(deviceInfo); // ✅ Corrected placement
      } catch (err) {
        console.error('❌ Failed to fetch device info:', err);
      }
    };

    fetchInfo();
  }, []);

  return info;
};
