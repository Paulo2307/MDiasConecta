import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  FlatList, 
  TouchableOpacity, 
  Alert,
  Dimensions,
  Platform
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

interface Produto {
  id: string;
  nome: string;
  marca: string;
  preco: number;
  tipo: string;
  icon: string;
  iconColor: string;
  bgColor: string;
}

const PRODUTOS_MOCK: Produto[] = [
  { 
    id: '1', 
    nome: 'Richester Amori Chocolate', 
    marca: 'Richester',
    preco: 4.90, 
    tipo: 'Biscoito Recheado',
    icon: 'cookie',
    iconColor: '#8B4513',
    bgColor: '#FFF5EE'
  },
  { 
    id: '2', 
    nome: 'Piraquê Wafer Morango', 
    marca: 'Piraquê',
    preco: 5.20, 
    tipo: 'Wafer',
    icon: 'cookie-clock',
    iconColor: '#FF69B4',
    bgColor: '#FFF0F5'
  },
  { 
    id: '3', 
    nome: 'Vitarella Cream Cracker', 
    marca: 'Vitarella',
    preco: 3.80, 
    tipo: 'Cream Cracker',
    icon: 'apps',
    iconColor: '#FFA500',
    bgColor: '#FFF8DC'
  },
  { 
    id: '4', 
    nome: 'Piraquê Cookies Gotas', 
    marca: 'Piraquê',
    preco: 6.10, 
    tipo: 'Cookies',
    icon: 'cookie',
    iconColor: '#5C4033',
    bgColor: '#FAF0E6'
  },
  { 
    id: '5', 
    nome: 'Richester Escurito', 
    marca: 'Richester',
    preco: 4.20, 
    tipo: 'Biscoito Recheado',
    icon: 'circle-slice-8',
    iconColor: '#3E2723',
    bgColor: '#EFEBE9'
  },
  { 
    id: '6', 
    nome: 'Treloso Chocolate', 
    marca: 'Vitarella',
    preco: 3.50, 
    tipo: 'Biscoito Infantil',
    icon: 'emoticon-happy',
    iconColor: '#D32F2F',
    bgColor: '#FFEBEE'
  }
];

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 54) / 2;

