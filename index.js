/**
 * @format
 */

import App from './App';
import { AppRegistry } from 'react-native';
import { name as appName } from './app.json';
import { triggerIncomingCall } from './src/services/NotificationService';

/**
 * [Requirement: Demonstrate handling of data-only push that wakes the app]
 * This task runs in the background when the native side sends a signal,
 * even if the React Native UI is not currently active.
 */
const BackgroundWakeTask = async (taskData) => {
  // [Requirement: Notification must trigger when app is in background]
  // This logic executes without opening the app UI first.
  if (taskData.type === 'INCOMING_CALL') {
    await triggerIncomingCall();
  }
  return Promise.resolve();
};

// Register the Headless JS task
// The name 'BackgroundWakeTask' must match the name used in your Java/Kotlin Service.
AppRegistry.registerHeadlessTask('BackgroundWakeTask', () => BackgroundWakeTask);

AppRegistry.registerComponent(appName, () => App);