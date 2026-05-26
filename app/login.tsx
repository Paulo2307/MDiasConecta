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
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '@/context/AuthContext';
import DiasConectaLogo from '@/components/DiasConectaLogo';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim()) {
      Alert.alert('Erro', 'Por favor, insira sua Matrícula ou CPF.');
      return;
    }
    if (!password) {
      Alert.alert('Erro', 'Por favor, insira sua senha.');
      return;
    }

    setLoading(true);
    try {
      const success = await login(username, password);
      if (success) {
        // Redirect to tabs
        router.replace('/(tabs)');
      } else {
        Alert.alert('Erro de Acesso', 'Matrícula/CPF ou senha incorretos. Verifique seus dados ou cadastre-se primeiro.');
      }
    } catch (e) {
      Alert.alert('Erro', 'Ocorreu um erro ao realizar o login.');
    } finally {
      setLoading(false);
    }
  };

  const handleBiometrics = () => {
    const msg = 'A autenticação por biometria estará disponível após o primeiro login com sua matrícula/CPF e senha cadastrados.';
    if (Platform.OS === 'web') {
      window.alert(msg);
    } else {
      Alert.alert('Biometria', msg);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
        {/* Wave blue background top section */}
        <View style={styles.headerBackground}>
          {/* Small flying swallow icon top-left */}
          <MaterialCommunityIcons 
            name="feather" 
            size={36} 
            color="rgba(255,255,255,0.7)" 
            style={styles.swallowIcon} 
          />
          
          <DiasConectaLogo size="large" lightText={true} />
          
          {/* Welcome Text inside wave */}
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeTitle}>Bem-vindo!</Text>
          </View>
        </View>

        {/* Inputs and Buttons Container */}
        <View style={styles.formContainer}>
          {/* Matricula Input */}
          <View style={styles.inputWrapper}>
            <Ionicons name="person" size={20} color="#0048C6" style={styles.inputIcon} />
            <TextInput
              placeholder="Matrícula ou CPF"
              placeholderTextColor="#999"
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              keyboardType="default"
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputWrapper}>
            <Ionicons name="lock-closed" size={20} color="#0048C6" style={styles.inputIcon} />
            <TextInput
              placeholder="Senha"
              placeholderTextColor="#999"
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity 
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Ionicons 
                name={showPassword ? "eye" : "eye-off"} 
                size={20} 
                color="#666" 
              />
            </TouchableOpacity>
          </View>

          {/* Forgot Password Link */}
          <TouchableOpacity 
            onPress={() => Alert.alert('Recuperar Senha', 'Um link de recuperação será enviado ao seu e-mail corporativo.')}
            style={styles.forgotPasswordContainer}
          >
            <Text style={styles.forgotPasswordText}>Esqueci minha senha</Text>
          </TouchableOpacity>

          {/* ENTRAR Button */}
          <TouchableOpacity 
            style={[styles.button, loading && styles.buttonDisabled]} 
            onPress={handleLogin}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              {loading ? 'CARREGANDO...' : 'ENTRAR'}
            </Text>
          </TouchableOpacity>

          {/* Biometrics */}
          <TouchableOpacity 
            onPress={handleBiometrics}
            style={styles.biometricsContainer}
          >
            <Ionicons name="finger-print" size={22} color="#FFFFFF" style={styles.biometricsIcon} />
            <Text style={styles.biometricsText}>Ou entre com Biometria</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Signup Link */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>Não tem uma conta? </Text>
          <TouchableOpacity onPress={() => router.push('/cadastro-dados-basicos')}>
            <Text style={styles.footerLinkText}>Cadastre-se aqui</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0048C6',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  headerBackground: {
    backgroundColor: '#003594',
    paddingTop: 70,
    paddingBottom: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 100,
    borderBottomRightRadius: 100,
    position: 'relative',
    overflow: 'hidden',
  },
  swallowIcon: {
    position: 'absolute',
    left: 24,
    top: 50,
  },
  welcomeContainer: {
    marginTop: 25,
    backgroundColor: '#0048C6',
    paddingVertical: 10,
    paddingHorizontal: 50,
    borderRadius: 25,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  formContainer: {
    paddingHorizontal: 30,
    marginTop: 40,
    flex: 1,
    justifyContent: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    marginBottom: 16,
    paddingHorizontal: 20,
    height: 52,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#333333',
    fontSize: 15,
    height: '100%',
  },
  eyeIcon: {
    padding: 4,
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: 30,
    marginRight: 10,
  },
  forgotPasswordText: {
    color: '#E6F4FE',
    fontSize: 13,
    textDecorationLine: 'underline',
  },
  button: {
    backgroundColor: '#E6F4FE',
    borderRadius: 25,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    marginBottom: 20,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#0048C6',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  biometricsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    paddingVertical: 10,
  },
  biometricsIcon: {
    marginRight: 8,
  },
  biometricsText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 30,
  },
  footerText: {
    color: '#E6F4FE',
    fontSize: 14,
  },
  footerLinkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    textDecorationLine: 'underline',
  },
});
