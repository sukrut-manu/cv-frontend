import { Brain, Code, Zap, Target, Users, BookOpen } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI-Powered Tutoring",
    description: "Get personalized guidance and explanations tailored to your learning style and pace."
  },
  {
    icon: Code,
    title: "Interactive Coding",
    description: "Practice with real-world projects and receive instant feedback on your code."
  },
  {
    icon: Zap,
    title: "Instant Help",
    description: "Stuck on a problem? Get immediate assistance and explanations 24/7."
  },
  {
    icon: Target,
    title: "Personalized Path",
    description: "Follow a learning path designed specifically for your goals and skill level."
  },
  {
    icon: Users,
    title: "Community Support",
    description: "Join a vibrant community of learners and share your coding journey."
  },
  {
    icon: BookOpen,
    title: "Comprehensive Curriculum",
    description: "Access courses covering everything from basics to advanced programming concepts."
  }
];

export function Features() {
  return (
    <section id="features" className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-poppins">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Code Vault Tutor?
            </span>
          </h2>
          <p className="text-xl text-emerald-100/80 max-w-2xl mx-auto">
            Experience the future of programming education with our AI-powered platform 
            designed to accelerate your learning journey.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-emerald-400/20 rounded-2xl p-8 hover:bg-emerald-500/10 transition-all duration-300 hover:border-emerald-400/40"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4 font-poppins">{feature.title}</h3>
              <p className="text-emerald-100/70 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}