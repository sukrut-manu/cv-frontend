import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for getting started",
    features: [
      "3 AI tutoring sessions per week",
      "Basic learning paths",
      "Community access",
      "Mobile app access"
    ]
  },
  {
    name: "Pro",
    price: "$19",
    description: "For serious learners",
    features: [
      "Unlimited AI tutoring sessions",
      "Advanced learning paths",
      "Priority support",
      "Custom projects",
      "Progress analytics",
      "Offline content"
    ],
    popular: true
  },
  {
    name: "Team",
    price: "$49",
    description: "For teams and organizations",
    features: [
      "Everything in Pro",
      "Team management",
      "Custom integrations",
      "Advanced analytics",
      "Dedicated support",
      "SSO integration"
    ]
  }
];

export function Pricing() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-poppins">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Learning Plan
            </span>
          </h2>
          <p className="text-xl text-emerald-100/80 max-w-2xl mx-auto">
            Start free and upgrade as your skills grow. All plans include access to our AI tutor.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={`relative bg-white/5 backdrop-blur-sm border-emerald-400/20 hover:border-emerald-400/40 transition-all duration-300 ${
                plan.popular ? 'ring-2 ring-emerald-400/50 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-white font-poppins">{plan.name}</CardTitle>
                <div className="flex items-center justify-center space-x-1">
                  <span className="text-4xl font-bold text-emerald-400">{plan.price}</span>
                  <span className="text-emerald-200/70">/month</span>
                </div>
                <p className="text-emerald-100/70">{plan.description}</p>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                      <span className="text-emerald-100/80">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full py-3 font-poppins ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white' 
                      : 'bg-white/10 border border-emerald-400/30 text-white hover:bg-emerald-500/20'
                  }`}
                >
                  {plan.name === 'Free' ? 'Get Started' : 'Start Free Trial'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}