import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

interface RegisterData {
  name: string;
  email: string;
  contact: string;
  password: string;
  role: 'student' | 'professional' | 'mentor';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('xshare_user_session');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check stored credentials in localStorage
    const storedCredentials = localStorage.getItem('xshare_credentials');
    let isValidUser = false;
    let userData = null;

    if (storedCredentials) {
      const credentials = JSON.parse(storedCredentials);
      // Check if credentials match any stored user
      const matchingUser = credentials.find((cred: any) => 
        cred.email === email && cred.password === password
      );
      
      if (matchingUser) {
        isValidUser = true;
        userData = matchingUser;
      }
    }
    
    // Also check demo account
    if (email === 'demo@xshare.com' && password === 'password') {
      isValidUser = true;
      userData = {
        name: 'Demo User',
        email: email,
        role: 'student'
      };
    }
    
    if (isValidUser) {
      const loggedInUser: User = {
        id: userData?.id || '1',
        name: userData?.name || 'Demo User',
        email: email,
        role: userData?.role || 'student',
        points: userData?.points || 180,
        badges: userData?.badges || [
          {
            id: '1',
            name: 'First Share',
            description: 'Shared your first interview experience',
            icon: '🌟',
            earnedAt: new Date()
          }
        ],
        joinedAt: userData?.joinedAt ? new Date(userData.joinedAt) : new Date()
      };
      
      setUser(loggedInUser);
      localStorage.setItem('xshare_user_session', JSON.stringify(loggedInUser));
      setLoading(false);
      return true;
    }
    
    setLoading(false);
    return false;
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Check if this is a new user (first-time signup)
    const existingCredentials = localStorage.getItem('xshare_credentials');
    let credentials = existingCredentials ? JSON.parse(existingCredentials) : [];
    const existingUserIndex = credentials.findIndex((cred: any) => cred.email === userData.email);
    const isNewUser = existingUserIndex === -1;
    
    // Give 10 bonus tokens for new signups
    const bonusTokens = isNewUser ? 10 : 0;
    
    const newUser: User = {
      id: Date.now().toString(),
      name: userData.name,
      email: userData.email,
      role: userData.role,
      points: bonusTokens,
      badges: [],
      joinedAt: new Date()
    };
    
    const userCredential = {
      id: newUser.id,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: userData.role,
      points: bonusTokens,
      badges: [],
      joinedAt: new Date()
    };
    
    if (existingUserIndex >= 0) {
      // Update existing user
      credentials[existingUserIndex] = userCredential;
    } else {
      // Add new user with bonus tokens
      credentials.push(userCredential);
    }
    
    localStorage.setItem('xshare_credentials', JSON.stringify(credentials));
    
    // Set current user session
    setUser(newUser);
    localStorage.setItem('xshare_user_session', JSON.stringify(newUser));
    setLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    // Only remove session, keep credentials for future logins
    localStorage.removeItem('xshare_user_session');
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};