import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  FlatList, 
  TouchableOpacity, 
  Alert,
  Platform
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

interface Cliente {
  id: string;
  nome: string;
  endereco: string;
  status: 'dia' | 'atencao' | 'atraso';
  documento: string;
  contato: string;
}

const CLIENTES_MOCK: Cliente[] = [
  { 
    id: '1', 
    nome: 'Mercadinho São João', 
    endereco: 'Beira Mar - Fortaleza', 
    status: 'dia', 
    documento: '12.345.678/0001-90',
    contato: '(85) 99123-4567'
  },
  { 
    id: '2', 
    nome: 'Padaria Boarte', 
    endereco: 'Messejana - Fortaleza', 
    status: 'dia', 
    documento: '98.765.432/0001-10',
    contato: '(85) 98877-6655'
  },
  { 
    id: '3', 
    nome: 'Salgados Da B', 
    endereco: 'Parque Santa Rosa - Fortaleza', 
    status: 'atencao', 
    documento: '45.678.901/0002-20',
    contato: '(85) 99654-3210'
  },
  { 
    id: '4', 
    nome: 'Mercado Back Bo', 
    endereco: 'Vicente Pinzon - Fortaleza', 
    status: 'atencao', 
    documento: '23.456.789/0001-30',
    contato: '(85) 98765-4321'
  },
  { 
    id: '5', 
    nome: 'Supermercado Bezerra', 
    endereco: 'Aldeota - Fortaleza', 
    status: 'atraso', 
    documento: '34.567.890/0001-40',
    contato: '(85) 99234-5678'
  },
  { 
    id: '6', 
    nome: 'Mercadinho do Povo', 
    endereco: 'Centro - Eusébio', 
    status: 'dia', 
    documento: '56.789.012/0001-50',
    contato: '(85) 98111-2222'
  }
];

export default function ClientesScreen() {
  const [search, setSearch] = useState('');
  const [clientes, setClientes] = useState<Cliente[]>(CLIENTES_MOCK);

  const handleSearch = (text: string) => {
    setSearch(text);
    if (text.trim() === '') {
      setClientes(CLIENTES_MOCK);
    } else {
      const filtered = CLIENTES_MOCK.filter(
        c => c.nome.toLowerCase().includes(text.toLowerCase()) || 
             c.endereco.toLowerCase().includes(text.toLowerCase())
      );
      setClientes(filtered);
    }
  };

  const getStatusConfig = (status: 'dia' | 'atencao' | 'atraso') => {
    switch (status) {
      case 'dia':
        return { label: 'Em Dia', color: '#2E7D32', bg: '#E8F5E9', border: '#4CAF50' };
      case 'atencao':
        return { label: 'Atenção', color: '#F57F17', bg: '#FFFDE7', border: '#FBC02D' };
      case 'atraso':
        return { label: 'Atraso', color: '#C62828', bg: '#FFEBEE', border: '#E53935' };
    }
  };

  const handleClientePress = (cliente: Cliente) => {
    const statusInfo = getStatusConfig(cliente.status);
    if (Platform.OS === 'web') {
      const choice = window.confirm(
        `${cliente.nome}\n\n` +
        `Endereço: ${cliente.endereco}\n` +
        `CNPJ: ${cliente.documento}\n` +
        `Contato: ${cliente.contato}\n` +
        `Status Financeiro: ${statusInfo.label}\n\n` +
        `Deseja iniciar um novo pedido para este cliente?`
      );
      if (choice) {
        window.alert(`Iniciando novo pedido para ${cliente.nome}`);
      }
    } else {
      Alert.alert(
        cliente.nome,
        `Endereço: ${cliente.endereco}\nCNPJ: ${cliente.documento}\nContato: ${cliente.contato}\nStatus Financeiro: ${statusInfo.label}`,
        [
          { text: 'Fechar', style: 'cancel' },
          { 
            text: 'Fazer Pedido', 
            onPress: () => Alert.alert('Novo Pedido', `Iniciando novo pedido para ${cliente.nome}`) 
          }
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header section with blue bg and curved bottom */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Clientes</Text>
        
        {/* Search bar inside header */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999999" style={styles.searchIcon} />
          <TextInput
            placeholder="Buscar cliente..."
            placeholderTextColor="#999999"
            style={styles.searchInput}
            value={search}
            onChangeText={handleSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => handleSearch('')} style={styles.clearIcon}>
              <Ionicons name="close-circle" size={18} color="#999999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Main List */}
      <FlatList
        data={clientes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const status = getStatusConfig(item.status);
          
          return (
            <TouchableOpacity 
              style={styles.card}
              onPress={() => handleClientePress(item)}
              activeOpacity={0.7}
            >
              {/* Vertical Color Indicator Bar */}
              <View style={[styles.colorIndicator, { backgroundColor: status.border }]} />

              {/* Card Body */}
              <View style={styles.cardBody}>
                <View style={styles.cardInfo}>
                  <Text style={styles.clientName}>{item.nome}</Text>
                  
                  {/* Address */}
                  <View style={styles.addressRow}>
                    <Ionicons name="location-outline" size={14} color="#666666" style={styles.locationIcon} />
                    <Text style={styles.clientAddress}>{item.endereco}</Text>
                  </View>

                  {/* Status Badge */}
                  <View style={[styles.statusBadge, { backgroundColor: status.bg, borderColor: status.border }]}>
                    <View style={[styles.statusDot, { backgroundColor: status.color }]} />
                    <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
                  </View>
                </View>

                {/* Right Arrow Chevron */}
                <Ionicons name="chevron-forward" size={20} color="#A0A0A0" />
              </View>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={48} color="#A0A0A0" />
            <Text style={styles.emptyText}>Nenhum cliente encontrado.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    backgroundColor: '#0048C6',
    paddingTop: 65,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#0048C6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    textAlign: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 16,
    height: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#333333',
    fontSize: 14,
    height: '100%',
  },
  clearIcon: {
    padding: 4,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 14,
    flexDirection: 'row',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  colorIndicator: {
    width: 6,
    height: '100%',
  },
  cardBody: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  cardInfo: {
    flex: 1,
    gap: 6,
  },
  clientName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIcon: {
    marginRight: 4,
  },
  clientAddress: {
    fontSize: 12,
    color: '#666666',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    color: '#888888',
  },
});
