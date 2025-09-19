import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Mail, MessageCircle, Phone, MapPin } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Get in touch via email",
    contact: "hello@codevaulttutor.com"
  },
  {
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat with our support team",
    contact: "Available 24/7"
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak with our team",
    contact: "+1 (555) 123-4567"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Our headquarters",
    contact: "San Francisco, CA"
  }
];

export function Contact() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-poppins">
            Get in{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-xl text-emerald-100/80 max-w-2xl mx-auto">
            Have questions about our AI tutor? Need help getting started? We're here to help!
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-white/5 backdrop-blur-sm border border-emerald-400/20">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-white font-poppins">Send us a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-emerald-100">First Name</Label>
                  <Input
                    id="firstName"
                    placeholder="Your first name"
                    className="bg-white/10 border-emerald-400/30 text-white placeholder:text-emerald-200/60 focus:border-emerald-400/70"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-emerald-100">Last Name</Label>
                  <Input
                    id="lastName"
                    placeholder="Your last name"
                    className="bg-white/10 border-emerald-400/30 text-white placeholder:text-emerald-200/60 focus:border-emerald-400/70"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email" className="text-emerald-100">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@example.com"
                  className="bg-white/10 border-emerald-400/30 text-white placeholder:text-emerald-200/60 focus:border-emerald-400/70"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-emerald-100">Subject</Label>
                <Input
                  id="subject"
                  placeholder="How can we help you?"
                  className="bg-white/10 border-emerald-400/30 text-white placeholder:text-emerald-200/60 focus:border-emerald-400/70"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message" className="text-emerald-100">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us more about your question or request..."
                  rows={5}
                  className="bg-white/10 border-emerald-400/30 text-white placeholder:text-emerald-200/60 focus:border-emerald-400/70"
                />
              </div>
              
              <Button 
                className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 py-3 font-poppins"
                style={{ 
                  filter: 'drop-shadow(0 0 20px rgba(16, 185, 129, 0.5))',
                  boxShadow: '0 0 40px rgba(16, 185, 129, 0.3), 0 0 80px rgba(20, 184, 166, 0.2)'
                }}
              >
                Send Message
              </Button>
            </CardContent>
          </Card>
          
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6 font-poppins">Other Ways to Reach Us</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="bg-white/5 backdrop-blur-sm border border-emerald-400/20 hover:border-emerald-400/40 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-white mb-1 font-poppins">{info.title}</h4>
                          <p className="text-emerald-100/70 text-sm mb-2">{info.description}</p>
                          <p className="text-emerald-400 font-medium">{info.contact}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            <Card className="bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-400/30">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold text-white mb-4 font-poppins">Quick Response Promise</h3>
                <p className="text-emerald-100/80 mb-4">
                  We typically respond to all inquiries within 2 hours during business hours, 
                  and within 24 hours on weekends.
                </p>
                <p className="text-emerald-300 font-semibold">Business Hours: Mon-Fri 9AM-6PM PST</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}