import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Mail, Lock, ArrowLeft } from 'lucide-react';
import { createAdminUser, createAdminUserDocument, createTempAdminUser } from '../utils/createAdminUser';
import { checkUserPermissions, testFirestoreAccess } from '../utils/checkPermissions';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login, user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);
      // Redirect based on admin status
      if (result.isAdmin) {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } catch (error) {
      let errorMessage = 'Failed to log in. Please check your credentials.';
      
      if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Invalid email or password. Please check your credentials.';
      } else if (error.code === 'auth/user-not-found') {
        errorMessage = 'User not found. Please create an account first.';
      } else if (error.code === 'auth/too-many-requests') {
        errorMessage = 'Too many failed attempts. Please try again later.';
      }
      
      setError(errorMessage);
      console.error('Login error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Demo admin credentials helper
  const useAdminCredentials = () => {
    setEmail('admin@shoppro.com');
    setPassword('admin123');
  };

  // Use temporary admin credentials
  const useTempAdminCredentials = () => {
    setEmail('test@admin.com');
    setPassword('admin123');
  };

  // Direct access to admin dashboard (development only)
  const directAdminAccess = () => {
    // Set temporary admin state
    localStorage.setItem('tempAdmin', 'true');
    navigate('/admin');
  };

  // Create admin user if it doesn't exist
  const handleCreateAdmin = async () => {
    try {
      setLoading(true);
      await createAdminUser();
      setError('');
      alert('Admin user created successfully! You can now log in with admin@shoppro.com / admin123');
    } catch (error) {
      setError('Failed to create admin user: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Check current user admin status
  const checkAdminStatus = () => {
    if (user) {
      console.log('Current user:', {
        email: user.email,
        uid: user.uid,
        isAdmin: isAdmin
      });
      alert(`User: ${user.email}\nAdmin: ${isAdmin ? 'Yes' : 'No'}`);
    } else {
      alert('No user logged in');
    }
  };

  // Create admin user document manually
  const handleCreateAdminDocument = async () => {
    if (!user) {
      alert('Please log in first');
      return;
    }
    
    try {
      setLoading(true);
      await createAdminUserDocument(user.uid);
      setError('');
      alert('Admin user document created successfully! Please refresh the page.');
    } catch (error) {
      setError('Failed to create admin document: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Create temporary admin user
  const handleCreateTempAdmin = async () => {
    try {
      setLoading(true);
      await createTempAdminUser();
      setError('');
      alert('Temporary admin user created! Use test@admin.com / admin123 to log in');
    } catch (error) {
      setError('Failed to create temporary admin: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Check user permissions
  const handleCheckPermissions = async () => {
    try {
      const permissions = await checkUserPermissions();
      console.log('User permissions:', permissions);
      alert(`Permissions check:\nAuthenticated: ${permissions.isAuthenticated}\nAdmin: ${permissions.isAdmin}\nUID: ${permissions.uid}\nEmail: ${permissions.email}`);
    } catch (error) {
      console.error('Error checking permissions:', error);
      alert('Error checking permissions: ' + error.message);
    }
  };

  // Test Firestore access
  const handleTestFirestore = async () => {
    try {
      await testFirestoreAccess();
      alert('Firestore access test completed. Check console for details.');
    } catch (error) {
      console.error('Error testing Firestore:', error);
      alert('Error testing Firestore: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-purple-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Back to Home Link */}
        <Link 
          to="/" 
          className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 border border-white/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h1>
            <p className="text-gray-600">Sign in to your account</p>
            {user && (
              <div className="mt-4 p-2 bg-gray-100 rounded text-sm">
                <p>Logged in as: {user.email}</p>
                <p>Admin status: {isAdmin ? 'Yes' : 'No'}</p>
              </div>
            )}
          </div>

          {/* Demo Credentials Helper */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 mb-2">Demo Credentials:</p>
            <div className="flex gap-2 mb-2">
              <button
                type="button"
                onClick={useAdminCredentials}
                className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors"
              >
                Use Admin Account
              </button>
              <button
                type="button"
                onClick={useTempAdminCredentials}
                className="text-xs bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 transition-colors"
              >
                Use Temp Admin
              </button>
              <button
                type="button"
                onClick={handleCreateAdmin}
                disabled={loading}
                className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create Admin User'}
              </button>
              <button
                type="button"
                onClick={handleCreateTempAdmin}
                disabled={loading}
                className="text-xs bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create Temp Admin'}
              </button>
              <button
                type="button"
                onClick={checkAdminStatus}
                className="text-xs bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition-colors"
              >
                Check Status
              </button>
              {user && (
                <button
                  type="button"
                  onClick={handleCreateAdminDocument}
                  disabled={loading}
                  className="text-xs bg-orange-600 text-white px-3 py-1 rounded hover:bg-orange-700 transition-colors disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Make Admin'}
                </button>
              )}
              <button
                type="button"
                onClick={directAdminAccess}
                className="text-xs bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition-colors"
              >
                Direct Access
              </button>
              <button
                type="button"
                onClick={handleCheckPermissions}
                className="text-xs bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700 transition-colors"
              >
                Check Permissions
              </button>
              <button
                type="button"
                onClick={handleTestFirestore}
                className="text-xs bg-teal-600 text-white px-3 py-1 rounded hover:bg-teal-700 transition-colors"
              >
                Test Firestore
              </button>
            </div>
            <p className="text-xs text-blue-600">Admin: admin@shoppro.com | Password: admin123</p>
            <p className="text-xs text-indigo-600">Temp Admin: test@admin.com | Password: admin123</p>
            <p className="text-xs text-blue-500 mt-1">Click "Create Temp Admin" then "Use Temp Admin" to access dashboard quickly.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white py-3 rounded-lg font-semibold hover:from-primary-700 hover:to-primary-800 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don't have an account?{' '}
              <Link to="/signup" className="text-primary-600 hover:text-primary-700 font-medium">
                Create Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;