export default function CatalogoScreen() {
  const [search, setSearch] = useState('');
  const [produtos, setProdutos] = useState<Produto[]>(PRODUTOS_MOCK);
  const [cart, setCart] = useState<{ [key: string]: number }>({});

  const handleSearch = (text: string) => {
    setSearch(text);
    if (text.trim() === '') {
      setProdutos(PRODUTOS_MOCK);
    } else {
      const filtered = PRODUTOS_MOCK.filter(
        p => p.nome.toLowerCase().includes(text.toLowerCase()) || 
             p.marca.toLowerCase().includes(text.toLowerCase())
      );
      setProdutos(filtered);
    }
  };

  const updateCartQuantity = (id: string, delta: number) => {
    setCart(prev => {
      const current = prev[id] || 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [id]: next };
    });
  };

  const getTotalItems = () => {
    return Object.values(cart).reduce((a, b) => a + b, 0);
  };

  const getCartTotal = () => {
    return Object.entries(cart).reduce((total, [id, qty]) => {
      const prod = PRODUTOS_MOCK.find(p => p.id === id);
      return total + (prod ? prod.preco * qty : 0);
    }, 0);
  };

  const handleCheckout = () => {
    const totalQty = getTotalItems();
    if (totalQty === 0) {
      if (Platform.OS === 'web') {
        window.alert('Adicione produtos antes de finalizar o pedido.');
      } else {
        Alert.alert('Sacola Vazia', 'Adicione produtos antes de finalizar o pedido.');
      }
      return;
    }
    
    if (Platform.OS === 'web') {
      const choice = window.confirm(`Deseja enviar este pedido com ${totalQty} itens no valor de R$ ${getCartTotal().toFixed(2)}?`);
      if (choice) {
        window.alert('Pedido enviado para faturamento com sucesso!');
        setCart({});
      }
    } else {
      Alert.alert(
        'Confirmar Pedido',
        `Deseja enviar este pedido com ${totalQty} itens no valor de R$ ${getCartTotal().toFixed(2)}?`,
        [
          { text: 'Editar', style: 'cancel' },
          { 
            text: 'Finalizar', 
            onPress: () => {
              Alert.alert('Sucesso!', 'Pedido enviado para faturamento com sucesso!');
              setCart({});
            } 
          }
        ]
      );
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header curved top bar */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Catálogo</Text>
        
        {/* Search */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999999" style={styles.searchIcon} />
          <TextInput
            placeholder="Buscar produto..."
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

      {/* Grid List */}
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.gridContainer}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const qty = cart[item.id] || 0;
          
          return (
            <View style={styles.card}>
              {/* Product Visual Representative Area */}
              <View style={[styles.imageArea, { backgroundColor: item.bgColor }]}>
                <MaterialCommunityIcons name={item.icon as any} size={48} color={item.iconColor} />
                <Text style={styles.brandTag}>{item.marca}</Text>
              </View>

              {/* Card details */}
              <View style={styles.cardDetails}>
                <Text style={styles.productName} numberOfLines={2}>{item.nome}</Text>
                
                <View style={styles.priceRow}>
                  <Text style={styles.productPrice}>R$ {item.preco.toFixed(2)}</Text>
                  <Text style={styles.priceUnit}>/unidade</Text>
                </View>

                {/* Counter control row */}
                <View style={styles.counterContainer}>
                  {qty > 0 ? (
                    <View style={styles.counterActive}>
                      <TouchableOpacity 
                        style={styles.counterBtn} 
                        onPress={() => updateCartQuantity(item.id, -1)}
                      >
                        <Ionicons name="remove" size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                      
                      <Text style={styles.counterValue}>{qty}</Text>
                      
                      <TouchableOpacity 
                        style={styles.counterBtn} 
                        onPress={() => updateCartQuantity(item.id, 1)}
                      >
                        <Ionicons name="add" size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <TouchableOpacity 
                      style={styles.addCartBtn} 
                      onPress={() => updateCartQuantity(item.id, 1)}
                      activeOpacity={0.7}
                    >
                      <Ionicons name="cart-outline" size={16} color="#0048C6" style={styles.btnIcon} />
                      <Text style={styles.addCartBtnText}>Adicionar</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="basket-outline" size={48} color="#A0A0A0" />
            <Text style={styles.emptyText}>Nenhum produto cadastrado.</Text>
          </View>
        }
      />

      {/* Floating cart bottom bar when active */}
      {getTotalItems() > 0 && (
        <View style={styles.floatingCart}>
          <View style={styles.cartInfo}>
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{getTotalItems()}</Text>
            </View>
            <View>
              <Text style={styles.cartLabel}>Total do Pedido</Text>
              <Text style={styles.cartTotalValue}>R$ {getCartTotal().toFixed(2)}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
            <Text style={styles.checkoutBtnText}>FECHAR PEDIDO</Text>
            <Ionicons name="arrow-forward" size={18} color="#0048C6" />
          </TouchableOpacity>
        </View>
      )}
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
  gridContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 100, // safety offset for floating bag
  },
  columnWrapper: {
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  imageArea: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  brandTag: {
    position: 'absolute',
    left: 8,
    top: 8,
    fontSize: 9,
    fontWeight: 'bold',
    color: '#FFFFFF',
    backgroundColor: '#0048C6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    textTransform: 'uppercase',
  },
  cardDetails: {
    padding: 12,
    gap: 8,
  },
  productName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333333',
    height: 36,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  productPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#0048C6',
  },
  priceUnit: {
    fontSize: 9,
    color: '#666666',
    marginLeft: 2,
  },
  counterContainer: {
    marginTop: 4,
  },
  addCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#0048C6',
    borderRadius: 20,
    height: 32,
    gap: 4,
  },
  btnIcon: {
    marginTop: -1,
  },
  addCartBtnText: {
    color: '#0048C6',
    fontSize: 11,
    fontWeight: 'bold',
  },
  counterActive: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0048C6',
    borderRadius: 20,
    height: 32,
    paddingHorizontal: 6,
  },
  counterBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 12,
  },
  emptyText: {
    fontSize: 15,
    color: '#888888',
  },
  floatingCart: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#0048C6',
    borderRadius: 30,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: 18,
    paddingRight: 10,
    shadowColor: '#0048C6',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  cartInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cartBadge: {
    backgroundColor: '#FFFFFF',
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cartBadgeText: {
    color: '#0048C6',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cartLabel: {
    color: '#E6F4FE',
    fontSize: 10,
    fontWeight: '500',
  },
  cartTotalValue: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  checkoutBtn: {
    backgroundColor: '#E6F4FE',
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  checkoutBtnText: {
    color: '#0048C6',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
