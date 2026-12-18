import { useCallback } from 'react';
import { Alert } from 'react-native';

import { chooseProfilePhoto, takeProfilePhoto, type PhotoResult } from '@/services/device';
import { useProfileStore } from '@/store/useProfileStore';
import { alertPermissionProblem } from '@/utils/permissionAlert';

export function useProfilePhoto() {
  const photoUri = useProfileStore((state) => state.photoUri);
  const setPhotoUri = useProfileStore((state) => state.setPhotoUri);

  const applyPhotoResult = useCallback(
    (result: PhotoResult) => {
      if (result.status === 'picked') {
        setPhotoUri(result.uri);
        return;
      }
      if (result.status === 'denied' || result.status === 'blocked') {
        alertPermissionProblem('Camera', result.status);
      }
    },
    [setPhotoUri],
  );

  const handleChoosePhoto = useCallback(async () => {
    try {
      applyPhotoResult(await chooseProfilePhoto());
    } catch {
      Alert.alert('Photo failed', 'We could not open your photo library.');
    }
  }, [applyPhotoResult]);

  const handleTakePhoto = useCallback(async () => {
    try {
      applyPhotoResult(await takeProfilePhoto());
    } catch {
      Alert.alert('Photo failed', 'We could not open the camera.');
    }
  }, [applyPhotoResult]);

  return { photoUri, handleChoosePhoto, handleTakePhoto };
}