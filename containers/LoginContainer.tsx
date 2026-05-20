import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import LoginScreen from '../components/LoginScreen';
import { apiLogin, apiRegister } from '../services/api';
import { saveToken } from '../services/token';
import { Href } from 'expo-router';

type LoginParams = {
  message?: string;
  redirectTo?: string;
};

export default function LoginContainer() {
  const router = useRouter();
  const { message, redirectTo } = useLocalSearchParams<LoginParams>();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showMessage, setShowMessage] = useState('');

  useEffect(() => {
    if (message) setShowMessage(String(message));
  }, [message]);

  async function handleRegister() {
    setError('');
    setShowMessage('');
    setLoading(true);

    try {
      await apiRegister(name, email, password);
      router.replace({ pathname: '/login', params: { message: 'Usuario creado correctamente' } });
    } catch (err: any) {
      setError(err?.message ?? 'Error al registrar');
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin() {
    setError('');
    setShowMessage('');
    setLoading(true);

    try {
      const token = await apiLogin(email, password);
      await saveToken(token);

      if (redirectTo) {
        router.replace(redirectTo as Href);
      } else {
        router.replace('/(tabs)');
      }
    } catch (err: any) {
      setError(err?.message ?? 'Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit() {
    if (isRegister) await handleRegister();
    else await handleLogin();
  }

  function handleToggleMode() {
    setIsRegister((current) => !current);
    setError('');
    setShowMessage('');
  }

  return (
    <LoginScreen
      name={name}
      email={email}
      password={password}
      isRegister={isRegister}
      loading={loading}
      error={error}
      showMessage={showMessage}
      onNameChange={setName}
      onEmailChange={setEmail}
      onPasswordChange={setPassword}
      onSubmit={handleSubmit}
      onToggleMode={handleToggleMode}
    />
  );
}
