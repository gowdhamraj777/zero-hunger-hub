import { Heart, Mail, Share2, Globe, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-50 pt-16 pb-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
               <img 
                src="/logo.png" 
                alt="Logo" 
                className="h-10 w-auto object-contain rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800" 
              />
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-slate-50">Zero Hunger Hub</span>
            </div>
            <p className="text-slate-500 max-w-sm mb-6">
              A Robinhood policy initiative. We take from excess and give to those in need, creating a sustainable bridge to end hunger.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 hover:bg-primary hover:text-white transition-colors">
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">How it Works</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Features</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Impact</a></li>
              <li><a href="#" className="text-slate-500 hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 mb-4">Contact</h4>
            <ul className="space-y-3 text-slate-500">
              <li>Support: help@zerohungerhub.org</li>
              <li>Partnerships: partner@zerohungerhub.org</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Compassion Way,<br/>San Francisco, CA</li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-slate-200 text-center text-slate-500 text-sm flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Zero Hunger Hub. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
