import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React, { useState } from 'react';
import { Alert, Button, StyleSheet, TextInput } from 'react-native';

interface RegisterProps {
  onRegisterSuccess?: () => void;
  onCancel?: () => void;
}

const Register: React.FC<RegisterProps> = ({ onRegisterSuccess, onCancel }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState<'owner' | 'tenant'>('tenant');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    try {
      const response = await fetch('/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, type }),
      });
      const data = await response.json();
      if (response.ok) {
        Alert.alert('Registration Successful', 'You can now login.');
        onRegisterSuccess && onRegisterSuccess();
      } else {
        Alert.alert('Registration Failed', data.message || 'Please check your details.');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>Register</ThemedText>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <ThemedView style={styles.typeContainer}>
        <Button
          title="Owner"
          onPress={() => setType('owner')}
          color={type === 'owner' ? '#007AFF' : '#ccc'}
        />
        <Button
          title="Tenant"
          onPress={() => setType('tenant')}
          color={type === 'tenant' ? '#007AFF' : '#ccc'}
        />
      </ThemedView>
      <Button title={loading ? 'Registering...' : 'Register'} onPress={handleRegister} disabled={loading} />
      <ThemedView style={{ height: 12 }} />
      <Button title="Cancel" color="#888" onPress={onCancel} />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: '#ef69d2ff',
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  typeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 24,
  },
});

export default Register;
