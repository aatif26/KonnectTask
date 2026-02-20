**React Native VoIP-Style Camera App**

Single-screen React Native application demonstrating
real-time camera streaming, granular permission handling, and persistent
VoIP-style notifications using Notifee and WebRTC.

**🚀 Setup Instructions**

**1. Installation**

Clone the repository and install the necessary dependencies.

Bash

\# Install dependencies

npm install

\# Install iOS pods

cd ios && pod install && cd ..

**2. Android Configuration**

To enable high-priority notifications that wake the device and access
hardware:

**File:** android/app/src/main/AndroidManifest.xml Add these permissions
inside the \<manifest\> tag:

XML

\<uses-permission android:name=\"android.permission.CAMERA\" /\>

\<uses-permission android:name=\"android.permission.RECORD_AUDIO\" /\>

\<uses-permission
android:name=\"android.permission.MODIFY_AUDIO_SETTINGS\" /\>

\<uses-permission android:name=\"android.permission.VIBRATE\" /\>

\<uses-permission
android:name=\"android.permission.USE_FULL_SCREEN_INTENT\" /\>

\<uses-permission android:name=\"android.permission.FOREGROUND_SERVICE\"
/\>

**3. iOS Configuration**

To support camera usage and background notification delivery:

**File:** ios/\[ProjectName\]/Info.plist Add the following keys to
describe usage and enable background modes:

XML

\<key\>NSCameraUsageDescription\</key\>

\<string\>This app requires camera access for video calling.\</string\>

\<key\>NSMicrophoneUsageDescription\</key\>

\<string\>This app requires microphone access for audio
calling.\</string\>

\<key\>UIBackgroundModes\</key\>

\<array\>

\<string\>fetch\</string\>

\<string\>remote-notification\</string\>

\<string\>voip\</string\>

\</array\>

**File:** ios/Podfile Ensure the permission handlers are linked:

Ruby

target \'YourAppName\' do

permissions_path = \'../node_modules/react-native-permissions/ios\'

pod \'Permission-Camera\', :path =\> \"#{permissions_path}/Camera\"

pod \'Permission-Microphone\', :path =\>
\"#{permissions_path}/Microphone\"

end

*Run pod install again after updating.*

**🛠️ Technical Architecture**

**Permission Handling (**useAppPermissions**)**

-   Utilizes react-native-permissions for a unified API across
    platforms.

-   Handles **Permanently Denied** states by redirecting users to System
    Settings via Linking.

-   Ensures the app does not crash if a user revokes access mid-session.

**Camera & Stream Management**

-   **WebRTC Integration:** Uses react-native-webrtc for native-speed
    video rendering.

-   **Memory Safety:** Automatically stops all media tracks
    (track.stop()) on component unmount to release hardware locks.

-   **Controls:** Dedicated UI for toggling camera tracks and muting the
    microphone.

**VoIP Notifications (**Notifee**)**

-   **Android:** Uses a \"High Importance\" channel with
    fullScreenIntent to bypass the lock screen.

-   **Actions:** Includes Accept (brings app to foreground) and Decline
    (dismisses notification) buttons.

-   **Background Wake:** Demonstrates how data-only pushes (FCM) trigger
    local high-priority notifications even when the app is minimized.

**🧪 Testing the App**

1.  **Grant Permissions:** On launch, the app will request Camera and
    Mic access.

2.  **Start Stream:** The local camera preview will render in the
    RTCView.

3.  **Simulate Call:**

    -   Minimize the app.

    -   Trigger the triggerIncomingCall() function (via a timer or
        background message).

    -   The \"Incoming Call\" notification will appear with action
        buttons.

4.  **Accept/Decline:** Clicking \"Accept\" will bring the app to the
    foreground immediately.

**⚠️ Important Notes**

-   **Hardware:** Camera features must be tested on a **physical
    device** (iOS Simulators do not support camera streams).

-   **iOS Critical Alerts:** For actual \"Critical Alerts\" (which
    bypass Do Not Disturb), your Apple Developer account must have the
    specific entitlement approved by Apple.
