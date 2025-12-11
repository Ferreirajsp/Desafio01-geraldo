import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  FlatList,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import axios from 'axios';

// 1. Interface atualizada para incluir o userId
interface Post {
  userId: number; // Adicionado para refletir a estrutura completa da API
  id: number;
  title: string;
  body: string;
}

const App = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  // 2. Novo estado para gerenciar erros
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get<Post[]>(
          'https://jsonplaceholder.typicode.com/posts'
        );
        setPosts(response.data);
        setError(null); // Limpa qualquer erro anterior em caso de sucesso
      } catch (e) {
        console.error('Erro ao buscar posts:', e);
        // Informa ao usuário que houve falha
        setError('Não foi possível carregar os dados. Verifique sua conexão.'); 
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Exibe o indicador de carregamento
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Carregando dados...</Text>
      </View>
    );
  }

  // 3. Exibe a mensagem de erro se a busca falhar
  if (error) {
    return (
      <View style={styles.loader}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  // Exibe a lista (FlatList)
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body}>{item.body}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
    padding: 10,
  },
  card: {
    backgroundColor: '#FFF',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#333',
  },
  body: {
    fontSize: 14,
    color: '#555',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F2F2',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  // Novo estilo para a mensagem de erro
  errorText: {
    fontSize: 18,
    color: '#D9534F', // Vermelho para indicar erro
    textAlign: 'center',
    marginHorizontal: 20,
  },
});

export default App;