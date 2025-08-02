import { createContext, useState, useContext } from 'react';
import { app } from '../firebase';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import PropTypes from 'prop-types';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
  const savedUser = localStorage.getItem('user');
  return savedUser ? JSON.parse(savedUser) : null;
});
  const [token, setToken] = useState(() => localStorage.getItem('token'));

  const auth = getAuth(app); 

  // Get the base API URL based on environment
  const getApiUrl = (endpoint = '') => {
    if (import.meta.env.PROD) {
      // In production, use the full URL from environment variables
      const baseUrl = import.meta.env.VITE_API_URL || 'https://to-do-list-jomy.onrender.com';
      return `${baseUrl}${endpoint}`;
    }
    // In development, use the endpoint as-is (proxy will add /api)
    return endpoint;
  };

  const login = async (email, password) => {
    try {
      const response = await fetch(getApiUrl('/api/v1/auth/signin'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
        return { success: true };
      } else {
        return { success: false, error: data.message };
      }
    } catch  {
      return { success: false, error: 'Failed to connect to server' };
    }
  };

  const register = async (email, username, password) => {
    try {
      const response = await fetch(getApiUrl('/api/v1/auth/register'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, username, password }),
      });

      const data = await response.json();
      if (response.ok) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('token', data.token);
  localStorage.setItem('user', JSON.stringify(data.user));
        return { success: true };
      } else {
        return { success: false, error: data.message };
      }
    } catch  {
      return { success: false, error: 'Failed to connect to server' };
    }
  };


 const googleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
       const firebaseToken = await user.getIdToken();

 console.log('Google user data:', {
        email: user.email,
        displayName: user.displayName,
        uid: user.uid,
        hasToken: !!firebaseToken
      });


      // Send user data to backend
      const response = await fetch(getApiUrl('/api/v1/auth/google'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: user.email,
          username: user.displayName || user.email.split('@')[0],
          googleId: user.uid,
          firebaseToken
        }),
      });

      const data = await response.json();
       console.log('Backend response:', data);
      if (response.ok) {
        setUser(data.user);
        setToken(data.token);
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        return { success: true };
      } else {
        console.error('Google auth failed:', data.message);
        return { success: false, error: data.message };
      }
    } catch (error) {
       console.error('Google auth error:', error);
      return { success: false, error: error.message };
    }
  } ;

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
  localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, googleLogin,logout }}>
      {children}
    </AuthContext.Provider>
  );
};


AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}; 