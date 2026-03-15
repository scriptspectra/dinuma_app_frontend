import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';

/**
 * This screen is the OAuth callback landing page.
 * 
 * After the user authenticates with Google, Clerk redirects back to:
 *   exp://<host>/--/oauth-native-callback?created_session_id=...
 * 
 * Calling `maybeCompleteAuthSession()` here completes the OAuth handshake,
 * which resolves the `startOAuthFlow()` promise in sign-in.tsx / sign-up.tsx.
 * The _layout.tsx guard then detects `isSignedIn` flipping to true and
 * navigates the user to the dashboard.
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
