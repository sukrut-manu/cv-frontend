import { Button } from "./ui/button";

interface HeaderProps {
  onNavigate: (section: string) => void;
  onSignIn: () => void;
  onGetStarted: () => void;
}

export function Header({ onNavigate, onSignIn, onGetStarted }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/90 to-emerald-900/90 backdrop-blur-md border-b border-emerald-400/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg flex items-center justify-center">
              <span className="text-gray-900 font-semibold text-sm">CV</span>
            </div>
            <span className="text-xl font-semibold text-white font-poppins">Code Vault Tutor</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate('features')} 
              className="text-emerald-200 hover:text-white transition-colors font-poppins"
            >
              Features
            </button>
            <button 
              onClick={() => onNavigate('pricing')} 
              className="text-emerald-200 hover:text-white transition-colors font-poppins"
            >
              Pricing
            </button>
            <button 
              onClick={() => onNavigate('about')} 
              className="text-emerald-200 hover:text-white transition-colors font-poppins"
            >
              About
            </button>
            <button 
              onClick={() => onNavigate('contact')} 
              className="text-emerald-200 hover:text-white transition-colors font-poppins"
            >
              Contact
            </button>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              onClick={onSignIn}
              className="text-white hover:bg-emerald-500/20 font-poppins"
            >
              Sign In
            </Button>
            <Button 
              onClick={onGetStarted}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 font-poppins"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}