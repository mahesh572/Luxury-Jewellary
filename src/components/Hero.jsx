import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Geometric Decoration */}
      <div className="absolute top-1/4 right-8 w-24 h-24 border border-yellow-400/30 rotate-45 animate-spin-slow"></div>
      <div className="absolute bottom-1/4 left-8 w-16 h-16 border border-yellow-400/20 rotate-12 animate-bounce-slow"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col lg:flex-row items-center justify-between space-y-12 lg:space-y-0 lg:space-x-12">
          {/* Content */}
          <div className="flex-1 space-y-8">
            {/* Subtitle */}
            <div className="flex items-center justify-center lg:justify-start space-x-2 text-yellow-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="text-sm uppercase tracking-wider font-medium">Luxury Collection</span>
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight">
              <span className="block text-white mb-2">Discover Your</span>
              <span className="block bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent italic font-light">
                Brilliance
              </span>
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Explore our exquisite collection of handcrafted jewelry. Each piece tells a story of elegance, 
              passion, and timeless beauty designed to celebrate life's most precious moments.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 font-semibold rounded-full hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25">
                <span className="flex items-center space-x-2">
                  <span>Shop Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </button>
              
              <button className="px-8 py-4 border-2 border-yellow-400 text-yellow-400 font-semibold rounded-full hover:bg-yellow-400 hover:text-slate-900 transition-all duration-300 transform hover:scale-105">
                View Catalog
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center justify-center lg:justify-start space-x-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">10K+</div>
                <div className="text-gray-400 text-sm">Happy Customers</div>
              </div>
              <div className="w-px h-8 bg-gray-600"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">50+</div>
                <div className="text-gray-400 text-sm">Unique Designs</div>
              </div>
              <div className="w-px h-8 bg-gray-600"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400">25 Years</div>
                <div className="text-gray-400 text-sm">Experience</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 lg:max-w-lg">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-all duration-300"></div>
                <div className="relative bg-gradient-to-br from-slate-700 to-slate-800 rounded-2xl p-8 shadow-2xl transform group-hover:scale-105 transition-all duration-500">
                  <img
                    src="https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Luxury Jewelry"
                    className="w-full h-64 lg:h-80 object-cover rounded-xl"
                  />
                  
                  {/* Floating Offer Badge */}
                  <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 px-6 py-3 rounded-full font-bold text-sm shadow-2xl animate-bounce-slow">
                    40% OFF
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute top-4 -left-4 w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full opacity-70 animate-float"></div>
              <div className="absolute bottom-8 -right-2 w-8 h-8 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full opacity-70 animate-float-delay"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-yellow-400 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-yellow-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;