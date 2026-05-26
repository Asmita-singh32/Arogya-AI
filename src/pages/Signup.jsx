import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, User, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const Signup = () => {
  const navigate = useNavigate();
  const login = useUserStore((state) => state.login);
  const [formData, setFormData] = useState({ 
    fullName: 'Demo User', 
    email: 'demo@arogyaai.com', 
    password: 'password123',
    agreeTerms: true 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate signup and auto-login
    login({
      id: 'USR_NEW',
      name: formData.fullName,
      email: formData.email,
      age: 25 // Default for demo
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-neo-green flex items-center justify-center p-4">
      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-20 right-10 w-40 h-40 bg-black rotate-12" />
        <div className="absolute bottom-10 left-10 w-0 h-0 border-l-[50px] border-l-transparent border-r-[50px] border-r-transparent border-b-[80px] border-b-black" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-white brutal-border rounded-[2.5rem] p-8 md:p-10 brutal-shadow relative z-10"
      >
        {/* Header */}
        <div className="mb-8">
          <div className="bg-neo-yellow p-3 rounded-full brutal-border w-fit mb-6">
            <Stethoscope className="w-8 h-8 stroke-[3]" />
          </div>
          <h1 className="text-4xl font-black tracking-tight leading-none mb-2">Join ArogyaAI</h1>
          <p className="text-gray-500 font-bold text-lg">Start your digital health journey today.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-black uppercase mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl brutal-border font-bold text-md outline-none focus:ring-4 focus:ring-neo-green/30 transition-all"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-black uppercase mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl brutal-border font-bold text-md outline-none focus:ring-4 focus:ring-neo-green/30 transition-all"
                  placeholder="name@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-black uppercase mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                required
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl brutal-border font-bold text-md outline-none focus:ring-4 focus:ring-neo-green/30 transition-all"
                placeholder="Create password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center gap-3 p-2">
            <div 
              className={`w-12 h-7 rounded-full brutal-border flex items-center px-0.5 cursor-pointer transition-colors ${formData.agreeTerms ? 'bg-neo-green justify-end' : 'bg-gray-200 justify-start'}`}
              onClick={() => setFormData({ ...formData, agreeTerms: !formData.agreeTerms })}
            >
              <div className="w-5 h-5 bg-white brutal-border rounded-full" />
            </div>
            <span className="text-sm font-bold text-gray-600 leading-tight">
              I agree to the <a href="#" className="hover:underline">Terms of Service</a> and <a href="#" className="hover:underline">Privacy Policy</a>
            </span>
          </div>

          <div className="flex gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="flex-1 bg-black text-white py-4 rounded-2xl brutal-border font-black text-xl brutal-shadow shadow-neo-green flex items-center justify-center gap-3 mt-6 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Create Account <ArrowRight className="w-6 h-6" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setFormData({ 
                fullName: 'Demo User', 
                email: 'demo@arogyaai.com', 
                password: 'password123',
                agreeTerms: true 
              })}
              className="px-6 bg-neo-yellow text-black py-4 rounded-2xl brutal-border font-black text-lg brutal-shadow mt-6 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            >
              Demo
            </motion.button>
          </div>
        </form>

        <div className="mt-8 pt-8 border-t-2 border-black/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
            <ShieldCheck className="w-5 h-5 text-neo-green" /> Data protected by AES-256
          </div>
          <p className="font-bold text-gray-500">
            Already a member?{' '}
            <button 
              className="text-black font-bold"
              onClick={() => navigate('/login')}
            >
              Login
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
