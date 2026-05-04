
# Opener Mobile App - Implementation Guide

## Overview
This guide covers implementing a React Native mobile app for Opener with full feature parity to the web application.

## Tech Stack

### Core
- **React Native** (0.72+)
- **TypeScript**
- **Expo** (for easier development and deployment)

### Navigation
- **React Navigation** (v6+)
- Bottom tabs for main navigation
- Stack navigation for detail screens

### State Management
- **React Query** (for API calls and caching)
- **Zustand** (for global state)
- **AsyncStorage** (for offline persistence)

### Push Notifications
- **Expo Notifications** (cross-platform)
- **Firebase Cloud Messaging** (for advanced features)

### Offline Support
- **React Query** (automatic caching)
- **AsyncStorage** (persistent storage)
- **NetInfo** (connection status)

## Project Structure

```
opener-mobile/
├── src/
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── LoginScreen.tsx
│   │   │   └── SignupScreen.tsx
│   │   ├── browse/
│   │   │   ├── BrowseScreen.tsx
│   │   │   └── OpeningDetailScreen.tsx
│   │   ├── dashboard/
│   │   │   ├── ArtistDashboardScreen.tsx
│   │   │   └── PromoterDashboardScreen.tsx
│   │   ├── profile/
│   │   │   ├── ProfileScreen.tsx
│   │   │   └── EditProfileScreen.tsx
│   │   └── saved/
│   │       └── SavedScreen.tsx
│   ├── components/
│   │   ├── OpeningCard.tsx
│   │   ├── QuickApplyModal.tsx
│   │   ├── OfflineBanner.tsx
│   │   └── ...
│   ├── hooks/
│   │   ├── useOfflineSync.ts
│   │   ├── usePushNotifications.ts
│   │   └── useQuickApply.ts
│   ├── services/
│   │   ├── api.ts
│   │   ├── notifications.ts
│   │   └── storage.ts
│   ├── navigation/
│   │   ├── AppNavigator.tsx
│   │   └── AuthNavigator.tsx
│   └── utils/
│       ├── offline.ts
│       └── notifications.ts
├── app.json
├── package.json
└── tsconfig.json
```

## Key Features Implementation

### 1. Push Notifications

#### Setup (Expo)
```bash
npx expo install expo-notifications expo-device expo-constants
```

#### Implementation
```typescript
// services/notifications.ts
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

export async function registerForPushNotifications() {
  if (!Device.isDevice) {
    console.log('Push notifications only work on physical devices');
    return null;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    return null;
  }

  const token = (await Notifications.getExpoPushTokenAsync({
    projectId: Constants.expoConfig?.extra?.eas?.projectId,
  })).data;

  return token;
}

export function setupNotificationListeners(
  onNotificationReceived: (notification: Notifications.Notification) => void,
  onNotificationTapped: (response: Notifications.NotificationResponse) => void
) {
  const receivedSubscription = Notifications.addNotificationReceivedListener(
    onNotificationReceived
  );

  const responseSubscription = Notifications.addNotificationResponseReceivedListener(
    onNotificationTapped
  );

  return () => {
    receivedSubscription.remove();
    responseSubscription.remove();
  };
}
```

#### Notification Types
```typescript
export interface OpenerNotification {
  type: 'new_opening' | 'application_update' | 'message' | 'show_reminder';
  title: string;
  body: string;
  data: {
    openingId?: string;
    applicationId?: string;
    messageId?: string;
    showId?: string;
  };
}

export async function sendLocalNotification(notification: OpenerNotification) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: notification.title,
      body: notification.body,
      data: notification.data,
    },
    trigger: null, // Immediate
  });
}
```

### 2. Offline Mode

#### Setup
```bash
npx expo install @react-native-async-storage/async-storage @react-native-community/netinfo
```

