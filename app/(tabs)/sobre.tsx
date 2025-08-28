import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useState } from 'react';
import { Linking, StyleSheet } from 'react-native';

export default function AboutScreen() {
  const [taps, setTaps] = useState(0);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">📌 Sobre o Aplicativo</ThemedText>

      <ThemedText type="subtitle">DDM Template App</ThemedText>
      <ThemedText>Versão: 1.0.0</ThemedText>

      <ThemedText style={styles.sectionTitle}>👥 Desenvolvedores</ThemedText>
      <ThemedText>- Jorge Gabriel</ThemedText>
      <ThemedText>- Alexandre</ThemedText>
      <ThemedText>- Gabriel Marino</ThemedText>

      <ThemedText style={styles.sectionTitle}>🎯 Objetivo</ThemedText>
      <ThemedText>
        Este aplicativo foi desenvolvido como parte da disciplina de Desevolvimento Mobile.
      </ThemedText>

      <ThemedText style={styles.sectionTitle}>🔗 Links úteis</ThemedText>
      <ThemedText 
        style={styles.link} 
        onPress={() => Linking.openURL('https://github.com/AlexandreBeilner/DDMTemplate')}>
        GitHub do Projeto
      </ThemedText>

      {/* Easter Egg escondido */}
      <ThemedText style={styles.easterEgg} onPress={() => setTaps(taps + 1)}>
        Toque aqui várias vezes...
      </ThemedText>

      {taps >= 5 && (
        <ThemedText type="subtitle" style={styles.secret}>
          Melhor aula da sexta fase🚀
        </ThemedText>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
  },
  sectionTitle: {
    marginTop: 15,
    fontWeight: 'bold',
  },
  link: {
    color: '#4fd1c5',
    textDecorationLine: 'underline',
  },
  easterEgg: {
    marginTop: 30,
    textAlign: 'center',
    color: '#888',
  },
  secret: {
    marginTop: 15,
    textAlign: 'center',
    color: '#ffb347',
  },
});
