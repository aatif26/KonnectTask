import { Camera, CameraPermissionStatus } from 'react-native-vision-camera';
import { Linking, Platform } from 'react-native';
import notifee, { AuthorizationStatus } from '@notifee/react-native';
import { useCallback, useEffect, useState } from 'react';

export const useAppPermissions = () => {
  const [cameraPermission, setCameraPermission] = useState<CameraPermissionStatus>('not-determined');
  const [microphonePermission, setMicrophonePermission] = useState<CameraPermissionStatus>('not-determined');
  const [notificationPermission, setNotificationPermission] = useState<AuthorizationStatus>(AuthorizationStatus.NOT_DETERMINED);

  const checkPermissions = useCallback(async () => {
    // Check Media Permissions
    const camStatus = await Camera.getCameraPermissionStatus();
    const micStatus = await Camera.getMicrophonePermissionStatus();
    
    // Check Notification Permissions
    const settings = await notifee.getNotificationSettings();
    
    setCameraPermission(camStatus);
    setMicrophonePermission(micStatus);
    setNotificationPermission(settings.authorizationStatus);
  }, []);

  const requestPermissions = async () => {
    // Request Camera & Mic
    const cam = await Camera.requestCameraPermission();
    const mic = await Camera.requestMicrophonePermission();
    
    // Request Notifications
    const notificationSettings = await notifee.requestPermission();

    setCameraPermission(cam);
    setMicrophonePermission(mic);
    setNotificationPermission(notificationSettings.authorizationStatus);
  };

  const openSettings = () => Linking.openSettings();

  useEffect(() => {
    checkPermissions();
  }, [checkPermissions]);

  const hasPermissions = 
    cameraPermission === 'granted' && 
    microphonePermission === 'granted' && 
    notificationPermission >= AuthorizationStatus.AUTHORIZED;

  return { 
    cameraPermission, 
    microphonePermission, 
    notificationPermission,
    requestPermissions, 
    openSettings,
    hasPermissions
  };
};