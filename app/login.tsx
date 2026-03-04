import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useRootStore } from '../viewmodels/RootStore';

export default function Login() {
  const router = useRouter();
  const { login, user, updateProfile } = useRootStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = () => {
    if (!name || !email) return;
    // simple in-memory login/register
    if (!user && !isRegister) {
      // If no user exists and they try to login, treat as register
      login(name, email);
    } else if (user && isRegister) {
      updateProfile(name, email);
    } else {
      login(name, email);
    }
    router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{isRegister ? 'Registro' : 'Iniciar sesión'}</Text>
      <TextInput placeholder="Nombre" value={name} onChangeText={setName} style={styles.input} />
      <TextInput placeholder="Correo" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>{isRegister ? 'Registrarse' : 'Iniciar sesión'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setIsRegister((v) => !v)} style={{ marginTop: 12 }}>
        <Text style={styles.link}>{isRegister ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f2f6fb' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginBottom: 12 },
  button: { backgroundColor: '#1976d2', padding: 14, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
  link: { color: '#1976d2', textAlign: 'center' }
});
