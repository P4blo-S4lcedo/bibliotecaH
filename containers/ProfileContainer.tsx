import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ProfileScreen from '../components/ProfileScreen';
import { useRootStore } from './RootStore';

export default function ProfileContainer() {
  const { logout, user, updateProfile } = useRootStore();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  async function handleSave() {
    if (!name.trim() || !email.trim()) return;
    setLoading(true);

    try {
      await updateProfile(name.trim(), email.trim(), password.trim() || undefined);
      setPassword('');
      setEditing(false);
      setSuccess('Perfil actualizado correctamente');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      console.error('Error saving profile', error);
    } finally {
      setLoading(false);
    }
  }

  function handleStartEditing() {
    if (user) {
      setName(user.name);
      setEmail(user.email);
      setPassword('');
      setEditing(true);
    }
  }

  async function handleLogout() {
    await logout();
    router.replace('/login');
  }

  return (
    <ProfileScreen
      insetsTop={insets.top}
      user={user}
      name={name}
      email={email}
      password={password}
      editing={editing}
      loading={loading}
      success={success}
      onNameChange={setName}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onStartEditing={handleStartEditing}
      onSave={handleSave}
      onCancel={() => setEditing(false)}
      onLogout={handleLogout}
    />
  );
}
