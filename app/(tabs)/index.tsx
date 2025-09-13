import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';


import Home from '@/components/home';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedView } from '@/components/themed-view';
import React, { useState } from 'react';

export default function HomeScreen() {
  const [screen, setScreen] = useState<'home' | 'register' | 'login'>('home');

  let content = null;
  // if (screen === 'home') {
  //   content = (
  //     <Home
  //       onRegister={() => setScreen('register')}
  //       onLogin={() => setScreen('login')}
  //     />
  //   );
  // } else if (screen === 'register') {
  //   content = (
  //     <Register 
  //       onRegisterSuccess={() => setScreen('login')}
  //       onCancel={() => setScreen('home')}
  //     />
  //   );
  // } else if (screen === 'login') {
  //   content = <LoginPage onCancel={() => setScreen('home')} />;
  // }

  <Home
        onRegister={() => setScreen('register')}
        onLogin={() => setScreen('login')}
      />

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.stepContainer}>{content}</ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
