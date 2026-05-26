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
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext';
import DiasConectaLogo from '@/components/DiasConectaLogo';

export default function CadastroSeguranca() {
  const router = useRouter();
  const { registerComplete } = useAuth();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const handleFinish = async () => {
    if (!password) {
      Alert.alert('Erro', 'Por favor, crie uma senha.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Erro', 'A senha deve conter no mínimo 6 caracteres.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }
    if (!acceptedTerms) {
      Alert.alert('Erro', 'Você precisa ler e aceitar os Termos de Uso e Política de Privacidade.');
      return;
    }

    try {
      await registerComplete(password);
      if (Platform.OS === 'web') {
        window.alert('Seu cadastro foi realizado com sucesso!');
        router.replace('/login');
      } else {
        Alert.alert('Sucesso!', 'Seu cadastro foi realizado com sucesso!', [
          { 
            text: 'Fazer Login', 
            onPress: () => router.replace('/login') 
          }
        ]);
      }
    } catch (e) {
      if (Platform.OS === 'web') {
        window.alert('Ocorreu um erro ao finalizar o cadastro.');
      } else {
        Alert.alert('Erro', 'Ocorreu um erro ao finalizar o cadastro.');
      }
    }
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
            <Text style={styles.stepIndicator}>Passo 3 de 3</Text>
          </View>

          {/* Subheader */}
          <Text style={styles.sectionHeader}>Segurança</Text>

          {/* Form */}
          <View style={styles.form}>
            {/* Create Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Criar Senha</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Mínimo 6 caracteres"
                  placeholderTextColor="#A0A0A0"
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity 
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Ionicons 
                    name={showPassword ? "eye" : "eye-off"} 
                    size={20} 
                    color="#666666" 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Confirm Password */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Confirmar Senha</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Repita a senha criada"
                  placeholderTextColor="#A0A0A0"
                  secureTextEntry={!showConfirmPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity 
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeIcon}
                >
                  <Ionicons 
                    name={showConfirmPassword ? "eye" : "eye-off"} 
                    size={20} 
                    color="#666666" 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Checkbox Termos de Uso */}
            <TouchableOpacity 
              style={styles.checkboxContainer}
              onPress={() => setAcceptedTerms(!acceptedTerms)}
              activeOpacity={0.8}
            >
              <View style={[styles.checkbox, acceptedTerms && styles.checkboxChecked]}>
                {acceptedTerms && <Ionicons name="checkmark" size={14} color="#FFFFFF" />}
              </View>
              <Text style={styles.checkboxLabel}>
                Li e aceito os <Text style={styles.linkText} onPress={() => {
                  Alert.alert('Termos de Uso', 'Ao usar este aplicativo, você concorda em seguir as diretrizes corporativas da M. Dias Branco.');
                }}>Termos de Uso</Text> e <Text style={styles.linkText} onPress={() => {
                  Alert.alert('Política de Privacidade', 'Nós protegemos e respeitamos seus dados de acordo com a LGPD.');
                }}>Política de Privacidade</Text>
              </Text>
            </TouchableOpacity>

            {/* Button Row */}
            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.backButton}
                onPress={() => router.back()}
                activeOpacity={0.8}
              >
                <Text style={styles.backButtonText}>VOLTAR</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.finishButton}
                onPress={handleFinish}
                activeOpacity={0.8}
              >
                <Text style={styles.finishButtonText}>FINALIZAR CADASTRO</Text>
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
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EAEAEA',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D8D8D8',
    height: 48,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    color: '#333333',
    fontSize: 14,
    height: '100%',
  },
  eyeIcon: {
    padding: 4,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 10,
    gap: 10,
    paddingRight: 10,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#0048C6',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxChecked: {
    backgroundColor: '#0048C6',
  },
  checkboxLabel: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
    flex: 1,
  },
  linkText: {
    color: '#0048C6',
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    gap: 12,
  },
  backButton: {
    flex: 3,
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
  finishButton: {
    flex: 7,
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
  finishButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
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
});
