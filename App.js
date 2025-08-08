import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
import { auth } from './firebaseConfig';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { LoginManager, AccessToken } from 'react-native-fbsdk-next';
import { FacebookAuthProvider, GoogleAuthProvider, signInWithCredential } from 'firebase/auth';

GoogleSignin.configure();

export default function App() {
  const onGoogleButtonPress = async () => {
    const { idToken } = await GoogleSignin.signIn();
    const googleCredential = GoogleAuthProvider.credential(idToken);
    await signInWithCredential(auth, googleCredential);
  };

  const onFacebookButtonPress = async () => {
    const result = await LoginManager.logInWithPermissions(['public_profile', 'email']);
    if (result.isCancelled) {
      throw 'User cancelled the login process';
    }
    const data = await AccessToken.getCurrentAccessToken();
    if (!data) {
      throw 'Something went wrong obtaining access token';
    }
    const facebookCredential = FacebookAuthProvider.credential(data.accessToken);
    await signInWithCredential(auth, facebookCredential);
  };

  return (
    <View style={styles.container}>
      <Button title="Login with Google" onPress={onGoogleButtonPress} />
      <Button title="Login with Facebook" onPress={onFacebookButtonPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
});
