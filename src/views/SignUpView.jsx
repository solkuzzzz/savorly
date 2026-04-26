import React, { useState } from 'react';
import { Leaf, Eye, EyeOff, Github, Chrome, ChevronLeft } from 'lucide-react';

export const SignUpView = ({ onBack }) => {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen bg-white px-8 pt-12 pb-12 flex flex-col items-center">
      <button onClick={onBack} className="self-start p-2 -ml-2 text-gray-400">
        <ChevronLeft size={24} />
      </button>

      <div className="w-16 h-16 bg-sage-50 text-sage-500 rounded-2xl flex items-center justify-center mt-8 cursor-default">
        <Leaf size={32} fill="currentColor" />
      </div>

      <div className="text-center mt-8 space-y-2">
        <h1 className="text-3xl font-bold text-slate-800">Create account</h1>
        <p className="text-gray-400 text-sm">Please enter your details to sign up.</p>
      </div>

      <form className="w-full mt-12 space-y-4">
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
          <input 
            type="text" 
            placeholder="John Doe" 
            className="w-full h-14 bg-gray-50 border border-gray-100 rounded-2xl px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500/10 focus:border-sage-500/30 transition-all font-medium"
          />
        </div>
        
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
          <input 
            type="email" 
            placeholder="example@email.com" 
            className="w-full h-14 bg-gray-50 border border-gray-100 rounded-2xl px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500/10 focus:border-sage-500/30 transition-all font-medium"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Password</label>
          <div className="relative">
            <input 
              type={showPass ? "text" : "password"} 
              placeholder="••••••••" 
              className="w-full h-14 bg-gray-50 border border-gray-100 rounded-2xl px-4 text-slate-800 focus:outline-none focus:ring-2 focus:ring-sage-500/10 focus:border-sage-500/30 transition-all font-medium"
            />
            <button 
              type="button" 
              onClick={() => setShowPass(!showPass)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-slate-600"
            >
              {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button className="w-full h-16 bg-sage-500 text-white rounded-2xl font-bold text-lg ios-shadow mt-6 hover:bg-sage-600 transition-colors">
          Sign Up
        </button>
      </form>

      <div className="w-full flex items-center gap-4 mt-12">
        <div className="flex-1 h-px bg-gray-100" />
        <span className="text-gray-300 text-xs font-medium">or continue with</span>
        <div className="flex-1 h-px bg-gray-100" />
      </div>

      <div className="w-full grid grid-cols-2 gap-4 mt-8">
        <button className="h-14 bg-white border border-gray-200 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm text-slate-700 hover:bg-gray-50 transition-colors">
          <Chrome size={20} /> Google
        </button>
        <button className="h-14 bg-white border border-gray-200 rounded-2xl flex items-center justify-center gap-2 font-bold text-sm text-slate-700 hover:bg-gray-50 transition-colors">
          <span className="text-xl"></span> Apple
        </button>
      </div>

      <p className="mt-12 text-sm text-gray-400 font-medium">
        Already have an account? <button className="text-sage-500 font-bold hover:underline">Log in</button>
      </p>
    </div>
  );
};
