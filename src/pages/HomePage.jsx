import { useEffect, useRef, useState } from 'react';
import Header from '../components/Header';
import ImageSlider from '../components/ImageSlider';
import AdsSection from '../components/AdsSection';
import ProductsGrid from '../components/ProductsGrid';

const HomePage = () => {
  const [showStickyHeader, setShowStickyHeader] = useState(false);
  const sentinelRef = useRef(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        // When sentinel is NOT visible, we scrolled past hero → show sticky header
        setShowStickyHeader(!entry.isIntersecting);
      },
      { root: null, threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Sticky header that appears after scrolling past the hero */}
      {showStickyHeader && <Header />}

      {/* Hero with slider that contains overlay header */}
      <section className="relative">
        <Header mode="overlay" />
        <div className="pt-0">
          <ImageSlider />
        </div>
        {/* Sentinel to detect when we leave the hero */}
        <div ref={sentinelRef} className="absolute bottom-0 left-0 h-px w-full pointer-events-none" />
      </section>

      {/* Ads Section */}
      <AdsSection />

      {/* Products Section */}
      <ProductsGrid />

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">ShopPro</h3>
              <p className="text-gray-400">
                Your trusted partner for premium products and exceptional service.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Electronics</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Accessories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gaming</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@shoppro.com</li>
                <li>Phone: +1 234 567 890</li>
                <li>Address: 123 Business St.</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 ShopPro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;