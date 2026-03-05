import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRootStore } from '../../viewmodels/RootStore';

export default function Profile() {
  const { user, login, logout, updateProfile } = useRootStore();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');

  const handleSave = () => {
    if (!user) {
      login(name || 'Usuario', email || 'user@example.com');
    } else {
      updateProfile(name, email);
    }
  };

  const insets = useSafeAreaInsets();

  return (
     <ScrollView style={styles.container} contentContainerStyle={{ paddingHorizontal: '4%', paddingTop: 16 + insets.top, paddingBottom: 110 }}>
      <Text style={styles.heading}>Perfil</Text>
      <Text>Nombre</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Nombre" />
      <Text>Correo</Text>
      <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="email@example.com" keyboardType="email-address" />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>{user ? 'Guardar cambios' : 'Crear cuenta / Login'}</Text>
      </TouchableOpacity>

      {user && (
        <TouchableOpacity style={[styles.button, { backgroundColor: '#ddd', marginTop: 8 }]} onPress={logout}>
          <Text style={{ color: '#000' }}>Cerrar sesión</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: '#f5f5f5', flex: 1 },
  heading: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 10 },
  button: { backgroundColor: '#1976d2', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' }
});
