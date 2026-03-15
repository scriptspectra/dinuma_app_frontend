import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';

/**
 * This screen catches the OAuth callback after Google Sign-In.
 *
 * Clerk redirects back to the app using the redirectUrl we pass
 * to startOAuthFlow() — which we set to Linking.createURL('/oauth-native-callback').
 *
 * Calling maybeCompleteAuthSession() here resolves the startOAuthFlow() Promise
 * in sign-in.tsx / sign-up.tsx, allowing us to call setActive() and log in.
 */
export default function OAuthNativeCallback() {
  useEffect(() => {
    WebBrowser.maybeCompleteAuthSession();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0F172A' }}>
      <ActivityIndicator size="large" color="#10B981" />
    </View>
  );
}
