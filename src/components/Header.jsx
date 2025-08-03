import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, Menu, X, User, Heart, ChevronDown, Sparkles } from 'lucide-react';

const Header = ({ cartItems, onCartToggle }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { 
      name: 'Collections', 
      href: '#collections',
      dropdown: ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Watches']
    },
    { name: 'New Arrivals', href: '#new' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleDropdown = (itemName) => {
    setActiveDropdown(activeDropdown === itemName ? null : itemName);
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 text-center py-2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-transparent to-yellow-400/10"></div>
        <div className="relative flex items-center justify-center space-x-2">
          <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
          <span className="text-yellow-400 text-sm font-medium tracking-wide">
            Free shipping on orders over $1,000 • Limited time offer
          </span>
          <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-slate-900/95 backdrop-blur-xl shadow-2xl shadow-slate-900/50' 
          : 'bg-gradient-to-r from-slate-900 via-slate-800 to-teal-900'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex-shrink-0 group">
              <div className="relative">
                <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 cursor-pointer">
                  Luxe
                </h1>
                <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
              <p className="text-xs text-gray-400 tracking-[0.2em] uppercase mt-1">Jewelry</p>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <div key={item.name} className="relative group">
                  <button
                    onClick={() => handleDropdown(item.name)}
                    className="flex items-center space-x-1 text-gray-300 hover:text-yellow-400 transition-all duration-300 font-medium tracking-wide py-2 group"
                  >
                    <span className="relative">
                      {item.name}
                      <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                    </span>
                    {item.dropdown && (
                      <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${
                        activeDropdown === item.name ? 'rotate-180' : ''
                      }`} />
                    )}
                  </button>
                  
                  {/* Dropdown Menu */}
                  {item.dropdown && activeDropdown === item.name && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-slate-800/95 backdrop-blur-xl rounded-xl shadow-2xl border border-slate-700/50 py-2 animate-slide-up">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem}
                          href="#"
                          className="block px-4 py-3 text-gray-300 hover:text-yellow-400 hover:bg-slate-700/50 transition-all duration-300 text-sm"
                        >
                          {subItem}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Search Bar */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8">
              <div className={`relative w-full transition-all duration-500 ${
                isSearchFocused ? 'scale-105 shadow-lg shadow-yellow-400/20' : ''
              }`}>
                <input
                  type="text"
                  placeholder="Search luxury jewelry..."
                  className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-slate-600/50 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 focus:border-yellow-400/50 transition-all duration-300 backdrop-blur-sm"
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                />
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                  <Search className="text-gray-400 w-5 h-5" />
                </div>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <kbd className="px-2 py-1 text-xs text-gray-500 bg-slate-700 rounded border border-slate-600">⌘K</kbd>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              {/* Mobile Search */}
              <button className="lg:hidden p-2 text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:scale-110 hover:bg-slate-800/50 rounded-full">
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <button className="hidden sm:block relative p-2 text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:scale-110 hover:bg-slate-800/50 rounded-full group">
                <Heart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold text-[10px]">
                  3
                </span>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  Wishlist
                </div>
              </button>

              {/* User Account */}
              <button className="hidden sm:block relative p-2 text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:scale-110 hover:bg-slate-800/50 rounded-full group">
                <User className="w-5 h-5" />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  Account
                </div>
              </button>

              {/* Shopping Cart */}
              <button
                onClick={onCartToggle}
                className="relative p-2 text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:scale-110 hover:bg-slate-800/50 rounded-full group"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">
                    {cartItems}
                  </span>
                )}
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                  Cart ({cartItems})
                </div>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-gray-300 hover:text-yellow-400 transition-all duration-300 hover:scale-110 hover:bg-slate-800/50 rounded-full"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden transition-all duration-500 ease-in-out ${
            isMobileMenuOpen 
              ? 'max-h-96 opacity-100 pb-6' 
              : 'max-h-0 opacity-0 pb-0'
          } overflow-hidden`}>
            <div className="px-2 pt-4 space-y-2 bg-slate-800/30 backdrop-blur-sm rounded-2xl mt-4 border border-slate-700/30">
              {navigationItems.map((item) => (
                <div key={item.name}>
                  <a
                    href={item.href}
                    className="flex items-center justify-between px-4 py-3 text-gray-300 hover:text-yellow-400 hover:bg-slate-700/50 rounded-xl transition-all duration-300 group"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="font-medium">{item.name}</span>
                    {item.dropdown && <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />}
                  </a>
                  {item.dropdown && (
                    <div className="ml-4 space-y-1">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem}
                          href="#"
                          className="block px-4 py-2 text-sm text-gray-400 hover:text-yellow-400 hover:bg-slate-700/30 rounded-lg transition-all duration-300"
                        >
                          {subItem}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Mobile Search */}
              <div className="px-4 py-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search luxury jewelry..."
                    className="w-full pl-10 pr-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400/50 backdrop-blur-sm"
                  />
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                </div>
              </div>

              {/* Mobile Actions */}
              <div className="flex items-center justify-center space-x-6 px-4 py-3">
                <button className="flex flex-col items-center space-y-1 text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  <Heart className="w-5 h-5" />
                  <span className="text-xs">Wishlist</span>
                </button>
                <button className="flex flex-col items-center space-y-1 text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                  <User className="w-5 h-5" />
                  <span className="text-xs">Account</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Bottom Border */}
        <div className="h-px bg-gradient-to-r from-transparent via-yellow-400/30 to-transparent"></div>
      </header>

      {/* Backdrop for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Header;