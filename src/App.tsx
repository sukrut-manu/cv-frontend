import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { Pricing } from "./components/Pricing";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { SignUpModal } from "./components/SignUpModal";
import { SignInModal } from "./components/SignInModal";

type Section = 'home' | 'features' | 'pricing' | 'about' | 'contact';

export default function App() {
  const [currentSection, setCurrentSection] = useState<Section>('home');
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);

  const handleNavigate = (section: Section) => {
    setCurrentSection(section);
  };

  const handleGetStarted = () => {
    setShowSignUpModal(true);
  };

  const handleSignIn = () => {
    setShowSignInModal(true);
  };

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'features':
        return <Features />;
      case 'pricing':
        return <Pricing />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      default:
        return (
          <>
            <Hero onGetStarted={handleGetStarted} />
            <Features />
            <CTA />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen text-white">
      <Header 
        onNavigate={handleNavigate} 
        onSignIn={handleSignIn}
        onGetStarted={handleGetStarted}
      />
      <main>
        {renderCurrentSection()}
      </main>
      <Footer />
      
      <SignUpModal 
        isOpen={showSignUpModal} 
        onClose={() => setShowSignUpModal(false)} 
      />
      <SignInModal 
        isOpen={showSignInModal} 
        onClose={() => setShowSignInModal(false)} 
      />
    </div>
  );
}