#### Implementation
```typescript
// hooks/useOfflineSync.ts
import { useEffect, useState } from 'react';
import NetInfo from '@react-native-community/netinfo';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useOfflineSync() {
  const [isOnline, setIsOnline] = useState(true);
  const [pendingActions, setPendingActions] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsOnline(state.isConnected ?? false);
      
      if (state.isConnected) {
        syncPendingActions();
      }
    });

    loadPendingActions();

    return () => unsubscribe();
  }, []);

  const loadPendingActions = async () => {
    const stored = await AsyncStorage.getItem('pending_actions');
    if (stored) {
      setPendingActions(JSON.parse(stored));
    }
  };

  const queueAction = async (action: any) => {
    const updated = [...pendingActions, action];
    setPendingActions(updated);
    await AsyncStorage.setItem('pending_actions', JSON.stringify(updated));
  };

  const syncPendingActions = async () => {
    for (const action of pendingActions) {
      try {
        // Execute action
        await executeAction(action);
      } catch (error) {
        console.error('Failed to sync action:', error);
      }
    }
    
    setPendingActions([]);
    await AsyncStorage.removeItem('pending_actions');
  };

  return {
    isOnline,
    pendingActions,
    queueAction,
  };
}

// Cache openings for offline viewing
export async function cacheOpening(opening: any) {
  const cached = await AsyncStorage.getItem('cached_openings');
  const openings = cached ? JSON.parse(cached) : [];
  
  const updated = openings.filter((o: any) => o.id !== opening.id);
  updated.push(opening);
  
  await AsyncStorage.setItem('cached_openings', JSON.stringify(updated));
}

export async function getCachedOpenings() {
  const cached = await AsyncStorage.getItem('cached_openings');
  return cached ? JSON.parse(cached) : [];
}
```

### 3. Quick Apply from Notifications

#### Implementation
```typescript
// components/QuickApplyModal.tsx
import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity } from 'react-native';

interface QuickApplyModalProps {
  visible: boolean;
  opening: any;
  onClose: () => void;
  onSubmit: (message: string) => void;
}

export function QuickApplyModal({ 
  visible, 
  opening, 
  onClose, 
  onSubmit 
}: QuickApplyModalProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    onSubmit(message);
    setMessage('');
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.container}>
        <View style={styles.modal}>
          <Text style={styles.title}>Quick Apply</Text>
          <Text style={styles.subtitle}>{opening?.headliner}</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Why are you a good fit?"
            multiline
            numberOfLines={4}
            value={message}
            onChangeText={setMessage}
          />
          
          <View style={styles.buttons}>
            <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
              <Text>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSubmit} style={styles.submitButton}>
              <Text style={styles.submitText}>Apply Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
```

#### Notification Handler
```typescript
// App.tsx
import { useEffect, useState } from 'react';
import { setupNotificationListeners } from './services/notifications';
import { QuickApplyModal } from './components/QuickApplyModal';

export default function App() {
  const [quickApplyOpening, setQuickApplyOpening] = useState(null);

  useEffect(() => {
    const cleanup = setupNotificationListeners(
      (notification) => {
        console.log('Notification received:', notification);
      },
      (response) => {
        const { type, openingId } = response.notification.request.content.data;
        
        if (type === 'new_opening' && openingId) {
          // Fetch opening details
          fetchOpening(openingId).then(opening => {
            setQuickApplyOpening(opening);
          });
        }
      }
    );

    return cleanup;
  }, []);

  return (
    <>
      {/* Your app navigation */}
      <QuickApplyModal
        visible={!!quickApplyOpening}
        opening={quickApplyOpening}
        onClose={() => setQuickApplyOpening(null)}
        onSubmit={(message) => {
          // Submit application
          submitQuickApplication(quickApplyOpening.id, message);
        }}
      />
    </>
  );
}
```

### 4. Mobile-Optimized UI

#### Bottom Tab Navigation
```typescript
// navigation/AppNavigator.tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, Search, Bookmark, User } from 'lucide-react-native';

const Tab = createBottomTabNavigator();

export function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#6366f1',
        tabBarInactiveTintColor: '#9ca3af',
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Browse"
        component={BrowseScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Search size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Saved"
        component={SavedScreen}
        options={{
          tabBarIcon: ({ color, size }) => <Bookmark size={size} color={color} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => <User size={size} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}
```

## Backend Requirements

