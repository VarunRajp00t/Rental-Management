import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React from 'react';
import { Button, StyleSheet } from 'react-native';

interface HomeProps {
  onRegister?: () => void;
  onLogin?: () => void;
}

const Home: React.FC<HomeProps> = ({ onRegister, onLogin }) => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.welcome}>Welcome to Rental Application Management</ThemedText>
      <ThemedText style={styles.description}>
        Manage your rental properties, tenants, and payments with ease. Please register a new account or login to continue.
      </ThemedText>
      <ThemedView style={styles.buttonContainer}>
        <Button title="Register User" onPress={onRegister} />
      </ThemedView>
      <ThemedView style={styles.buttonContainer}>
        <Button title="Login with Existing Account" onPress={onLogin} />
      </ThemedView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  welcome: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 32,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 16,
  },
});

export default Home;
