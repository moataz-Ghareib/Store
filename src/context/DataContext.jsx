import { createContext, useContext, useState, useEffect } from 'react';
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase/config';

const DataContext = createContext();

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [sliderImages, setSliderImages] = useState([]);
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  // Dummy data for demo
  const dummyProducts = [
    {
      id: '1',
      name: 'Premium Headphones',
      description: 'High-quality wireless headphones with noise cancellation',
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
      whatsappLink: 'https://wa.me/1234567890?text=I want to order Premium Headphones',
      price: '$299'
    },
    {
      id: '2',
      name: 'Smart Watch',
      description: 'Advanced fitness tracking and notifications',
      image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=500',
      whatsappLink: 'https://wa.me/1234567890?text=I want to order Smart Watch',
      price: '$199'
    },
    {
      id: '3',
      name: 'Wireless Speaker',
      description: 'Portable Bluetooth speaker with amazing sound quality',
      image: 'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=500',
      whatsappLink: 'https://wa.me/1234567890?text=I want to order Wireless Speaker',
      price: '$149'
    },
    {
      id: '4',
      name: 'Gaming Mouse',
      description: 'Professional gaming mouse with RGB lighting',
      image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=500',
      whatsappLink: 'https://wa.me/1234567890?text=I want to order Gaming Mouse',
      price: '$79'
    },
    {
      id: '5',
      name: 'Laptop Stand',
      description: 'Ergonomic aluminum laptop stand for better posture',
      image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500',
      whatsappLink: 'https://wa.me/1234567890?text=I want to order Laptop Stand',
      price: '$59'
    },
    {
      id: '6',
      name: 'Phone Case',
      description: 'Protective phone case with premium materials',
      image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=500',
      whatsappLink: 'https://wa.me/1234567890?text=I want to order Phone Case',
      price: '$29'
    }
  ];

  const dummySliderImages = [
    {
      id: '1',
      url: 'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Premium Electronics'
    },
    {
      id: '2',
      url: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Latest Technology'
    },
    {
      id: '3',
      url: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Smart Devices'
    },
    {
      id: '4',
      url: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=1200',
      alt: 'Gaming Accessories'
    }
  ];

  const dummyAds = [
    {
      id: '1',
      url: 'https://images.pexels.com/photos/1264210/pexels-photo-1264210.jpeg?auto=compress&cs=tinysrgb&w=400',
      link: '#',
      alt: 'Special Offer'
    },
    {
      id: '2',
      url: 'https://images.pexels.com/photos/1310522/pexels-photo-1310522.jpeg?auto=compress&cs=tinysrgb&w=400',
      link: '#',
      alt: 'New Arrival'
    },
    {
      id: '3',
      url: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=400',
      link: '#',
      alt: 'Limited Time'
    }
  ];

  useEffect(() => {
    // Fetch data from Firebase on component mount
    fetchProducts();
    fetchSliderImages();
    fetchAds();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const querySnapshot = await getDocs(collection(db, 'products'));
      const productsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProducts(productsData.length > 0 ? productsData : dummyProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts(dummyProducts);
    } finally {
      setLoading(false);
    }
  };

  const fetchSliderImages = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'slider'));
      const sliderData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setSliderImages(sliderData.length > 0 ? sliderData : dummySliderImages);
    } catch (error) {
      console.error('Error fetching slider images:', error);
      setSliderImages(dummySliderImages);
    }
  };

  const fetchAds = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'ads'));
      const adsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setAds(adsData.length > 0 ? adsData : dummyAds);
    } catch (error) {
      console.error('Error fetching ads:', error);
      setAds(dummyAds);
    }
  };

  const addProduct = async (productData) => {
    try {
      const docRef = await addDoc(collection(db, 'products'), productData);
      const newProduct = { id: docRef.id, ...productData };
      setProducts(prev => [...prev, newProduct]);
      return newProduct;
    } catch (error) {
      console.error('Error adding product:', error);
      throw error;
    }
  };

  const updateProduct = async (productId, updateData) => {
    try {
      await updateDoc(doc(db, 'products', productId), updateData);
      setProducts(prev => prev.map(product => 
        product.id === productId ? { ...product, ...updateData } : product
      ));
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  };

  const deleteProduct = async (productId) => {
    try {
      await deleteDoc(doc(db, 'products', productId));
      setProducts(prev => prev.filter(product => product.id !== productId));
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  };

  // Slider CRUD operations
  const addSliderImage = async (imageData) => {
    try {
      const docRef = await addDoc(collection(db, 'slider'), imageData);
      const newImage = { id: docRef.id, ...imageData };
      setSliderImages(prev => [...prev, newImage]);
      return newImage;
    } catch (error) {
      console.error('Error adding slider image:', error);
      throw error;
    }
  };

  const updateSliderImage = async (imageId, updateData) => {
    try {
      await updateDoc(doc(db, 'slider', imageId), updateData);
      setSliderImages(prev => prev.map(image => 
        image.id === imageId ? { ...image, ...updateData } : image
      ));
    } catch (error) {
      console.error('Error updating slider image:', error);
      throw error;
    }
  };

  const deleteSliderImage = async (imageId) => {
    try {
      await deleteDoc(doc(db, 'slider', imageId));
      setSliderImages(prev => prev.filter(image => image.id !== imageId));
    } catch (error) {
      console.error('Error deleting slider image:', error);
      throw error;
    }
  };

  // Ads CRUD operations
  const addAd = async (adData) => {
    try {
      const docRef = await addDoc(collection(db, 'ads'), adData);
      const newAd = { id: docRef.id, ...adData };
      setAds(prev => [...prev, newAd]);
      return newAd;
    } catch (error) {
      console.error('Error adding ad:', error);
      throw error;
    }
  };

  const updateAd = async (adId, updateData) => {
    try {
      await updateDoc(doc(db, 'ads', adId), updateData);
      setAds(prev => prev.map(ad => 
        ad.id === adId ? { ...ad, ...updateData } : ad
      ));
    } catch (error) {
      console.error('Error updating ad:', error);
      throw error;
    }
  };

  const deleteAd = async (adId) => {
    try {
      await deleteDoc(doc(db, 'ads', adId));
      setAds(prev => prev.filter(ad => ad.id !== adId));
    } catch (error) {
      console.error('Error deleting ad:', error);
      throw error;
    }
  };

  const value = {
    products,
    sliderImages,
    ads,
    loading,
    fetchProducts,
    fetchSliderImages,
    fetchAds,
    addProduct,
    updateProduct,
    deleteProduct,
    addSliderImage,
    updateSliderImage,
    deleteSliderImage,
    addAd,
    updateAd,
    deleteAd,
    setSliderImages,
    setAds
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};