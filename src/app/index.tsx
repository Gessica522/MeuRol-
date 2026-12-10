
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();

  const [lugares] = useState([
    {
      id: '1',
      nome: 'Praia dos Sonhos',
      categoria: 'Praia',
      descricao: 'Um lugar lindo para relaxar.',
    },
    {
      id: '2',
      nome: 'Parque Central',
      categoria: 'Natureza',
      descricao: 'Um passeio agradável ao ar livre.',
    },
  ]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>Meu Rolê 🌿</Text>

        <Text style={styles.subtitle}>
          Suas experiências, suas lembranças.
        </Text>

        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>Olá! 👋</Text>
          <Text style={styles.welcomeText}>
            Que tal registrar um lugar especial que você visitou?
          </Text>
        </View>

        <Pressable
          style={styles.addButton}
          onPress={() => router.push('/add')}
        >
          <Text style={styles.addButtonText}>+ Adicionar lugar</Text>
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Meus últimos rolês</Text>
          <Text style={styles.counter}>{lugares.length} lugares</Text>
        </View>

        {lugares.map((lugar) => (
          <View key={lugar.id} style={styles.card}>
            <View style={styles.cardIcon}>
              <Text style={styles.emoji}>📍</Text>
            </View>

            <View style={styles.cardInfo}>
              <Text style={styles.placeName}>{lugar.nome}</Text>
              <Text style={styles.category}>{lugar.categoria}</Text>
              <Text style={styles.description}>{lugar.descricao}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F5ED',
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#285943',
  },
  subtitle: {
    fontSize: 14,
    color: '#718174',
    marginTop: 5,
    marginBottom: 28,
  },
  welcome: {
    backgroundColor: '#E3EDE3',
    padding: 22,
    borderRadius: 18,
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#285943',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 15,
    color: '#53685A',
    lineHeight: 22,
  },
  addButton: {
    backgroundColor: '#285943',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 30,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#285943',
  },
  counter: {
    color: '#718174',
    fontSize: 13,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  cardIcon: {
    backgroundColor: '#E3EDE3',
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 23,
  },
  cardInfo: {
    flex: 1,
  },
  placeName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#285943',
  },
  category: {
    color: '#719078',
    fontSize: 13,
    marginTop: 3,
  },
  description: {
    color: '#777777',
    fontSize: 13,
    marginTop: 5,
  },
});
