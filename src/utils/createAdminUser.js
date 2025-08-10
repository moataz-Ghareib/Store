import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

export const createAdminUser = async () => {
  try {
    // Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth, 
      'admin@shoppro.com', 
      'admin123'
    );

    console.log('User created in Auth:', {
      uid: userCredential.user.uid,
      email: userCredential.user.email
    });

    // Create user document in Firestore with admin privileges
    try {
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        email: 'admin@shoppro.com',
        isAdmin: true,
        createdAt: new Date(),
        displayName: 'Admin User'
      });

      console.log('Admin user document created in Firestore!');
    } catch (firestoreError) {
      console.error('Error creating Firestore document:', firestoreError);
      // If Firestore fails, we still have the user in Auth
      // We can try to create the document later when user logs in
      throw new Error('User created in Auth but failed to save admin data. Please update Firestore rules and try logging in.');
    }

    console.log('Admin user created successfully!', {
      uid: userCredential.user.uid,
      email: userCredential.user.email
    });
    return userCredential.user;
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      console.log('Admin user already exists in Auth, checking Firestore document...');
      
      // If user exists in Auth but not in Firestore, try to create the document
      try {
        const currentUser = auth.currentUser;
        if (currentUser && currentUser.email === 'admin@shoppro.com') {
          await setDoc(doc(db, 'users', currentUser.uid), {
            email: 'admin@shoppro.com',
            isAdmin: true,
            createdAt: new Date(),
            displayName: 'Admin User'
          });
          console.log('Admin user document created in Firestore!');
          return currentUser;
        } else {
          // Try to sign in with the existing admin credentials
          await signInWithEmailAndPassword(auth, 'admin@shoppro.com', 'admin123');
          const signedInUser = auth.currentUser;
          if (signedInUser) {
            await setDoc(doc(db, 'users', signedInUser.uid), {
              email: 'admin@shoppro.com',
              isAdmin: true,
              createdAt: new Date(),
              displayName: 'Admin User'
            });
            console.log('Admin user document created in Firestore!');
            return signedInUser;
          }
        }
      } catch (firestoreError) {
        console.error('Error creating admin user document:', firestoreError);
        throw new Error('Admin user exists in Auth but cannot create Firestore document. Please update Firestore rules.');
      }
      
      return null;
    }
    console.error('Error creating admin user:', error);
    throw error;
  }
};

// Helper function to manually create admin user document in Firestore
export const createAdminUserDocument = async (uid) => {
  try {
    await setDoc(doc(db, 'users', uid), {
      email: 'admin@shoppro.com',
      isAdmin: true,
      createdAt: new Date(),
      displayName: 'Admin User'
    });
    console.log('Admin user document created manually!');
    return true;
  } catch (error) {
    console.error('Error creating admin user document manually:', error);
    throw error;
  }
};

// Create temporary admin user for testing
export const createTempAdminUser = async () => {
  try {
    // Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth, 
      'test@admin.com', 
      'admin123'
    );

    console.log('Temporary admin user created:', {
      uid: userCredential.user.uid,
      email: userCredential.user.email
    });

    // Try to create Firestore document (optional)
    try {
      await setDoc(doc(db, 'users', userCredential.user.uid), {
        email: 'test@admin.com',
        isAdmin: true,
        createdAt: new Date(),
        displayName: 'Temporary Admin'
      });
      console.log('Temporary admin document created in Firestore!');
    } catch (firestoreError) {
      console.log('Firestore document creation failed, but user is still admin');
    }

    return userCredential.user;
  } catch (error) {
    if (error.code === 'auth/email-already-in-use') {
      console.log('Temporary admin user already exists');
      // Try to sign in
      try {
        await signInWithEmailAndPassword(auth, 'test@admin.com', 'admin123');
        return auth.currentUser;
      } catch (signInError) {
        throw new Error('Temporary admin user exists but cannot sign in');
      }
    }
    console.error('Error creating temporary admin user:', error);
    throw error;
  }
};
