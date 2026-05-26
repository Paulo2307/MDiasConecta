import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Alert,
  Dimensions,
  Platform
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

interface Pedido {
  id: string;
  cliente: string;
  data: string;
  statusAtual: 'confirmado' | 'separacao' | 'transito' | 'entregue';
  valor: number;
  itens: string;
  previsao: string;
  endereco: string;
}

const PEDIDOS_ATIVOS: Pedido[] = [
  {
    id: 'A102',
    cliente: 'Mercadinho São João',
    data: '26/05/2026',
    statusAtual: 'separacao',
    valor: 450.80,
    itens: '10x Richester Amori, 5x Cream Cracker',
    previsao: 'Hoje às 16:30',
    endereco: 'Rua Beira Mar, 1200 - Fortaleza'
  }
];

const PEDIDOS_HISTORICO: Pedido[] = [
  {
    id: 'A099',
    cliente: 'Padaria Boarte',
    data: '24/05/2026',
    statusAtual: 'entregue',
    valor: 280.00,
    itens: '8x Piraquê Wafer, 3x Cookies Gotas',
    previsao: 'Entregue em 24/05',
    endereco: 'Av. Washington Soares, 350 - Fortaleza'
  },
  {
    id: 'A095',
    cliente: 'Mercado Back Bo',
    data: '21/05/2026',
    statusAtual: 'entregue',
    valor: 640.50,
    itens: '15x Vitarella Cream Cracker, 12x Richester Escurito',
    previsao: 'Entregue em 21/05',
    endereco: 'Rua Vicente Pinzon, 45 - Fortaleza'
  }
];

