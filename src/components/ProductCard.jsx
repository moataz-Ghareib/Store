import { useState } from 'react';
import { ExternalLink, Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleWhatsAppOrder = () => {
    if (product.whatsappLink) {
      window.open(product.whatsappLink, '_blank');
    } else {
      // Fallback WhatsApp link
      const message = `I want to order ${product.name}`;
      const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <div 
      className="relative bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Favorite Button */}
      <button
        onClick={() => setIsFavorite(!isFavorite)}
        className="absolute top-3 right-3 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-all"
      >
        <Heart 
          className={`h-5 w-5 transition-colors ${
            isFavorite ? 'text-red-500 fill-current' : 'text-gray-600'
          }`} 
        />
      </button>

      {/* Product Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isHovered ? 'scale-110' : 'scale-100'
          }`}
        />
        
        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="absolute bottom-4 left-4 right-4">
            <button
              onClick={handleWhatsAppOrder}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg flex items-center justify-center space-x-2 transform translate-y-4 opacity-0 animate-slide-in-bottom transition-all duration-300"
              style={{
                transform: isHovered ? 'translateY(0)' : 'translateY(16px)',
                opacity: isHovered ? 1 : 0
              }}
            >
              <ExternalLink className="h-4 w-4" />
              <span>Order via WhatsApp</span>
            </button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary-600">{product.price}</span>
          <button
            onClick={handleWhatsAppOrder}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm transition-colors flex items-center space-x-1"
          >
            <ExternalLink className="h-3 w-3" />
            <span>Order Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;