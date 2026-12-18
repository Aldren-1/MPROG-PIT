import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { cancelSessionReminder, scheduleSessionReminder } from '@/services/device';
import type { TutorSession } from '@/types/tutoring';
import { alertPermissionProblem } from '@/utils/permissionAlert';

export function useSessionReminder(session: TutorSession) {
  const [reminderId, setReminderId] = useState<string | null>(null);

  const handleToggleReminder = useCallback(async () => {
    try {
      if (reminderId) {
        await cancelSessionReminder(reminderId);
        setReminderId(null);
        return;
      }

      const result = await scheduleSessionReminder(session);
      if (result.status === 'scheduled') {
        setReminderId(result.notificationId);
        return;
      }
      alertPermissionProblem('Notification', result.status);
    } catch {
      Alert.alert('Reminder failed', 'We could not update the reminder. Please try again.');
    }
  }, [reminderId, session]);

  return { hasReminder: reminderId !== null, handleToggleReminder };
}