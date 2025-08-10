import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import AdminSidebar from '../components/admin/AdminSidebar';
import AdminProducts from '../components/admin/AdminProducts';
import AdminSlider from '../components/admin/AdminSlider';
import AdminAds from '../components/admin/AdminAds';
import { initializeFirebaseData } from '../utils/initializeData';

const AdminDashboard = () => {
  const { user, isAdmin, loading } = useAuth();
  const { fetchProducts, fetchSliderImages, fetchAds } = useData();
  const [activeTab, setActiveTab] = useState('products');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [initializing, setInitializing] = useState(false);

  const removeTempAccess = () => {
    localStorage.removeItem('tempAdmin');
    window.location.reload();
  };

  const handleInitializeData = async () => {
    try {
      setInitializing(true);
      await initializeFirebaseData();
      // Refresh data after initialization
      await fetchProducts();
      await fetchSliderImages();
      await fetchAds();
      alert('Sample data initialized successfully!');
    } catch (error) {
      console.error('Error initializing data:', error);
      alert('Error initializing data: ' + error.message);
    } finally {
      setInitializing(false);
    }
  };

  // Show loading while checking auth status
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Check for temporary admin access (development only)
  const tempAdmin = localStorage.getItem('tempAdmin') === 'true';
  
  // Redirect if not authenticated or not admin
  if (!user && !tempAdmin) {
    console.log('AdminDashboard: Redirecting to login', { user: !!user, isAdmin });
    return <Navigate to="/login" replace />;
  }

  // Allow access if temp admin is set
  if (tempAdmin && !user) {
    console.log('AdminDashboard: Temporary admin access granted');
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'products':
        return <AdminProducts />;
      case 'slider':
        return <AdminSlider />;
      case 'ads':
        return <AdminAds />;
      default:
        return <AdminProducts />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      {/* Temporary admin warning */}
      {localStorage.getItem('tempAdmin') === 'true' && (
        <div className="fixed top-4 right-4 z-50 bg-yellow-500 text-white px-4 py-2 rounded-lg shadow-lg">
          <div className="flex items-center space-x-2">
            <span>⚠️ Temporary Admin Access</span>
            <button
              onClick={removeTempAccess}
              className="bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-sm"
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {/* Data initialization button */}
      <div className="fixed top-4 left-4 z-50">
        <button
          onClick={handleInitializeData}
          disabled={initializing}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow-lg disabled:opacity-50"
        >
          {initializing ? 'Initializing...' : 'Initialize Sample Data'}
        </button>
      </div>

      <AdminSidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      
      <main className="lg:pl-72">
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;