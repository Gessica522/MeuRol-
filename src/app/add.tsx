
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import API_URL from '../services/api';

const categorias = ['Praia', 'Natureza', 'Restaurante', 'Turismo', 'Outro'];

export default function AddScreen() {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [categoria, setCategoria] = useState('Praia');
  const [foto, setFoto] = useState<string | null>(null);

  const [localizacao, setLocalizacao] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [salvando, setSalvando] = useState(false);

  async function enviarNotificacao(nomeLugar: string) {
    try {
      if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'Notificações',
          importance: Notifications.AndroidImportance.DEFAULT,
        });
      }

      let permissao = await Notifications.getPermissionsAsync();

      if (!permissao.granted) {
        permissao = await Notifications.requestPermissionsAsync();
      }

      if (!permissao.granted) {
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Lugar cadastrado!',
          body: `${nomeLugar} foi salvo no Meu Rolê. 🌿`,
        },
        trigger: null,
      });
    } catch (erro) {
      console.log('Não foi possível enviar a notificação:', erro);
    }
  }

  async function tirarFoto() {
    const permissao = await ImagePicker.requestCameraPermissionsAsync();

    if (!permissao.granted) {
      Alert.alert('Permissão necessária', 'Permita o acesso à câmera.');
      return;
    }

    const resultado = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!resultado.canceled) {
      setFoto(resultado.assets[0].uri);
    }
  }

  async function escolherFoto() {
    const permissao =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissao.granted) {
      Alert.alert('Permissão necessária', 'Permita o acesso à galeria.');
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.7,
    });

    if (!resultado.canceled) {
      setFoto(resultado.assets[0].uri);
    }
  }

  async function obterLocalizacao() {
    try {
      const permissao =
        await Location.requestForegroundPermissionsAsync();

      if (!permissao.granted) {
        Alert.alert(
          'Permissão necessária',
          'Permita o acesso à localização.',
        );
        return;
      }

      const posicao = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setLocalizacao({
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
      });

      Alert.alert('Sucesso!', 'Localização capturada.');
    } catch {
      Alert.alert('Erro', 'Não foi possível obter sua localização.');
    }
  }

  async function obterTemperatura(
    latitude: number,
    longitude: number,
  ): Promise<number | null> {
    try {
      const url =
        `https://api.open-meteo.com/v1/forecast` +
        `?latitude=${latitude}` +
        `&longitude=${longitude}` +
        `&current=temperature_2m` +
        `&timezone=auto`;

      const resposta = await fetch(url);

      if (!resposta.ok) {
        return null;
      }

      const dados = await resposta.json();
      const temperatura = dados.current?.temperature_2m;

      return typeof temperatura === 'number' ? temperatura : null;
    } catch {
      return null;
    }
  }

  async function salvarLugar() {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'Informe o nome do lugar.');
      return;
    }

    try {
      setSalvando(true);

      let temperatura: number | null = null;

      if (localizacao) {
        temperatura = await obterTemperatura(
          localizacao.latitude,
          localizacao.longitude,
        );
      }

      const resposta = await fetch(`${API_URL}/lugares`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome: nome.trim(),
          descricao,
          categoria,
          foto,
          latitude: localizacao?.latitude ?? null,
          longitude: localizacao?.longitude ?? null,
          temperatura,
        }),
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(resultado.erro || 'Erro ao salvar o lugar.');
      }

      const nomeSalvo = nome.trim();

      setNome('');
      setDescricao('');
      setCategoria('Praia');
      setFoto(null);
      setLocalizacao(null);

      await enviarNotificacao(nomeSalvo);

      const mensagemTemperatura =
        temperatura !== null
          ? ` Temperatura registrada: ${temperatura.toFixed(1)} °C.`
          : ' Temperatura não disponível.';

      Alert.alert(
        'Sucesso!',
        `Lugar salvo no banco de dados.${mensagemTemperatura}`,
      );
    } catch (erro) {
      Alert.alert(
        'Erro ao salvar',
        erro instanceof Error
          ? erro.message
          : 'Não foi possível conectar ao servidor.',
      );
    } finally {
      setSalvando(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Novo rolê 🌿</Text>
        <Text style={styles.subtitle}>
          Registre um lugar especial que você visitou.
        </Text>

        <Text style={styles.label}>Nome do lugar</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex.: Praia de Ajuruteua"
          placeholderTextColor="#999"
          value={nome}
          onChangeText={setNome}
        />

        <Text style={styles.label}>Categoria</Text>
        <View style={styles.categories}>
          {categorias.map((item) => (
            <Pressable
              key={item}
              onPress={() => setCategoria(item)}
              style={[
                styles.categoryButton,
                categoria === item && styles.selectedCategory,
              ]}
            >
              <Text
                style={[
                  styles.categoryText,
                  categoria === item && styles.selectedCategoryText,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Conte um pouco sobre sua experiência..."
          placeholderTextColor="#999"
          multiline
          value={descricao}
          onChangeText={setDescricao}
        />

        <Text style={styles.label}>Foto do lugar</Text>
        <View style={styles.photoArea}>
          {foto ? (
            <Image source={{ uri: foto }} style={styles.photoPreview} />
          ) : (
            <>
              <Text style={styles.photoEmoji}>📷</Text>
              <Text style={styles.photoText}>Adicione uma lembrança!</Text>
            </>
          )}

          <View style={styles.photoButtons}>
            <Pressable style={styles.secondaryButton} onPress={tirarFoto}>
              <Text style={styles.secondaryButtonText}>📸 Tirar foto</Text>
            </Pressable>

            <Pressable style={styles.secondaryButton} onPress={escolherFoto}>
              <Text style={styles.secondaryButtonText}>🖼️ Galeria</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.label}>Localização</Text>
        <Pressable
          style={styles.locationButton}
          onPress={obterLocalizacao}
        >
          <Text style={styles.locationButtonText}>
            📍 Capturar minha localização
          </Text>
        </Pressable>

        {localizacao && (
          <View style={styles.locationInfo}>
            <Text style={styles.locationText}>
              Latitude: {localizacao.latitude.toFixed(5)}
            </Text>
            <Text style={styles.locationText}>
              Longitude: {localizacao.longitude.toFixed(5)}
            </Text>
            <Text style={styles.locationText}>
              🌡️ A temperatura será consultada ao salvar.
            </Text>
          </View>
        )}

        <Pressable
          style={[styles.saveButton, salvando && styles.disabledButton]}
          onPress={salvarLugar}
          disabled={salvando}
        >
          <Text style={styles.saveButtonText}>
            {salvando ? 'Salvando...' : 'Salvar lugar'}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F5ED' },
  content: { padding: 22, paddingBottom: 40 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#285943' },
  subtitle: {
    fontSize: 15,
    color: '#718174',
    marginTop: 7,
    marginBottom: 28,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#285943',
    marginBottom: 10,
    marginTop: 18,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 16,
    fontSize: 15,
    color: '#333333',
    borderWidth: 1,
    borderColor: '#E5E5DC',
  },
  textArea: { height: 115, textAlignVertical: 'top' },
  categories: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#DCE5DC',
  },
  selectedCategory: { backgroundColor: '#285943', borderColor: '#285943' },
  categoryText: { color: '#53685A', fontSize: 13 },
  selectedCategoryText: { color: '#FFFFFF', fontWeight: 'bold' },
  photoArea: {
    backgroundColor: '#E3EDE3',
    borderRadius: 15,
    padding: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D2E0D2',
    borderStyle: 'dashed',
  },
  photoEmoji: { fontSize: 32, marginBottom: 8 },
  photoText: {
    color: '#285943',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 15,
  },
  photoPreview: {
    width: '100%',
    height: 190,
    borderRadius: 12,
    marginBottom: 15,
  },
  photoButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  secondaryButton: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
  },
  secondaryButtonText: { color: '#285943', fontWeight: 'bold' },
  locationButton: {
    backgroundColor: '#E3EDE3',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D2E0D2',
  },
  locationButtonText: { color: '#285943', fontWeight: 'bold', fontSize: 14 },
  locationInfo: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    marginTop: 10,
  },
  locationText: { color: '#53685A', fontSize: 13, marginVertical: 2 },
  saveButton: {
    backgroundColor: '#285943',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 25,
  },
  disabledButton: { opacity: 0.6 },
  saveButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 16 },
});
