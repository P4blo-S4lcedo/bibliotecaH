import {
  ActivityIndicator,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type User = {
  id: string;
  name: string;
  email: string;
};

type Props = {
  insetsTop: number;
  user: User | null;
  name: string;
  email: string;
  password: string;
  editing: boolean;
  loading: boolean;
  success: string;
  onNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onStartEditing: () => void;
  onSave: () => Promise<void>;
  onCancel: () => void;
  onLogout: () => void;
};

export default function ProfileScreen({
  insetsTop,
  user,
  name,
  email,
  password,
  editing,
  loading,
  success,
  onNameChange,
  onEmailChange,
  onPasswordChange,
  onStartEditing,
  onSave,
  onCancel,
  onLogout,
}: Props) {
  return (
    <ScrollView
      className="flex-1 bg-slate-50"
      contentContainerStyle={{
        paddingHorizontal: '4%',
        paddingTop: 16 + insetsTop,
        paddingBottom: 110,
      }}
    >
      <Text className="mb-6 text-2xl font-bold text-slate-900">Perfil</Text>

      {success !== '' && (
        <Text className="mb-4 text-center text-sm font-medium text-emerald-700">
          {success}
        </Text>
      )}

      <View className="mx-auto w-full max-w-3xl mb-6 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
        <View className="mb-5">
          <Text className="text-sm font-medium text-slate-600">Nombre</Text>
          {editing ? (
            <TextInput
              value={name}
              onChangeText={onNameChange}
              className="mt-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 shadow-sm"
            />
          ) : (
            <Text className="mt-2 text-lg text-slate-900">{user?.name}</Text>
          )}
        </View>

        <View className="mb-5">
          <Text className="text-sm font-medium text-slate-600">Correo</Text>
          {editing ? (
            <TextInput
              value={email}
              onChangeText={onEmailChange}
              className="mt-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 shadow-sm"
            />
          ) : (
            <Text className="mt-2 text-lg text-slate-900">{user?.email}</Text>
          )}
        </View>

        {editing && (
          <View>
            <Text className="text-sm font-medium text-slate-600">Contraseña</Text>
            <TextInput
              placeholder="Dejar vacío si no cambias"
              secureTextEntry
              value={password}
              onChangeText={onPasswordChange}
              className="mt-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-base text-slate-900 shadow-sm"
            />
          </View>
        )}
      </View>

      <TouchableOpacity
        onPress={editing ? onSave : onStartEditing}
        disabled={loading}
        className="mb-3 rounded-3xl bg-blue-600 px-5 py-4 items-center justify-center shadow-sm"
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text className="text-base font-semibold text-white">
            {editing ? 'Guardar cambios' : 'Editar perfil'}
          </Text>
        )}
      </TouchableOpacity>

      {editing && (
        <TouchableOpacity
          onPress={onCancel}
          className="mb-4 rounded-3xl bg-slate-100 px-5 py-4 items-center justify-center shadow-sm"
        >
          <Text className="text-base font-semibold text-slate-900">
            Cancelar
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        onPress={onLogout}
        className="rounded-3xl bg-red-100 px-5 py-4 items-center justify-center shadow-sm"
      >
        <Text className="text-base font-semibold text-red-600">
          Cerrar sesión
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
