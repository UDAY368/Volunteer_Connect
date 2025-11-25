
import React, { useState } from 'react';
import { X, Mail, Lock, LogIn, Loader2, ArrowRight, Phone, Eye, EyeOff } from 'lucide-react';

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignIn: () => void;
  onSwitchToSignUp: () => void;
}

export const SignInModal: React.FC<SignInModalProps> = ({ isOpen, onClose, onSignIn, onSwitchToSignUp }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API Call
    setTimeout(() => {
      setIsLoading(false);
      if (forgotPasswordMode) {
        alert(`Password reset link sent to ${identifier}`);
        setForgotPasswordMode(false);
      } else {
        onSignIn();
        onClose();
      }
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative flex flex-col">
        
        {/* Header */}
        <div className="px-8 pt-8 pb-6 text-center">
          <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-orange-600 shadow-sm transform rotate-3">
            <LogIn size={32} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            {forgotPasswordMode ? 'Reset Password' : 'Welcome Back'}
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            {forgotPasswordMode 
              ? 'Enter your email or phone to receive a reset link.' 
              : 'Sign in to continue your seva journey.'}
          </p>
        </div>

        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X size={20} />
        </button>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-5">
          
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Email or Phone</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-orange-500 transition-colors">
                <Mail size={18} />
              </div>
              <input 
                type="text" 
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {!forgotPasswordMode && (
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-slate-700">Password</label>
                <button 
                  type="button"
                  onClick={() => setForgotPasswordMode(true)}
                  className="text-xs font-bold text-orange-600 hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-orange-500 transition-colors">
                  <Lock size={18} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          )}

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all shadow-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
          >
            {isLoading ? (
              <Loader2 size={18} className="animate-spin" /> 
            ) : forgotPasswordMode ? (
              'Send Reset Link'
            ) : (
              <>Sign In <ArrowRight size={18} /></>
            )}
          </button>

          {!forgotPasswordMode && (
            <div className="text-center pt-2">
              <p className="text-sm text-slate-500">
                Don't have an account?{' '}
                <button 
                  type="button" 
                  onClick={() => { onClose(); onSwitchToSignUp(); }}
                  className="font-bold text-orange-600 hover:text-orange-700 hover:underline"
                >
                  Create Profile
                </button>
              </p>
            </div>
          )}
          
          {forgotPasswordMode && (
            <button 
              type="button"
              onClick={() => setForgotPasswordMode(false)}
              className="w-full text-center text-sm font-medium text-slate-500 hover:text-slate-800"
            >
              Back to Sign In
            </button>
          )}

        </form>
      </div>
    </div>
  );
};
