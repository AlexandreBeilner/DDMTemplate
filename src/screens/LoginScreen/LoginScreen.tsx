import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { LoginForm } from '@/src/organisms/LoginForm';
import { PageTemplate } from '@/src/templates';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet } from 'react-native';

export const LoginScreen: React.FC = () => {
      const handleFormSuccess = () => {
        router.push('/(tabs)')
      };
      
    return (
        <PageTemplate
            title=""
            scrollable
            keyboardAvoiding
      >
            <ThemedView style={styles.header}>
                <ThemedText type="title">LOGIN</ThemedText>
                <ThemedText style={styles.subtitle}>
                PREENCHA AS INFORMAÇÕES DE LOGIN
                </ThemedText>
            </ThemedView>

            <LoginForm onSubmit={handleFormSuccess}/>
        </PageTemplate>
    )
}


const styles = StyleSheet.create({
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
  },
    loginButton: {
    height: 50,
    width: 100
  },
});
