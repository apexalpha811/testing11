import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 border-t border-white/5 relative bg-black/50 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center gap-2 text-xl font-bold tracking-widest uppercase text-white">
                <div>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">APEX</span> ALPHA AI
                </div>
                <img src="Logo/apex-logo.png" alt="APEX ALPHA AI Logo" className="h-[2em] w-auto object-contain" />
              </div>
            </div>
            <p className="text-gray-400 max-w-sm">
              Helping expert consultants and agencies scale past $50k/mo with data-driven LinkedIn systems.
            </p>
          </div>

          <div className="flex flex-wrap gap-8 md:justify-end">
            <a href="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Case Studies</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Methodology</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Pricing</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Login</a>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © 2025 Growth Intelligence. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm text-gray-600">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
