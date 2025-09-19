import { Button } from "./ui/button";
import { ChevronRight, Star } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-400/30 rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center justify-center space-x-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
              ))}
              <span className="text-emerald-200 ml-2">Trusted by 10,000+ learners</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-poppins">
              Ready to{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Transform
              </span>{" "}
              Your Coding Skills?
            </h2>
            
            <p className="text-xl text-emerald-100/80 mb-8 max-w-2xl mx-auto">
              Join thousands of developers who are already accelerating their learning 
              with AI-powered tutoring. Start your journey today.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 px-8 py-4 text-lg font-poppins"
              >
                Get Started Free
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              
              <div className="text-sm text-emerald-300/70">
                No credit card required • 7-day free trial
              </div>
            </div>
          </div>
          
          {/* Background decorations */}
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-4 left-4 w-32 h-32 bg-emerald-500 rounded-full blur-2xl"></div>
            <div className="absolute bottom-4 right-4 w-40 h-40 bg-teal-500 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}