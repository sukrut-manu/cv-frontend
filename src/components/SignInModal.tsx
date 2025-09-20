import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Separator } from "./ui/separator";
import { X, ArrowLeft } from "lucide-react";
import { api } from "../lib/api";

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToSignUp: () => void;
}

export function SignInModal({ isOpen, onClose, onSwitchToSignUp }: SignInModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    console.log('🔐 Frontend SignIn: Starting login process...');

    try {
      console.log('📡 Frontend SignIn: Calling API login...');
      const response = await api.login({ email, password });
      console.log('📡 Frontend SignIn: API response:', {
        success: response.success,
        hasTokens: !!response.tokens,
        hasUser: !!response.user
      });

      if (response.success) {
        console.log('✅ Frontend SignIn: Login successful!');
        alert("Login successful! Redirecting to dashboard...");
        onClose();

        // Redirect to dashboard with token in URL params for seamless auth
        const token = response.tokens.accessToken;
        const refreshToken = response.tokens.refreshToken;
        const user = encodeURIComponent(JSON.stringify(response.user));
        const redirectUrl = `http://localhost:3001?token=${token}&refreshToken=${refreshToken}&user=${user}`;

        console.log('🔄 Frontend SignIn: Redirecting to dashboard:', redirectUrl);
        window.location.href = redirectUrl;
      } else {
        console.error('❌ Frontend SignIn: Login failed:', response.error);
        setError(response.error || "Login failed");
      }
    } catch (err: any) {
      console.error('❌ Frontend SignIn: Login error:', err);
      setError(err.message || "Login failed");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
        onClick={onClose}
      />
      
      {/* Modal */}
      <Card className="relative w-full max-w-md bg-gradient-to-br from-emerald-900/20 to-teal-900/20 backdrop-blur-md border border-emerald-400/30 shadow-2xl">
        {/* Back button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="absolute top-4 left-4 text-emerald-200 hover:text-white hover:bg-emerald-500/20"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        
        {/* Close button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="absolute top-4 right-4 text-emerald-200 hover:text-white hover:bg-emerald-500/20"
        >
          <X className="w-4 h-4" />
        </Button>
        
        <CardHeader className="text-center space-y-1 pb-8 pt-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-lg flex items-center justify-center">
              <span className="text-gray-900 font-semibold">CV</span>
            </div>
            <span className="text-2xl font-semibold text-white font-poppins">Code Vault Tutor</span>
          </div>
          <CardTitle className="text-3xl font-bold text-white font-poppins">Welcome Back</CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 text-sm text-red-300 bg-red-900/20 border border-red-400/30 rounded-md">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-emerald-100">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-white/10 border-emerald-400/30 text-white placeholder:text-emerald-200/60 focus:border-emerald-400/70 focus:ring-emerald-400/30"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-emerald-100">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-white/10 border-emerald-400/30 text-white placeholder:text-emerald-200/60 focus:border-emerald-400/70 focus:ring-emerald-400/30"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white border-0 py-3 text-lg font-semibold font-poppins disabled:opacity-50"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(16, 185, 129, 0.5))',
                boxShadow: '0 0 40px rgba(16, 185, 129, 0.3), 0 0 80px rgba(20, 184, 166, 0.2)'
              }}
            >
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-emerald-200/80">
              Don't have an account?{" "}
              <button
                onClick={onSwitchToSignUp}
                className="text-transparent bg-gradient-to-r from-emerald-300 to-teal-300 bg-clip-text hover:from-emerald-200 hover:to-teal-200 font-semibold transition-all cursor-pointer"
              >
                Sign Up
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}