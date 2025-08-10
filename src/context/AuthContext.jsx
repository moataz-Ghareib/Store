import { createContext, useContext, useState, useEffect } from 'react';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
        // Check if user is admin
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          const isUserAdmin = userDoc.exists() && userDoc.data()?.isAdmin === true;
          setIsAdmin(isUserAdmin);
          
          // Temporary admin check for testing
          if (user.email === 'admin@shoppro.com' || user.email === 'test@admin.com') {
            console.log('Temporary admin access granted for:', user.email);
            setIsAdmin(true);
          }
        } catch (error) {
          console.error('Error checking admin status:', error);
          // If it's a permissions error, we'll assume the user is not admin
          // This prevents the app from breaking due to Firestore rules
          setIsAdmin(false);
          
          // Temporary admin check for testing
          if (user.email === 'admin@shoppro.com' || user.email === 'test@admin.com') {
            console.log('Temporary admin access granted for:', user.email);
            setIsAdmin(true);
          }
        }
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email, password) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      
      // Check if user is admin after successful login
      try {
        const userDoc = await getDoc(doc(db, 'users', result.user.uid));
        const userIsAdmin = userDoc.exists() && userDoc.data()?.isAdmin === true;
        console.log('Login: Checking admin status', { 
          uid: result.user.uid, 
          exists: userDoc.exists(), 
          isAdmin: userIsAdmin,
          data: userDoc.data()
        });
        setIsAdmin(userIsAdmin);
        return { ...result, isAdmin: userIsAdmin };
      } catch (error) {
        console.error('Error checking admin status after login:', error);
        // If we can't check admin status due to permissions, assume not admin
        setIsAdmin(false);
        return { ...result, isAdmin: false };
      }
    } catch (error) {
      throw error;
    }
  };

  const signup = async (email, password, userData = {}) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Create user document in Firestore
      try {
        await setDoc(doc(db, 'users', result.user.uid), {
          email: email,
          isAdmin: false,
          createdAt: new Date(),
          displayName: userData.name || '',
          ...userData
        });
      } catch (firestoreError) {
        console.error('Error creating user document in Firestore:', firestoreError);
        // If Firestore fails, we still have the user created in Auth
        // We can try to create the document later
        throw new Error('Account created but failed to save user data. Please try logging in.');
      }

      return result;
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      throw error;
    }
  };

  const value = {
    user,
    isAdmin,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};