import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  ImageBackground, 
  Dimensions, 
  Alert,
  Platform
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const userName = user?.name || 'Paulo Silva';

  const handleLogout = () => {
    if (Platform.OS === 'web') {
      const confirmLogout = window.confirm('Deseja realmente sair da sua conta?');
      if (confirmLogout) {
        logout();
        router.replace('/login');
      }
    } else {
      Alert.alert(
        'Sair', 
        'Deseja realmente sair da sua conta?', 
        [
          { text: 'Cancelar', style: 'cancel' },
          { 
            text: 'Sair', 
            style: 'destructive',
            onPress: () => {
              logout();
              router.replace('/login');
            } 
          }
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false} bounces={false}>
        
        {/* Header Curve Top Bar */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.welcomeSubtitle}>Olá,</Text>
              <Text style={styles.welcomeTitle}>{userName}!</Text>
            </View>
            
            {/* Small Brand Logo Indicator on the right */}
            <TouchableOpacity onPress={handleLogout} style={styles.logoBadgeContainer}>
              <MaterialCommunityIcons name="logout" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Dashboard Area */}
        <View style={styles.dashboardContent}>
          
          {/* Row of Performance Metrics */}
          <View style={styles.metricsRow}>
            {/* Card 1: Minhas Metas */}
            <View style={styles.metricCard}>
              <Text style={styles.cardTitle}>Minhas Metas</Text>
              <View style={styles.progressContainer}>
                {/* Circular indicator outer */}
                <View style={styles.circleOuter}>
                  {/* Circular indicator inner */}
                  <View style={styles.circleInner}>
                    <Text style={styles.circleText}>72%</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.cardStatusText}>Concluído</Text>
            </View>

            {/* Middle Container for Commission and Deliveries */}
            <View style={styles.rightCardsContainer}>
              {/* Card 2: Minha Comissão */}
              <View style={styles.smallMetricCard}>
                <Text style={styles.smallCardTitle}>Minha Comissão</Text>
                <Text style={styles.commissionValue}>R$ 185,00</Text>
              </View>

              {/* Card 3: Entregas no Dia */}
              <View style={styles.smallMetricCard}>
                <Text style={styles.smallCardTitle}>Entregas no dia</Text>
                <View style={styles.deliveriesProgressRow}>
                  {/* Mini badge */}
                  <View style={styles.deliveriesBadge}>
                    <Text style={styles.deliveriesBadgeText}>4/5</Text>
                  </View>
                  <Text style={styles.deliveriesStatusText}>A caminho</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Section: Próximas Entregas */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Próximas Entregas</Text>
            
            <TouchableOpacity 
              style={styles.deliveryMapCard}
              activeOpacity={0.9}
              onPress={() => Alert.alert('Detalhes da Rota', 'Visualizando rota de entrega em tempo real...')}
            >
              {/* Mock map style view */}
              <View style={styles.mapMockBackground}>
                {/* Simulated map route drawing using styled Views */}
                <View style={styles.mapGridLineH1} />
                <View style={styles.mapGridLineH2} />
                <View style={styles.mapGridLineV1} />
                <View style={styles.mapGridLineV2} />
                
                {/* Map route path */}
                <View style={styles.mapRoutePath} />
                
                {/* Pin indicators */}
                <View style={[styles.mapPin, { top: '30%', left: '20%' }]}>
                  <Ionicons name="location" size={16} color="#0048C6" />
                </View>
                <View style={[styles.mapPin, { bottom: '25%', right: '35%' }]}>
                  <Ionicons name="location" size={16} color="#E6AC00" />
                </View>
                
                <View style={styles.mapLabelContainer}>
                  <Text style={styles.mapLabelText}>Fortaleza</Text>
                </View>
              </View>

              {/* Routing detail list inside card */}
              <View style={styles.deliveryDetailsBlock}>
                <View style={styles.deliveryInfoRow}>
                  <View style={styles.infoIndicatorLine}>
                    <View style={styles.dotBlue} />
                    <View style={styles.lineVertical} />
                    <View style={styles.dotGold} />
                  </View>

                  <View style={styles.infoTextContainer}>
                    <View>
                      <Text style={styles.locationTitle}>Fortaleza</Text>
                      <Text style={styles.locationSubtitle}>R. Domingos Aragão</Text>
                    </View>
                    <View style={styles.infoSpace} />
                    <View>
                      <Text style={styles.locationTitle}>Eusébio</Text>
                      <Text style={styles.locationSubtitle}>Centro</Text>
                    </View>
                  </View>
                </View>

                {/* Arrow detail navigation */}
                <Ionicons name="chevron-forward" size={22} color="#0048C6" style={styles.detailArrow} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Promotion Banner */}
          <TouchableOpacity 
            style={styles.promoBanner}
            activeOpacity={0.8}
            onPress={() => Alert.alert('Promoção Piraquê!', 'Aproveite 20% de desconto extra no catálogo Piraquê esta semana!')}
          >
            <View style={styles.promoContent}>
              <MaterialCommunityIcons name="sale" size={24} color="#FFFFFF" style={styles.promoIcon} />
              <View style={styles.promoTextContainer}>
                <Text style={styles.promoSub}>Promoção da semana:</Text>
                <Text style={styles.promoTitle}>20% OFF na linha Piraquê!</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#FFFFFF" />
          </TouchableOpacity>

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  scrollContainer: {
    flex: 1,
  },
  header: {
    backgroundColor: '#0048C6',
    paddingTop: 65,
    paddingBottom: 35,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: '#0048C6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#E6F4FE',
    fontWeight: '500',
  },
  welcomeTitle: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 2,
  },
  logoBadgeContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashboardContent: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 30,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  metricCard: {
    flex: 1.1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    height: 160,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333333',
    alignSelf: 'flex-start',
  },
  progressContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  circleOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: '#E6F4FE',
    borderTopColor: '#0048C6',
    borderRightColor: '#0048C6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0048C6',
  },
  cardStatusText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#666666',
  },
  rightCardsContainer: {
    flex: 1,
    gap: 14,
  },
  smallMetricCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 14,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    height: 73,
  },
  smallCardTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#666666',
    marginBottom: 4,
  },
  commissionValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0048C6',
  },
  deliveriesProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  deliveriesBadge: {
    backgroundColor: '#D9534F',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  deliveriesBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  deliveriesStatusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  deliveryMapCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  mapMockBackground: {
    height: 140,
    backgroundColor: '#E4F1FE',
    position: 'relative',
    overflow: 'hidden',
  },
  mapGridLineH1: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '30%',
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
    left: '30%',
    width: 12,
    backgroundColor: '#FFFFFF',
  },
  mapGridLineV2: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: '40%',
    width: 12,
    backgroundColor: '#FFFFFF',
  },
  mapRoutePath: {
    position: 'absolute',
    top: '35%',
    left: '23%',
    right: '38%',
    bottom: '28%',
    borderWidth: 4,
    borderColor: '#32CD32',
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 5,
  },
  mapPin: {
    position: 'absolute',
    zIndex: 2,
  },
  mapLabelContainer: {
    position: 'absolute',
    left: 16,
    top: 16,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  mapLabelText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#333333',
  },
  deliveryDetailsBlock: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  deliveryInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIndicatorLine: {
    alignItems: 'center',
    marginRight: 12,
  },
  dotBlue: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0048C6',
  },
  lineVertical: {
    width: 2,
    height: 25,
    backgroundColor: '#D1D5DB',
  },
  dotGold: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFC107',
  },
  infoTextContainer: {
    justifyContent: 'space-between',
    height: 60,
  },
  locationTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333333',
  },
  locationSubtitle: {
    fontSize: 11,
    color: '#666666',
  },
  infoSpace: {
    height: 4,
  },
  detailArrow: {
    padding: 4,
  },
  promoBanner: {
    backgroundColor: '#0048C6',
    borderRadius: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#0048C6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  promoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  promoIcon: {
    marginRight: 4,
  },
  promoTextContainer: {
    flex: 1,
  },
  promoSub: {
    color: '#E6F4FE',
    fontSize: 11,
    fontWeight: '600',
  },
  promoTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
});
