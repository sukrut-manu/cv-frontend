import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-emerald-400/20 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg flex items-center justify-center">
                <span className="text-gray-900 font-semibold text-sm">CV</span>
              </div>
              <span className="text-xl font-semibold text-white font-poppins">Code Vault Tutor</span>
            </div>
            <p className="text-emerald-200/70 mb-4">
              Empowering developers with AI-powered learning experiences.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-emerald-300/70 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-emerald-300/70 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-emerald-300/70 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-emerald-300/70 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 font-poppins">Product</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Features</a></li>
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Tutorials</a></li>
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Documentation</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 font-poppins">Company</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4 font-poppins">Support</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Community</a></li>
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-emerald-200/70 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-emerald-400/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-emerald-200/70 text-sm">
            © 2025 Code Vault Tutor. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-emerald-200/70 hover:text-white transition-colors text-sm">Privacy</a>
            <a href="#" className="text-emerald-200/70 hover:text-white transition-colors text-sm">Terms</a>
            <a href="#" className="text-emerald-200/70 hover:text-white transition-colors text-sm">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}