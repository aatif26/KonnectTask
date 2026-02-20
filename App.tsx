import { AppState, AppStateStatus, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import React, { useEffect, useState } from 'react';
import notifee, { EventType } from '@notifee/react-native';

import { triggerIncomingCall } from './src/services/NotificationService';
import { useAppPermissions } from './src/hooks/useAppPermissions';

const App = () => {
  const { hasPermissions, requestPermissions, openSettings } = useAppPermissions();
  
  // Requirements: Camera tracks must stop when minimized or unmounted
  const [isActive, setIsActive] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [cameraSide, setCameraSide] = useState<'front' | 'back'>('front');
  
  const device = useCameraDevice(cameraSide);

  // 1. Handle Background/Foreground state for Camera Memory Management
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      // Set camera inactive if app goes to background to release hardware resources
      setIsActive(nextAppState === 'active');
    });

    return () => {
      subscription.remove();
      // Ensure camera is marked inactive on unmount
      setIsActive(false);
    };
  }, []);

  // 2. Handle Notification Events (Foreground & Background)
  useEffect(() => {
    // Foreground events
    const unsubscribeForeground = notifee.onForegroundEvent(({ type, detail }) => {
      if (type === EventType.ACTION_PRESS && detail.pressAction?.id === 'decline') {
        notifee.cancelNotification(detail.notification?.id || '');
      }
      if (type === EventType.ACTION_PRESS && detail.pressAction?.id === 'accept') {
        console.log('User accepted call');
        // Logic to navigate or answer goes here
      }
    });

    return () => unsubscribeForeground();
  }, []);

  if (!hasPermissions) {
    return (
      <View style={styles.center}>
        <Text style={styles.darkText}>Camera, Mic, and Notification permissions required.</Text>
        <TouchableOpacity style={styles.btn} onPress={requestPermissions}><Text style={styles.text}>Grant All</Text></TouchableOpacity>
        <TouchableOpacity style={styles.btn} onPress={openSettings}><Text style={styles.text}>Settings</Text></TouchableOpacity>
      </View>
    );
  }

  if (!device) return <View style={styles.center}><Text>No Camera Device Found</Text></View>;

  return (
    <SafeAreaView style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isActive} // Stops tracks when false
        audio={!isMuted}
      />

      <View style={styles.overlay}>
        <TouchableOpacity 
          style={styles.control} 
          onPress={() => setCameraSide(prev => prev === 'front' ? 'back' : 'front')}
        >
          <Text style={styles.text}>Flip</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.control, isMuted && { backgroundColor: 'red' }]} 
          onPress={() => setIsMuted(!isMuted)}
        >
          <Text style={styles.text}>{isMuted ? 'Unmuted' : 'Mute'}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.control, { backgroundColor: '#2e7d32' }]} 
          onPress={() => triggerIncomingCall()}
        >
          <Text style={styles.text}>Simulate Call</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  darkText: { color: '#333', textAlign: 'center', marginBottom: 10 },
  overlay: { position: 'absolute', bottom: 50, width: '100%', flexDirection: 'row', justifyContent: 'space-evenly' },
  control: { padding: 15, backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: 12, minWidth: 80, alignItems: 'center' },
  text: { color: 'white', fontWeight: 'bold' },
  btn: { marginTop: 15, paddingVertical: 12, paddingHorizontal: 30, backgroundColor: '#2196F3', borderRadius: 8 }
});

export default App;