import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import { REMINDER_DELAY_SECONDS } from '@/constants/tutoring';
import type { TutorSession } from '@/types/tutoring';
import type { Coordinates } from '@/utils/distance';
import { formatSchedule } from '@/utils/formatSchedule';

export type PermissionOutcome = 'granted' | 'denied' | 'blocked';

type PermissionSnapshot = { granted: boolean; canAskAgain: boolean };

type PermissionApi = {
  read: () => Promise<PermissionSnapshot>;
  request: () => Promise<PermissionSnapshot>;
};

export type PhotoResult =
  | { status: 'picked'; uri: string }
  | { status: 'canceled' }
  | { status: 'denied' }
  | { status: 'blocked' };

export type PositionResult =
  | { status: 'ok'; coordinates: Coordinates }
  | { status: 'denied' }
  | { status: 'blocked' }
  | { status: 'unavailable' };

export type ReminderResult =
  | { status: 'scheduled'; notificationId: string }
  | { status: 'denied' }
  | { status: 'blocked' };

const REMINDER_CHANNEL_ID = 'session-reminders';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

async function ensurePermission(permissionApi: PermissionApi): Promise<PermissionOutcome> {
  const current = await permissionApi.read();
  if (current.granted) return 'granted';
  if (!current.canAskAgain) return 'blocked';

  const requested = await permissionApi.request();
  if (requested.granted) return 'granted';
  return requested.canAskAgain ? 'denied' : 'blocked';
}

const cameraPermission: PermissionApi = {
  read: () => ImagePicker.getCameraPermissionsAsync(),
  request: () => ImagePicker.requestCameraPermissionsAsync(),
};

const locationPermission: PermissionApi = {
  read: () => Location.getForegroundPermissionsAsync(),
  request: () => Location.requestForegroundPermissionsAsync(),
};

const notificationPermission: PermissionApi = {
  read: () => Notifications.getPermissionsAsync(),
  request: () => Notifications.requestPermissionsAsync(),
};

const squarePhotoOptions: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [1, 1],
  quality: 0.7,
};

function toPhotoResult(pickerResult: ImagePicker.ImagePickerResult): PhotoResult {
  if (pickerResult.canceled) return { status: 'canceled' };
  return { status: 'picked', uri: pickerResult.assets[0].uri };
}

export async function chooseProfilePhoto(): Promise<PhotoResult> {
  const pickerResult = await ImagePicker.launchImageLibraryAsync(squarePhotoOptions);
  return toPhotoResult(pickerResult);
}

export async function takeProfilePhoto(): Promise<PhotoResult> {
  const permission = await ensurePermission(cameraPermission);
  if (permission !== 'granted') return { status: permission };

  const pickerResult = await ImagePicker.launchCameraAsync(squarePhotoOptions);
  return toPhotoResult(pickerResult);
}

export async function readCurrentPosition(): Promise<PositionResult> {
  const permission = await ensurePermission(locationPermission);
  if (permission !== 'granted') return { status: permission };

  try {
    const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    return {
      status: 'ok',
      coordinates: { latitude: position.coords.latitude, longitude: position.coords.longitude },
    };
  } catch {
    return { status: 'unavailable' };
  }
}

export async function scheduleSessionReminder(session: TutorSession): Promise<ReminderResult> {
  const permission = await ensurePermission(notificationPermission);
  if (permission !== 'granted') return { status: permission };

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
      name: 'Session reminders',
      importance: Notifications.AndroidImportance.HIGH,
    });
  }

  const notificationId = await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Tutoring session reminder',
      body: `${session.subject} · ${formatSchedule(session)} · ${session.room}`,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: REMINDER_DELAY_SECONDS,
      channelId: REMINDER_CHANNEL_ID,
    },
  });

  return { status: 'scheduled', notificationId };
}

export async function cancelSessionReminder(notificationId: string): Promise<void> {
  await Notifications.cancelScheduledNotificationAsync(notificationId);
}