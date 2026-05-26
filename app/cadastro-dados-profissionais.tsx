import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  Alert,
  Modal,
  FlatList
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext';
import DiasConectaLogo from '@/components/DiasConectaLogo';

const UNIDADES = [
  'Moinho Fortaleza - CE',
  'Grande Moinho Cearense - CE',
  'Fábrica Piraquê - RJ',
  'Fábrica Richester - CE',
  'Vitarella - PE',
  'Moinho Salvador - BA',
  'Moinho Trigo de Ouro - SP'
];

const REGIOES = [
  'Fortaleza e Região Metropolitana',
  'Interior do Ceará',
  'Pernambuco / Recife',
  'Rio de Janeiro / Sudeste',
  'Bahia / Salvador',
  'São Paulo / Outros Estados'
];

export default function CadastroDadosProfissionais() {
  const router = useRouter();
  const { registerProfessional, tempRegData } = useAuth();

  const [matricula, setMatricula] = useState(tempRegData.matricula || '');
  const [unidade, setUnidade] = useState(tempRegData.unidade || '');
  const [regiao, setRegiao] = useState(tempRegData.regiao || '');

  // Select Modal States
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState<'unidade' | 'regiao' | null>(null);

  const openSelectModal = (type: 'unidade' | 'regiao') => {
    setModalType(type);
    setModalVisible(true);
  };

  const handleSelectItem = (item: string) => {
    if (modalType === 'unidade') {
      setUnidade(item);
    } else {
      setRegiao(item);
    }
    setModalVisible(false);
    setModalType(null);
  };

  const handleNext = () => {
    if (!matricula.trim()) {
      Alert.alert('Erro', 'Por favor, informe sua Matrícula.');
      return;
    }
    if (!unidade) {
      Alert.alert('Erro', 'Por favor, selecione sua Unidade / Fábrica.');
      return;
    }
    if (!regiao) {
      Alert.alert('Erro', 'Por favor, selecione sua Região de atuação.');
      return;
    }

    // Save professional data
    registerProfessional(matricula, unidade, regiao);
    // Go to next step
    router.push('/cadastro-seguranca');
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
        {/* Custom blue header curves */}
        <View style={styles.headerBackground}>
          <DiasConectaLogo size="large" lightText={true} />
        </View>

        {/* Content area */}
        <View style={styles.content}>
          {/* Header step info */}
          <View style={styles.stepInfoContainer}>
            <Text style={styles.stepTitle}>Criar conta</Text>
            <Text style={styles.stepIndicator}>Passo 2 de 3</Text>
          </View>

          {/* Subheader */}
          <Text style={styles.sectionHeader}>Dados Profissionais</Text>

          {/* Form */}
          <View style={styles.form}>
            {/* Matricula */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Matrícula</Text>
              <TextInput
                style={styles.input}
                placeholder="Insira o número de sua matrícula"
                placeholderTextColor="#A0A0A0"
                keyboardType="numeric"
                value={matricula}
                onChangeText={setMatricula}
              />
            </View>

            {/* Unidade */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Unidade / Fábrica</Text>
              <TouchableOpacity 
                style={styles.dropdownButton}
                onPress={() => openSelectModal('unidade')}
                activeOpacity={0.7}
              >
                <Text style={[styles.dropdownButtonText, !unidade && styles.dropdownPlaceholder]}>
                  {unidade || 'Escolha uma unidade...'}
                </Text>
                <Ionicons name="chevron-down" size={18} color="#666666" />
              </TouchableOpacity>
            </View>

            {/* Regiao */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Região de atuação</Text>
              <TouchableOpacity 
                style={styles.dropdownButton}
                onPress={() => openSelectModal('regiao')}
                activeOpacity={0.7}
              >
                <Text style={[styles.dropdownButtonText, !regiao && styles.dropdownPlaceholder]}>
                  {regiao || 'Escolha uma alternativa...'}
                </Text>
                <Ionicons name="chevron-down" size={18} color="#666666" />
              </TouchableOpacity>
            </View>

            {/* Buttons Row */}
            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.backButton}
                onPress={() => router.back()}
                activeOpacity={0.8}
              >
                <Text style={styles.backButtonText}>VOLTAR</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.nextButton}
                onPress={handleNext}
                activeOpacity={0.8}
              >
                <Text style={styles.nextButtonText}>PRÓXIMO</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Footer login redirect */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Já tem uma conta? </Text>
          <TouchableOpacity onPress={() => router.replace('/login')}>
            <Text style={styles.footerLink}>Entre agora</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Select Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {modalType === 'unidade' ? 'Selecione a Unidade' : 'Selecione a Região'}
              </Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#333333" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={modalType === 'unidade' ? UNIDADES : REGIOES}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.modalItem}
                  onPress={() => handleSelectItem(item)}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                  {(modalType === 'unidade' ? unidade : regiao) === item && (
                    <Ionicons name="checkmark" size={20} color="#0048C6" />
                  )}
                </TouchableOpacity>
              )}
              contentContainerStyle={styles.modalList}
            />
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 24,
  },
  headerBackground: {
    backgroundColor: '#0048C6',
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  content: {
    paddingHorizontal: 24,
    marginTop: 20,
    flex: 1,
  },
  stepInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
    paddingBottom: 10,
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0048C6',
  },
  stepIndicator: {
    fontSize: 13,
    color: '#666666',
    fontWeight: '600',
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 16,
  },
  form: {
    gap: 16,
  },
  inputContainer: {
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666666',
    paddingLeft: 4,
  },
  input: {
    backgroundColor: '#EAEAEA',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 48,
    color: '#333333',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#D8D8D8',
  },
  dropdownButton: {
    backgroundColor: '#EAEAEA',
    borderRadius: 8,
    paddingHorizontal: 16,
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#D8D8D8',
  },
  dropdownButtonText: {
    fontSize: 14,
    color: '#333333',
  },
  dropdownPlaceholder: {
    color: '#A0A0A0',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    gap: 12,
  },
  backButton: {
    flex: 4,
    backgroundColor: '#E5E5E5',
    borderRadius: 25,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: 'bold',
  },
  nextButton: {
    flex: 6,
    backgroundColor: '#003594',
    borderRadius: 25,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  footerText: {
    color: '#666666',
    fontSize: 13,
  },
  footerLink: {
    color: '#0048C6',
    fontSize: 13,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '60%',
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  modalList: {
    paddingHorizontal: 20,
  },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  modalItemText: {
    fontSize: 15,
    color: '#333333',
  },
});
