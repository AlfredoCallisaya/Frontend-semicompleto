import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from 'react';
import { mockData } from '../data/mockData'; 

interface User {
  id: number;
  nombres: string;
  apellidos: string;
  correo: string;
  rol_nombre: string;
  telefono?: string;
  direccion?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log(' Iniciando verificación de autenticación...');

    const savedUser = localStorage.getItem('vetCurrentUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        console.log(' Usuario encontrado en localStorage:', userData);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('vetCurrentUser');
      }
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; message?: string }> => {
    console.log(' Intentando login:', email);

    try {
      const usuarioPredefinido = mockData.usuarios.find(
        (u) => u.correo === email && u.contrasena === password
      );

      if (usuarioPredefinido) {
        const userData: User = {
          id: usuarioPredefinido.id,
          nombres: usuarioPredefinido.nombre,
          apellidos: usuarioPredefinido.apellido,
          correo: usuarioPredefinido.correo,
          rol_nombre: usuarioPredefinido.rol_nombre,
        };

        setUser(userData);
        localStorage.setItem('vetCurrentUser', JSON.stringify(userData));
        console.log(' Login exitoso (usuario predefinido):', userData);
        return { success: true };
      }

      // 2. Buscar en usuarios registrados (localStorage)
      const usuariosRegistrados = JSON.parse(
        localStorage.getItem('vetUsers') || '[]'
      );
      const usuarioRegistrado = usuariosRegistrados.find(
        (u: any) => u.correo === email && u.contrasena === password
      );

      if (usuarioRegistrado) {
        const userData: User = {
          id: usuarioRegistrado.id,
          nombres: usuarioRegistrado.nombres,
          apellidos: usuarioRegistrado.apellidos,
          correo: usuarioRegistrado.correo,
          rol_nombre: usuarioRegistrado.rol_nombre || 'Cliente',
          telefono: usuarioRegistrado.telefono,
          direccion: usuarioRegistrado.direccion,
        };

        setUser(userData);
        localStorage.setItem('vetCurrentUser', JSON.stringify(userData));
        console.log(' Login exitoso (usuario registrado):', userData);
        return { success: true };
      }

      // 3. Si no encuentra en ningún lado
      console.log(' Credenciales incorrectas');
      return {
        success: false,
        message: 'Correo electrónico o contraseña incorrectos',
      };
    } catch (error) {
      console.error(' Error en login:', error);
      return {
        success: false,
        message: 'Error al iniciar sesión',
      };
    }
  };

  const logout = () => {
    console.log(' Cerrando sesión...');
    setUser(null);
    localStorage.removeItem('vetCurrentUser');
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
