import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, MessageCircle, Phone, Mail, MapPin, ExternalLink, Building } from 'lucide-react';

const Footer = () => {
  const currentYear = 2026;

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'UPVC Spraying', path: '/services/upvc' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="bg-primary text-white border-t border-secondary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4 group">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center transition-colors duration-300">
                <span className="text-white font-bold text-xl">SW</span>
              </div>
              <span className="text-lg font-bold text-white">
                Spray Works
              </span>
            </div>
            <p className="text-sm text-gray-300 mb-6">
              Professional spray painting solutions for homes and businesses across Cheshire & the UK. Transform your property with vibrant, durable finishes.
            </p>
            <div className="flex space-x-3 mb-6">
              <a
                href="https://wa.me/448081725399"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-accent transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/spraypaintnearmesprayworks"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-white hover:bg-accent transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <div className="space-y-3">
              <a 
                href="https://www.getfoundnow.co.uk" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-gray-400 hover:text-accent transition-all duration-300 group"
              >
                <ExternalLink className="w-3 h-3 group-hover:scale-110 transition-transform" />
                <span>Site created by Get Found Now</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <span className="text-lg font-semibold text-white mb-4 block border-b border-white/10 pb-2">
              Quick Links
            </span>
            <nav className="space-y-2 mt-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block text-sm text-gray-300 hover:text-accent hover:translate-x-1 transition-all duration-300"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <span className="text-lg font-semibold text-white mb-4 block border-b border-white/10 pb-2">
              Contact Us
            </span>
            <div className="space-y-4 mt-2">
              <a
                href="tel:08081725399"
                className="flex items-center space-x-3 text-sm text-gray-300 hover:text-accent transition-colors group"
              >
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-accent transition-all duration-300 shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <span className="group-hover:underline font-medium">0808 172 5399</span>
              </a>
              <a
                href="mailto:info@spraypaintingnearme.co.uk"
                className="flex items-center space-x-3 text-sm text-gray-300 hover:text-accent transition-colors group"
              >
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-accent transition-all duration-300 shrink-0">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                <span className="group-hover:underline break-all">info@spraypaintingnearme.co.uk</span>
              </a>
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span>Cheshire & UK</span>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div>
            <span className="text-lg font-semibold text-white mb-4 block border-b border-white/10 pb-2">
              Business Hours
            </span>
            <div className="space-y-2 text-sm text-gray-300 mt-2">
              <div className="flex justify-between">
                <span>Monday - Friday:</span>
                <span className="font-medium text-accent">8am - 6pm</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday:</span>
                <span className="font-medium text-accent">9am - 4pm</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-medium text-gray-500">Closed</span>
              </div>
            </div>
          </div>
        </div>

        {/* Company Details Section */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/5 p-6 rounded-xl">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Building className="w-5 h-5 text-accent" />
                <h4 className="text-white font-bold text-lg">We Spray Group Ltd</h4>
              </div>
              <p className="text-gray-300 text-sm mb-1">
                <span className="text-gray-400">Trading As:</span> Spray Painting Near Me - Spray Works
              </p>
              <p className="text-gray-300 text-sm">
                <span className="text-gray-400">Company Number:</span> 15704199
              </p>
            </div>
            
            <div className="flex flex-col md:justify-center items-start md:items-end gap-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Suite+2A,+Millbrook+Business+Centre,+Floats+Road,+Manchester,+M23+9YJ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start text-sm text-gray-300 hover:text-accent transition-colors duration-300 group text-left md:text-right"
              >
                <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mr-3 md:ml-3 md:mr-0 md:order-last group-hover:bg-accent transition-all shrink-0">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="leading-relaxed">
                  Suite 2A, Millbrook Business Centre,<br />
                  Floats Road, Manchester, M23 9YJ
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} We Spray Group Ltd. All rights reserved. Professional Solutions.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;