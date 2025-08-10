import { auth, db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';

export const checkUserPermissions = async () => {
  try {
    const user = auth.currentUser;
    if (!user) {
      console.log('No user is currently signed in');
      return { isAuthenticated: false, isAdmin: false, uid: null };
    }

    console.log('Current user:', {
      uid: user.uid,
      email: user.email
    });

    // Check if user document exists and has admin privileges
    try {
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (userDoc.exists()) {
        const userData = userDoc.data();
        console.log('User document found:', userData);
        return {
          isAuthenticated: true,
          isAdmin: userData.isAdmin === true,
          uid: user.uid,
          email: user.email,
          userData
        };
      } else {
        console.log('User document does not exist');
        return {
          isAuthenticated: true,
          isAdmin: false,
          uid: user.uid,
          email: user.email,
          userData: null
        };
      }
    } catch (error) {
      console.error('Error checking user document:', error);
      return {
        isAuthenticated: true,
        isAdmin: false,
        uid: user.uid,
        email: user.email,
        error: error.message
      };
    }
  } catch (error) {
    console.error('Error checking user permissions:', error);
    return {
      isAuthenticated: false,
      isAdmin: false,
      uid: null,
      error: error.message
    };
  }
};

export const testFirestoreAccess = async () => {
  try {
    const user = auth.currentUser;
    if (!user) {
      throw new Error('No user is signed in');
    }

    console.log('Testing Firestore access...');
    
    // Test read access
    try {
      const testDoc = await getDoc(doc(db, 'test', 'test'));
      console.log('✅ Read access: OK');
    } catch (error) {
      console.log('❌ Read access failed:', error.message);
    }

    // Test write access (we'll try to create a test document)
    try {
      const { addDoc, collection, deleteDoc } = await import('firebase/firestore');
      const testRef = await addDoc(collection(db, 'test'), {
        timestamp: new Date(),
        test: true
      });
      console.log('✅ Write access: OK');
      
      // Clean up test document
      await deleteDoc(testRef);
      console.log('✅ Delete access: OK');
    } catch (error) {
      console.log('❌ Write access failed:', error.message);
    }

    return true;
  } catch (error) {
    console.error('Error testing Firestore access:', error);
    return false;
  }
};
