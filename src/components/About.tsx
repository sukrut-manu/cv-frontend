import { Card, CardContent } from "./ui/card";
import { Users, Target, Lightbulb, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We believe everyone deserves access to quality programming education, regardless of their background or learning style."
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description: "We're constantly pushing the boundaries of what's possible with AI-powered education technology."
  },
  {
    icon: Users,
    title: "Community Focused",
    description: "Learning is better together. We foster a supportive community where learners help each other grow."
  },
  {
    icon: Heart,
    title: "Student Success",
    description: "Your success is our success. We measure our impact by the careers we help launch and transform."
  }
];

export function About() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-poppins">
            About{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Code Vault Tutor
            </span>
          </h2>
          <p className="text-xl text-emerald-100/80 max-w-3xl mx-auto leading-relaxed">
            We're a team of educators, developers, and AI enthusiasts on a mission to revolutionize 
            how people learn programming. Founded in 2024, we've already helped thousands of students 
            achieve their coding dreams.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white font-poppins">Our Story</h3>
            <p className="text-emerald-100/80 leading-relaxed">
              Code Vault Tutor was born from a simple observation: traditional programming education 
              doesn't work for everyone. Some people learn best through visual examples, others through 
              hands-on practice, and many need a combination of approaches.
            </p>
            <p className="text-emerald-100/80 leading-relaxed">
              That's why we created an AI tutor that adapts to your unique learning style, providing 
              personalized explanations, interactive exercises, and real-time feedback that helps you 
              learn faster and retain more.
            </p>
          </div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl p-8 border border-emerald-400/30">
              <h4 className="text-2xl font-bold text-white mb-4 font-poppins">By the Numbers</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-400">10K+</div>
                  <div className="text-emerald-200/70">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-400">95%</div>
                  <div className="text-emerald-200/70">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-400">50+</div>
                  <div className="text-emerald-200/70">Languages</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-400">24/7</div>
                  <div className="text-emerald-200/70">AI Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card 
              key={index}
              className="bg-white/5 backdrop-blur-sm border border-emerald-400/20 hover:border-emerald-400/40 transition-all duration-300"
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 font-poppins">{value.title}</h3>
                <p className="text-emerald-100/70 text-sm leading-relaxed">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}