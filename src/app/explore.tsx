
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import API_URL from '../services/api';

type Lugar = {
  id: number;
  nome: string;
  descricao: string;
  categoria: string;
  foto?: string;
  latitude?: number;
  longitude?: number;
  temperatura?: number;
  data: string;
};

const categorias = [
  'Todas',
  'Praia',
  'Natureza',
  'Restaurante',
  'Turismo',
];

export default function ExploreScreen() {
  const [lugares, setLugares] = useState<Lugar[]>([]);
  const [categoria, setCategoria] = useState('Todas');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  const buscarLugares = useCallback(async () => {
    try {
      setErro('');

      const filtro =
        categoria === 'Todas'
          ? ''
          : `?categoria=${encodeURIComponent(categoria)}`;

      const resposta = await fetch(`${API_URL}/lugares${filtro}`);

      if (!resposta.ok) {
        throw new Error('Erro ao consultar a API.');
      }

      const dados = await resposta.json();
      setLugares(dados);
    } catch {
      setErro(
        'Não foi possível carregar os lugares. Verifique sua conexão com o servidor.'
      );
    } finally {
      setCarregando(false);
    }
  }, [categoria]);

  useEffect(() => {
    setCarregando(true);
    buscarLugares();
  }, [buscarLugares]);

  const excluirLugar = (lugar: Lugar) => {
    Alert.alert(
      'Excluir lugar',
      `Deseja realmente excluir "${lugar.nome}"?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              const resposta = await fetch(
                `${API_URL}/lugares/${lugar.id}`,
                { method: 'DELETE' }
              );

              if (!resposta.ok) {
                throw new Error('Não foi possível excluir.');
              }

              setLugares((atuais) =>
                atuais.filter((item) => item.id !== lugar.id)
              );

              Alert.alert('Sucesso', 'Lugar excluído com sucesso!');
            } catch {
              Alert.alert(
                'Erro',
                'Não foi possível excluir o lugar. Tente novamente.'
              );
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.conteudo}
        refreshControl={
          <RefreshControl
            refreshing={carregando}
            onRefresh={buscarLugares}
            tintColor="#287A50"
          />
        }
      >
        <Text style={styles.titulo}>Meus lugares 📍</Text>

        <Text style={styles.subtitulo}>
          Suas viagens e experiências registradas.
        </Text>

        <Text style={styles.label}>Filtrar por categoria</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.listaFiltros}
        >
          {categorias.map((item) => (
            <Pressable
              key={item}
              onPress={() => setCategoria(item)}
              style={[
                styles.filtro,
                categoria === item && styles.filtroSelecionado,
              ]}
            >
              <Text
                style={[
                  styles.filtroTexto,
                  categoria === item && styles.filtroTextoSelecionado,
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.cabecalhoLista}>
          <Text style={styles.tituloLista}>Lugares cadastrados</Text>
          <Text style={styles.quantidade}>{lugares.length}</Text>
        </View>

        {carregando ? (
          <ActivityIndicator
            size="large"
            color="#287A50"
            style={styles.loading}
          />
        ) : erro ? (
          <View style={styles.vazio}>
            <Text style={styles.vazioEmoji}>⚠️</Text>
            <Text style={styles.vazioTexto}>{erro}</Text>

            <Pressable
              style={styles.botaoTentar}
              onPress={() => {
                setCarregando(true);
                buscarLugares();
              }}
            >
              <Text style={styles.botaoTentarTexto}>
                Tentar novamente
              </Text>
            </Pressable>
          </View>
        ) : lugares.length === 0 ? (
          <View style={styles.vazio}>
            <Text style={styles.vazioEmoji}>🗺️</Text>
            <Text style={styles.vazioTitulo}>
              Nenhum lugar encontrado
            </Text>
            <Text style={styles.vazioTexto}>
              Seus lugares cadastrados aparecerão aqui.
            </Text>
          </View>
        ) : (
          lugares.map((lugar) => (
            <View key={lugar.id} style={styles.card}>
              <View style={styles.iconeCard}>
                <Text style={styles.emoji}>📍</Text>
              </View>

              <View style={styles.informacoes}>
                <Text style={styles.nome}>{lugar.nome}</Text>

                <Text style={styles.categoriaCard}>
                  {lugar.categoria}
                </Text>

                {!!lugar.descricao && (
                  <Text style={styles.descricao}>
                    {lugar.descricao}
                  </Text>
                )}

                {lugar.temperatura != null && (
                  <Text style={styles.temperatura}>
                    🌡️ {lugar.temperatura} °C
                  </Text>
                )}
              </View>

              <Pressable
                style={styles.botaoExcluir}
                onPress={() => excluirLugar(lugar)}
                accessibilityLabel={`Excluir ${lugar.nome}`}
              >
                <Text style={styles.iconeLixeira}>🗑️</Text>
              </Pressable>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F5',
  },
  conteudo: {
    padding: 20,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#245C43',
    marginTop: 15,
  },
  subtitulo: {
    fontSize: 15,
    color: '#68776D',
    marginTop: 6,
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#365746',
    marginBottom: 10,
  },
  listaFiltros: {
    flexGrow: 0,
    marginBottom: 25,
  },
  filtro: {
    backgroundColor: '#E5EDE7',
    paddingVertical: 10,
    paddingHorizontal: 17,
    borderRadius: 22,
    marginRight: 8,
  },
  filtroSelecionado: {
    backgroundColor: '#287A50',
  },
  filtroTexto: {
    color: '#365746',
    fontWeight: '600',
  },
  filtroTextoSelecionado: {
    color: '#FFFFFF',
  },
  cabecalhoLista: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  tituloLista: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#263D30',
  },
  quantidade: {
    backgroundColor: '#DCEBE0',
    color: '#287A50',
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 15,
  },
  loading: {
    marginTop: 35,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 15,
    marginBottom: 13,
    elevation: 2,
  },
  iconeCard: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#E5F1E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },
  emoji: {
    fontSize: 23,
  },
  informacoes: {
    flex: 1,
  },
  nome: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263D30',
  },
  categoriaCard: {
    color: '#287A50',
    fontWeight: '600',
    marginTop: 5,
  },
  descricao: {
    color: '#68776D',
    marginTop: 7,
    lineHeight: 20,
  },
  temperatura: {
    color: '#68776D',
    marginTop: 7,
  },
  botaoExcluir: {
    padding: 8,
    marginLeft: 5,
    backgroundColor: '#FCE8E8',
    borderRadius: 10,
  },
  iconeLixeira: {
    fontSize: 20,
  },
  vazio: {
    alignItems: 'center',
    padding: 25,
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
  },
  vazioEmoji: {
    fontSize: 38,
    marginBottom: 12,
  },
  vazioTitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263D30',
  },
  vazioTexto: {
    color: '#68776D',
    textAlign: 'center',
    marginTop: 9,
    lineHeight: 21,
  },
  botaoTentar: {
    backgroundColor: '#287A50',
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 10,
    marginTop: 15,
  },
  botaoTentarTexto: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
