import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from '../firebase/config';

// Sample data for initialization
const sampleProducts = [
  {
    name: 'Premium Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: '$299',
    whatsappLink: 'https://wa.me/1234567890?text=I want to order Premium Headphones'
  },
  {
    name: 'Smart Watch',
    description: 'Advanced fitness tracking and notifications',
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: '$199',
    whatsappLink: 'https://wa.me/1234567890?text=I want to order Smart Watch'
  },
  {
    name: 'Wireless Speaker',
    description: 'Portable Bluetooth speaker with amazing sound quality',
    image: 'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=500',
    price: '$149',
    whatsappLink: 'https://wa.me/1234567890?text=I want to order Wireless Speaker'
  }
];

const sampleSliderImages = [
  {
    url: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Premium Headphones'
  },
  {
    url: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Smart Watch'
  },
  {
    url: 'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Wireless Speaker'
  }
];

const sampleAds = [
  {
    url: 'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=400',
    link: '#',
    alt: 'Special Offer'
  },
  {
    url: 'https://images.pexels.com/photos/1310522/pexels-photo-1310522.jpeg?auto=compress&cs=tinysrgb&w=400',
    link: '#',
    alt: 'New Arrival'
  },
  {
    url: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=400',
    link: '#',
    alt: 'Limited Time'
  }
];

export const initializeFirebaseData = async () => {
  try {
    console.log('Initializing Firebase data...');

    // Check if products collection is empty
    const productsSnapshot = await getDocs(collection(db, 'products'));
    if (productsSnapshot.empty) {
      console.log('Adding sample products...');
      for (const product of sampleProducts) {
        await addDoc(collection(db, 'products'), product);
      }
      console.log('Sample products added successfully!');
    }

    // Check if slider collection is empty
    const sliderSnapshot = await getDocs(collection(db, 'slider'));
    if (sliderSnapshot.empty) {
      console.log('Adding sample slider images...');
      for (const image of sampleSliderImages) {
        await addDoc(collection(db, 'slider'), image);
      }
      console.log('Sample slider images added successfully!');
    }

    // Check if ads collection is empty
    const adsSnapshot = await getDocs(collection(db, 'ads'));
    if (adsSnapshot.empty) {
      console.log('Adding sample ads...');
      for (const ad of sampleAds) {
        await addDoc(collection(db, 'ads'), ad);
      }
      console.log('Sample ads added successfully!');
    }

    console.log('Firebase data initialization completed!');
    return true;
  } catch (error) {
    console.error('Error initializing Firebase data:', error);
    throw error;
  }
};

export const clearAllData = async () => {
  try {
    console.log('Clearing all Firebase data...');
    
    // This would require batch operations to delete all documents
    // For now, we'll just log the action
    console.log('Data clearing functionality would be implemented here');
    
    return true;
  } catch (error) {
    console.error('Error clearing Firebase data:', error);
    throw error;
  }
};