export default function EntregasScreen() {
  const [pedidos, setPedidos] = useState<Pedido[]>(PEDIDOS_ATIVOS);

  const getStepStatus = (current: string, step: string) => {
    const order = ['confirmado', 'separacao', 'transito', 'entregue'];
    const currentIndex = order.indexOf(current);
    const stepIndex = order.indexOf(step);

    if (stepIndex < currentIndex) {
      return 'completed';
    } else if (stepIndex === currentIndex) {
      return 'active';
    } else {
      return 'pending';
    }
  };

  const renderStep = (label: string, type: 'confirmado' | 'separacao' | 'transito' | 'entregue', statusAtual: string) => {
    const stepStatus = getStepStatus(statusAtual, type);
    
    let iconName: any = "ellipse-outline";
    let iconColor = "#999999";
    let textColor = "#666666";
    let fontWeight: 'normal' | 'bold' = 'normal';

    if (stepStatus === 'completed') {
      iconName = "checkmark-circle";
      iconColor = "#2E7D32";
      textColor = "#2E7D32";
    } else if (stepStatus === 'active') {
      iconName = "play-circle";
      iconColor = "#0048C6";
      textColor = "#0048C6";
      fontWeight = 'bold';
    }

    return (
      <View style={styles.stepItem}>
        <Ionicons name={iconName} size={20} color={iconColor} />
        <Text style={[styles.stepLabel, { color: textColor, fontWeight }]}>{label}</Text>
      </View>
    );
  };

  const handleOrderPress = (pedido: Pedido) => {
    if (Platform.OS === 'web') {
      window.alert(
        `Pedido #${pedido.id}\n\n` +
        `Cliente: ${pedido.cliente}\n` +
        `Itens: ${pedido.itens}\n` +
        `Endereço de Entrega: ${pedido.endereco}\n` +
        `Previsão: ${pedido.previsao}\n` +
        `Valor total: R$ ${pedido.valor.toFixed(2)}`
      );
    } else {
      Alert.alert(
        `Pedido #${pedido.id}`,
        `Cliente: ${pedido.cliente}\nItens: ${pedido.itens}\nEndereço de Entrega: ${pedido.endereco}\nPrevisão: ${pedido.previsao}\nValor total: R$ ${pedido.valor.toFixed(2)}`,
        [{ text: 'Entendido', style: 'default' }]
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Header curves */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Entregas</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* Pedidos Ativos Section */}
        <Text style={styles.sectionTitle}>Pedidos ativos</Text>
        
        {pedidos.map((pedido) => (
          <TouchableOpacity 
            key={pedido.id}
            style={styles.activeCard}
            onPress={() => handleOrderPress(pedido)}
            activeOpacity={0.9}
          >
            {/* Card Header info */}
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.orderNumber}>Pedido #{pedido.id}</Text>
                <Text style={styles.clientName}>{pedido.cliente}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#A0A0A0" />
            </View>

            {/* Stepper Container */}
            <View style={styles.stepperContainer}>
              {renderStep('Confirmado', 'confirmado', pedido.statusAtual)}
              <View style={[styles.stepConnector, getStepStatus(pedido.statusAtual, 'separacao') === 'completed' && styles.connectorCompleted]} />
              {renderStep('Em Separação', 'separacao', pedido.statusAtual)}
              <View style={[styles.stepConnector, getStepStatus(pedido.statusAtual, 'transito') === 'completed' && styles.connectorCompleted]} />
              {renderStep('Em Trânsito', 'transito', pedido.statusAtual)}
              <View style={[styles.stepConnector, getStepStatus(pedido.statusAtual, 'entregue') === 'completed' && styles.connectorCompleted]} />
              {renderStep('Entregue', 'entregue', pedido.statusAtual)}
            </View>

            {/* Route Map inside card */}
            <View style={styles.mapContainer}>
              {/* Simulated Map Route drawing */}
              <View style={styles.mapGridLineH1} />
              <View style={styles.mapGridLineH2} />
              <View style={styles.mapGridLineV1} />
              
              <View style={styles.mapRoutePath} />
              
              {/* Target client pin */}
              <View style={[styles.mapPin, { bottom: '25%', right: '35%' }]}>
                <Ionicons name="location" size={20} color="#E6AC00" />
              </View>

              {/* Delivery Truck floating indicator */}
              <View style={[styles.mapTruckContainer, { top: '35%', left: '28%' }]}>
                <View style={styles.truckBubble}>
                  <MaterialCommunityIcons name="truck-delivery" size={18} color="#FFFFFF" />
                </View>
                {/* Visual sticker labels e.g. "$18" or time */}
                <View style={styles.stickerBadge}>
                  <Text style={styles.stickerBadgeText}>$18</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}

        {/* Historico Section */}
        <Text style={styles.sectionTitle}>Histórico recente</Text>

        {PEDIDOS_HISTORICO.map((pedido) => (
          <TouchableOpacity 
            key={pedido.id}
            style={styles.historyCard}
            onPress={() => handleOrderPress(pedido)}
            activeOpacity={0.7}
          >
            <View style={styles.historyInfo}>
              <View style={styles.historyCircle}>
                <Ionicons name="checkmark" size={16} color="#2E7D32" />
              </View>
              <View>
                <Text style={styles.historyOrderNumber}>Pedido #{pedido.id}</Text>
                <Text style={styles.historyClientName}>{pedido.cliente}</Text>
                <Text style={styles.historyDate}>{pedido.data}</Text>
              </View>
            </View>

            <View style={styles.historyRight}>
              <Text style={styles.historyPrice}>R$ {pedido.valor.toFixed(2)}</Text>
              <View style={styles.historyBadge}>
                <Text style={styles.historyBadgeText}>Entregue</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

      </ScrollView>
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
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  activeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginBottom: 28,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    paddingBottom: 12,
    marginBottom: 16,
  },
  orderNumber: {
    fontSize: 13,
    color: '#666666',
    fontWeight: '600',
  },
  clientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 2,
  },
  stepperContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
  },
  stepItem: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  stepLabel: {
    fontSize: 9,
    textAlign: 'center',
  },
  stepConnector: {
    height: 2,
    backgroundColor: '#E0E0E0',
    flex: 0.5,
    marginTop: -16,
  },
  connectorCompleted: {
    backgroundColor: '#2E7D32',
  },
  mapContainer: {
    height: 160,
    backgroundColor: '#E4F1FE',
    borderRadius: 12,
    position: 'relative',
    overflow: 'hidden',
  },
  mapGridLineH1: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '35%',
    height: 12,
    backgroundColor: '#FFFFFF',
  },
  mapGridLineH2: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: '25%',
    height: 12,
    backgroundColor: '#FFFFFF',
  },
  mapGridLineV1: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '32%',
    width: 12,
    backgroundColor: '#FFFFFF',
  },
  mapRoutePath: {
    position: 'absolute',
    top: '40%',
    left: '32%',
    right: '37%',
    bottom: '28%',
    borderWidth: 4,
    borderColor: '#0048C6',
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  mapPin: {
    position: 'absolute',
  },
  mapTruckContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  truckBubble: {
    backgroundColor: '#0048C6',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  stickerBadge: {
    backgroundColor: '#E6AC00',
    borderRadius: 4,
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginTop: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  stickerBadgeText: {
    color: '#000000',
    fontSize: 9,
    fontWeight: 'bold',
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  historyInfo: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  historyCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyOrderNumber: {
    fontSize: 11,
    color: '#666666',
    fontWeight: '600',
  },
  historyClientName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 2,
  },
  historyDate: {
    fontSize: 10,
    color: '#999999',
    marginTop: 2,
  },
  historyRight: {
    alignItems: 'flex-end',
    gap: 4,
  },
  historyPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },
  historyBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  historyBadgeText: {
    color: '#2E7D32',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
