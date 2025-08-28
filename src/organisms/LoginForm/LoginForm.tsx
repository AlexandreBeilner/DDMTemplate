import { ThemedView } from '@/components/ThemedView';
import { Button, Input } from '@/src/atoms';
import React, { useState } from 'react';
import { StyleSheet } from 'react-native';

export interface LoginFormProps {
  onSubmit: () => void;
  onSuccess?: () => void;
  isLoading?: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit
}) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  const handleClear = () => {
    setName('');
    setPassword('');
  };

  return (
    <ThemedView style={styles.container}>
      <Input
        label="Nome *"
        value={name}
        onChangeText={setName}
        placeholder="Ex: Digite o seu nome"
        maxLength={100}
        showCharCount
      />

      <Input
        label="Senha *"
        value={password}
        onChangeText={setPassword}
        placeholder="Digite a sua senha"
        maxLength={100}
        showCharCount
      />

      <ThemedView style={styles.actions}>
        <Button
          title="Entrar"
          variant="primary"
          onPress={onSubmit}
          style={styles.clearButton}
        />
      </ThemedView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 100, // Espaço extra para evitar sobreposição com tabs
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    marginBottom: 20, // Margem extra
  },
  clearButton: {
    flex: 1,
  },
  submitButton: {
    flex: 2,
  },
});
