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
  Alert 
} from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '@/context/AuthContext';
import DiasConectaLogo from '@/components/DiasConectaLogo';

export default function CadastroDadosBasicos() {
  const router = useRouter();
  const { registerBasic, tempRegData } = useAuth();
  
  const [nome, setNome] = useState(tempRegData.name || '');
  const [cpf, setCpf] = useState(tempRegData.cpf || '');
  const [email, setEmail] = useState(tempRegData.email || '');

  // Simple CPF mask format
  const formatCPF = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    let formatted = cleaned;
    if (cleaned.length > 3) {
      formatted = `${cleaned.substring(0, 3)}.${cleaned.substring(3)}`;
    }
    if (cleaned.length > 6) {
      formatted = `${formatted.substring(0, 7)}.${cleaned.substring(6)}`;
    }
    if (cleaned.length > 9) {
      formatted = `${formatted.substring(0, 11)}-${cleaned.substring(9, 11)}`;
    }
    return formatted.substring(0, 14);
  };

  const handleCpfChange = (text: string) => {
    setCpf(formatCPF(text));
  };

  const handleNext = () => {
    if (!nome.trim()) {
      Alert.alert('Erro', 'Por favor, informe seu Nome Completo.');
      return;
    }
    if (cpf.length < 14) {
      Alert.alert('Erro', 'Por favor, informe um CPF válido.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Erro', 'Por favor, informe um e-mail corporativo válido.');
      return;
    }

    // Save basic data
    registerBasic(nome, cpf, email);
    // Go to next step
    router.push('/cadastro-dados-profissionais');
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
            <Text style={styles.stepIndicator}>Passo 1 de 3</Text>
          </View>

          {/* Subheader */}
          <Text style={styles.sectionHeader}>Dados Básicos</Text>

          {/* Form */}
          <View style={styles.form}>
            {/* Full name */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Nome completo</Text>
              <TextInput
                style={styles.input}
                placeholder="Insira seu nome completo"
                placeholderTextColor="#A0A0A0"
                value={nome}
                onChangeText={setNome}
              />
            </View>

            {/* CPF */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>CPF</Text>
              <TextInput
                style={styles.input}
                placeholder="000.000.000-00"
                placeholderTextColor="#A0A0A0"
                keyboardType="numeric"
                value={cpf}
                onChangeText={handleCpfChange}
                maxLength={14}
              />
            </View>

            {/* Email */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>E-mail corporativo</Text>
              <TextInput
                style={styles.input}
                placeholder="nome.sobrenome@mdiasbranco.com.br"
                placeholderTextColor="#A0A0A0"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            {/* NEXT Button */}
            <TouchableOpacity 
              style={styles.nextButton}
              onPress={handleNext}
              activeOpacity={0.8}
            >
              <Text style={styles.nextButtonText}>PRÓXIMO</Text>
            </TouchableOpacity>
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
  nextButton: {
    backgroundColor: '#003594',
    borderRadius: 25,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    letterSpacing: 1,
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
});
