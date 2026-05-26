import React, { createContext, useContext, useState, useRef } from 'react';

export interface UserProfile {
  name: string;
  cpf: string;
  email: string;
  matricula: string;
  unidade: string;
  regiao: string;
}

// Internal type that includes the password for credential validation
interface RegisteredUser extends UserProfile {
  senha: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: UserProfile | null;
  login: (matriculaOrCpf: string, senha: string) => Promise<boolean>;
  registerBasic: (name: string, cpf: string, email: string) => void;
  registerProfessional: (matricula: string, unidade: string, regiao: string) => void;
  registerComplete: (senha: string) => Promise<void>;
  logout: () => void;
  tempRegData: Partial<UserProfile>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>(null); 
  const [tempRegData, setTempRegData] = useState<Partial<UserProfile>>({});

  // useRef to persist registered users across login/logout cycles without triggering re-renders
  const registeredUsersRef = useRef<RegisteredUser[]>([]);

  const login = async (matriculaOrCpf: string, senha: string) => {
    if (matriculaOrCpf.trim() === '' || senha.trim() === '') {
      return false;
    }

    // Search for a matching registered user by matrícula or CPF
    const foundUser = registeredUsersRef.current.find(
      (u) =>
        (u.matricula === matriculaOrCpf || u.cpf === matriculaOrCpf) &&
        u.senha === senha
    );

    if (foundUser) {
      // Credentials match a registered user — allow login
      const { senha: _, ...profile } = foundUser;
      setUser(profile);
      setIsAuthenticated(true);
      return true;
    }

    // No matching user found — deny access
    return false;
  };

  const registerBasic = (name: string, cpf: string, email: string) => {
    setTempRegData(prev => ({ ...prev, name, cpf, email }));
  };

  const registerProfessional = (matricula: string, unidade: string, regiao: string) => {
    setTempRegData(prev => ({ ...prev, matricula, unidade, regiao }));
  };

  const registerComplete = async (senha: string) => {
    // Build the complete user profile
    const completedUser: RegisteredUser = {
      name: tempRegData.name || 'Novo Usuário',
      cpf: tempRegData.cpf || '000.000.000-00',
      email: tempRegData.email || 'usuario@mdiasbranco.com.br',
      matricula: tempRegData.matricula || '000000',
      unidade: tempRegData.unidade || 'Matriz',
      regiao: tempRegData.regiao || 'Nordeste',
      senha,
    };

    // Add to the persistent list of registered users
    // Remove any existing user with the same CPF or matrícula to avoid duplicates
    registeredUsersRef.current = registeredUsersRef.current.filter(
      (u) => u.cpf !== completedUser.cpf && u.matricula !== completedUser.matricula
    );
    registeredUsersRef.current.push(completedUser);

    setIsAuthenticated(false); // Redirect to login page to sign in
    setTempRegData({});
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    // registeredUsersRef is NOT cleared — users remain available for future logins
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        registerBasic,
        registerProfessional,
        registerComplete,
        logout,
        tempRegData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
