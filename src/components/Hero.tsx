import { Button } from "./ui/button";
import { LottieAnimation } from "./LottieAnimation";

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative pt-32 pb-20 px-6 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Content */}
          <div className="space-y-8">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-tight font-poppins">
              Learn Anything,{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Your Way.
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-emerald-100/80 leading-relaxed max-w-2xl">
              Our AI generates personalized lessons with text, voice, and visuals to match your unique learning style.
            </p>
          </div>
          
          {/* Right column - Lottie animation */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-lg h-96 lg:h-[500px]">
              <LottieAnimation 
                src="https://lottie.host/72baa070-39a5-4a01-bf5a-08ff3abc4c5b/calreDajs0.lottie"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
        
        {/* Centered CTA button */}
        <div className="flex justify-center mt-16">
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-12 py-6 text-xl font-semibold shadow-2xl font-poppins"
            style={{ 
              filter: 'drop-shadow(0 0 20px rgba(16, 185, 129, 0.5))',
              boxShadow: '0 0 40px rgba(16, 185, 129, 0.3), 0 0 80px rgba(20, 184, 166, 0.2)'
            }}
          >
            Start Learning for Free
          </Button>
        </div>
        
        {/* Background decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-emerald-500/5 to-teal-500/5 rounded-full blur-3xl -z-10"></div>
      </div>
    </section>
  );
}