import notifee, { AndroidCategory, AndroidImportance, AndroidLaunchActivityFlag } from '@notifee/react-native';

export const triggerIncomingCall = async () => {
  // Create a high-priority channel for Android
  const channelId = await notifee.createChannel({
    id: 'incoming-calls',
    name: 'Incoming Calls',
    importance: AndroidImportance.HIGH,
    vibration: true,
    fullScreenIntent: true, // Critical for VoIP style
  });

  await notifee.displayNotification({
    title: 'Incoming Video Call',
    body: 'John Doe is calling...',
    android: {
      channelId,
      category: AndroidCategory.CALL,
      importance: AndroidImportance.HIGH,
      ongoing: true, // Prevents swipe-to-dismiss
      pressAction: { id: 'default', launchActivity: 'default' },
      actions: [
        { title: 'Accept', pressAction: { id: 'accept', launchActivity: 'default' } },
        { title: 'Decline', pressAction: { id: 'decline' } },
      ],
    },
    ios: {
      critical: true,
      criticalVolume: 1.0,
      foregroundPresentationOptions: { badge: true, sound: true, banner: true, list: true },
    },
  });
};