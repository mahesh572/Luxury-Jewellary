import React, { useState } from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Send } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const footerLinks = {
    "Shop": ["Rings", "Necklaces", "Earrings", "Bracelets", "Watches", "Gift Cards"],
    "Services": ["Custom Design", "Repairs", "Sizing", "Cleaning", "Appraisals", "Insurance"],
    "About": ["Our Story", "Craftsmen", "Materials", "Sustainability", "Press", "Careers"],
    "Support": ["Contact Us", "Shipping", "Returns", "Size Guide", "Care Instructions", "FAQ"]
  };

  const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Twitter, href: "#", name: "Twitter" }
  ];

  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black">
      {/* Newsletter Section */}
      <div className="border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-8 lg:space-y-0">
            <div className="text-center lg:text-left">
              <h3 className="text-3xl font-bold text-white mb-2">
                Stay Updated with <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">Luxe</span>
              </h3>
              <p className="text-gray-300 text-lg">
                Get exclusive access to new collections, special offers, and jewelry care tips.
              </p>
            </div>
            
            <div className="w-full max-w-md">
              <form onSubmit={handleNewsletterSubmit} className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-4 pr-16 py-4 bg-slate-800/50 border border-slate-600 rounded-full text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 rounded-full hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 hover:scale-110"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              
              {isSubscribed && (
                <p className="text-green-400 text-sm mt-2 text-center animate-fade-in">
                  Thank you for subscribing! 🎉
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 bg-clip-text text-transparent mb-4">
                Luxe Jewelry
              </h2>
              <p className="text-gray-300 leading-relaxed">
                Creating timeless pieces that celebrate life's most precious moments. 
                Each piece is meticulously crafted with the finest materials and attention to detail.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone className="w-5 h-5 text-yellow-400" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="w-5 h-5 text-yellow-400" />
                <span>hello@luxejewelry.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <MapPin className="w-5 h-5 text-yellow-400" />
                <span>123 Diamond Street, NYC</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-3 bg-slate-800 rounded-full text-gray-300 hover:text-yellow-400 hover:bg-slate-700 transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="space-y-4">
              <h4 className="text-white font-semibold text-lg border-b border-yellow-400/30 pb-2">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 hover:translate-x-1 transform inline-block"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2025 Luxe Jewelry. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors duration-300">
                Shipping Info
              </a>
            </div>
            
            <div className="flex items-center space-x-4">
              <img src="https://images.pexels.com/photos/164636/pexels-photo-164636.jpeg?auto=compress&cs=tinysrgb&w=40&h=25" alt="Visa" className="h-6 opacity-60" />
              <img src="https://images.pexels.com/photos/164636/pexels-photo-164636.jpeg?auto=compress&cs=tinysrgb&w=40&h=25" alt="Mastercard" className="h-6 opacity-60" />
              <img src="https://images.pexels.com/photos/164636/pexels-photo-164636.jpeg?auto=compress&cs=tinysrgb&w=40&h=25" alt="PayPal" className="h-6 opacity-60" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;