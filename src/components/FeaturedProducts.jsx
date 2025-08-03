import React, { useState } from 'react';
import { Heart, ShoppingCart, Eye, Star } from 'lucide-react';

const FeaturedProducts = ({ onAddToCart }) => {
  const [favorites, setFavorites] = useState(new Set());
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Diamond Elegance Ring",
      price: 2450,
      originalPrice: 2800,
      image: "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Rings",
      rating: 4.9,
      reviews: 127
    },
    {
      id: 2,
      name: "Golden Pearl Necklace",
      price: 1850,
      originalPrice: 2200,
      image: "https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Necklaces",
      rating: 4.8,
      reviews: 89
    },
    {
      id: 3,
      name: "Sapphire Drop Earrings",
      price: 1200,
      originalPrice: 1500,
      image: "https://images.pexels.com/photos/1445930/pexels-photo-1445930.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Earrings",
      rating: 4.7,
      reviews: 156
    },
    {
      id: 4,
      name: "Vintage Gold Bracelet",
      price: 980,
      originalPrice: 1300,
      image: "https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Bracelets",
      rating: 4.9,
      reviews: 203
    },
    {
      id: 5,
      name: "Ruby Crown Tiara",
      price: 3200,
      originalPrice: 4000,
      image: "https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Accessories",
      rating: 5.0,
      reviews: 45
    },
    {
      id: 6,
      name: "Emerald Tennis Bracelet",
      price: 2100,
      originalPrice: 2600,
      image: "https://images.pexels.com/photos/1445930/pexels-photo-1445930.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Bracelets",
      rating: 4.8,
      reviews: 98
    }
  ];

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  return (
    <section id="collections" className="py-20 bg-gradient-to-b from-slate-900 to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Featured <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent italic">Collection</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            Discover our handpicked selection of exquisite jewelry pieces, each crafted with precision and designed to capture hearts.
          </p>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'].map((filter) => (
              <button
                key={filter}
                className="px-6 py-2 bg-slate-700/50 text-gray-300 rounded-full hover:bg-gradient-to-r hover:from-yellow-400 hover:to-yellow-500 hover:text-slate-900 transition-all duration-300 font-medium"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-2xl hover:shadow-yellow-500/10 transition-all duration-500 transform hover:-translate-y-2"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay Actions */}
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center space-x-4 transition-all duration-300 ${hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'}`}>
                  <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-yellow-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-110">
                    <Eye className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-yellow-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-110"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </button>
                </div>

                {/* Sale Badge */}
                {product.originalPrice > product.price && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    SALE
                  </div>
                )}

                {/* Favorite Button */}
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full transition-all duration-300 hover:scale-110"
                >
                  <Heart 
                    className={`w-5 h-5 transition-all duration-300 ${
                      favorites.has(product.id) 
                        ? 'text-red-500 fill-red-500' 
                        : 'text-white hover:text-red-400'
                    }`}
                  />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-6 space-y-4">
                {/* Category & Rating */}
                <div className="flex items-center justify-between">
                  <span className="text-yellow-400 text-sm font-medium tracking-wide uppercase">
                    {product.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-gray-300 text-sm">{product.rating}</span>
                    <span className="text-gray-500 text-sm">({product.reviews})</span>
                  </div>
                </div>

                {/* Product Name */}
                <h3 className="text-white text-xl font-semibold group-hover:text-yellow-400 transition-colors duration-300">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="flex items-center space-x-3">
                  <span className="text-yellow-400 text-2xl font-bold">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-gray-500 text-lg line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={() => onAddToCart(product)}
                  className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 font-semibold rounded-full hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-4 border-2 border-yellow-400 text-yellow-400 font-semibold rounded-full hover:bg-yellow-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;