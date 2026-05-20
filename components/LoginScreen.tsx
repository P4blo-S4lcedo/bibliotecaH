import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {
  name: string;
  email: string;
  password: string;
  isRegister: boolean;
  loading: boolean;
  error: string;
  showMessage: string;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: () => Promise<void>;
  onToggleMode: () => void;
};

export default function LoginScreen({
  name,
  email,
  password,
  isRegister,
  loading,
  error,
  showMessage,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  onSubmit,
  onToggleMode,
}: Props) {
  return (
    <View className="flex-1 justify-center bg-slate-50 px-4 py-10">
      <View className="mx-auto w-full max-w-md rounded-[32px] border border-slate-200 bg-white px-8 py-10 shadow-md">
        <Text className="text-3xl font-semibold text-slate-900 text-center mb-6">
          📚 {isRegister ? 'Registro' : 'Iniciar Sesión'}
        </Text>

        {showMessage !== '' && (
          <Text className="mb-4 rounded-2xl bg-emerald-50 px-3 py-2 text-center text-sm font-medium text-emerald-700">
            ✅ {showMessage}
          </Text>
        )}

        {error !== '' && (
          <Text className="mb-4 rounded-2xl bg-red-50 px-3 py-2 text-center text-sm font-medium text-red-700">
            ❌ {error}
          </Text>
        )}

        {isRegister && (
          <TextInput
            placeholder="👤 Nombre"
            value={name}
            onChangeText={onNameChange}
            className="mb-4 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 shadow-sm"
          />
        )}

        <TextInput
          placeholder="📧 Correo"
          keyboardType="email-address"
          value={email}
          onChangeText={onEmailChange}
          className="mb-4 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 shadow-sm"
        />

        <TextInput
          placeholder="🔒 Contraseña"
          secureTextEntry
          value={password}
          onChangeText={onPasswordChange}
          className="mb-6 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 shadow-sm"
        />

        <TouchableOpacity
          onPress={onSubmit}
          disabled={loading}
          className="mb-4 rounded-3xl bg-blue-600 px-5 py-4 items-center justify-center shadow-sm"
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-base font-semibold text-white">
              {isRegister ? '📝 Registrarse' : '🚀 Iniciar Sesión'}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={onToggleMode} className="py-1">
          <Text className="text-center text-sm font-medium text-blue-600">
            {isRegister
              ? '¿Ya tienes cuenta? Inicia sesión'
              : '¿No tienes cuenta? Regístrate'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