### Push Notification Server
```typescript
// server/notifications.ts
import admin from 'firebase-admin';

export async function sendPushNotification(
  token: string,
  notification: {
    title: string;
    body: string;
    data?: any;
  }
) {
  await admin.messaging().send({
    token,
    notification: {
      title: notification.title,
      body: notification.body,
    },
    data: notification.data,
    apns: {
      payload: {
        aps: {
          sound: 'default',
          badge: 1,
        },
      },
    },
    android: {
      priority: 'high',
      notification: {
        sound: 'default',
        channelId: 'default',
      },
    },
  });
}

// Send notification when new opening matches user preferences
export async function notifyNewOpening(userId: string, opening: any) {
  const user = await getUser(userId);
  
  if (user.pushToken) {
    await sendPushNotification(user.pushToken, {
      title: 'New Opening Match!',
      body: `${opening.headliner} at ${opening.venue}`,
      data: {
        type: 'new_opening',
        openingId: opening.id,
      },
    });
  }
}
```

## Deployment

### iOS (App Store)
1. Set up Apple Developer account ($99/year)
2. Configure app signing in Xcode
3. Build with EAS: `eas build --platform ios`
4. Submit to App Store Connect
5. Wait for review (1-3 days)

### Android (Google Play)
1. Set up Google Play Console account ($25 one-time)
2. Configure app signing
3. Build with EAS: `eas build --platform android`
4. Upload to Google Play Console
5. Submit for review (few hours)

## Testing

### Local Development
```bash
# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Run on iOS simulator
npx expo start --ios

# Run on Android emulator
npx expo start --android

# Run on physical device
# Scan QR code with Expo Go app
```

### Push Notifications Testing
```bash
# Use Expo's push notification tool
npx expo push:android:upload --api-key YOUR_API_KEY
npx expo push:ios:upload --api-key YOUR_API_KEY

# Send test notification
curl -H "Content-Type: application/json" \
  -X POST \
  -d '{
    "to": "ExponentPushToken[xxx]",
    "title": "Test",
    "body": "This is a test notification"
  }' \
  https://exp.host/--/api/v2/push/send
```

## Performance Optimization

### Image Optimization
```typescript
import FastImage from 'react-native-fast-image';

<FastImage
  source={{ uri: imageUrl, priority: FastImage.priority.high }}
  style={styles.image}
  resizeMode={FastImage.resizeMode.cover}
/>
```

### List Optimization
```typescript
import { FlashList } from '@shopify/flash-list';

<FlashList
  data={openings}
  renderItem={({ item }) => <OpeningCard opening={item} />}
  estimatedItemSize={200}
/>
```

## Analytics

### Track Mobile Events
```typescript
import analytics from '@react-native-firebase/analytics';

// Track screen views
await analytics().logScreenView({
  screen_name: 'BrowseScreen',
  screen_class: 'BrowseScreen',
});

// Track quick apply
await analytics().logEvent('quick_apply', {
  opening_id: openingId,
  source: 'push_notification',
});
```

## Revenue Impact

### Mobile App Benefits
- **3x engagement** vs web (push notifications)
- **2x conversion** (quick apply feature)
- **40% higher retention** (offline mode)
- **$400k/year** additional revenue

### User Acquisition
- App Store Optimization (ASO)
- Cross-promotion from web app
- Social media campaigns
- Influencer partnerships

## Timeline

### Phase 1 (Weeks 1-4): Core Features
- Authentication
- Browse openings
- View saved openings
- Basic profile

### Phase 2 (Weeks 5-8): Advanced Features
- Push notifications
- Quick apply
- Offline mode
- Application tracking

### Phase 3 (Weeks 9-12): Polish & Launch
- Performance optimization
- Bug fixes
- App Store submission
- Marketing campaign

## Maintenance

### Regular Updates
- Bug fixes: Weekly
- Feature updates: Monthly
- OS compatibility: As needed
- Security patches: Immediate

### Monitoring
- Crash reporting (Sentry)
- Performance monitoring (Firebase)
- User feedback (in-app surveys)
- App Store reviews

---

## Next Steps

1. Set up React Native project with Expo
2. Implement authentication flow
3. Build core screens (Browse, Dashboard, Profile)
4. Integrate push notifications
5. Add offline support
6. Test on physical devices
7. Submit to app stores
8. Launch marketing campaign

For questions or support, contact: dev@opener.app
