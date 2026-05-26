import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, Mail, Lock, ArrowRight, Globe } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const Github = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-4.51-2-7-2" />
  </svg>
);

const Login = () => {
  const navigate = useNavigate();
  const login = useUserStore((state) => state.login);
  const [formData, setFormData] = useState({ 
    email: 'demo@arogyaai.com', 
    password: 'password123' 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login with mock data
    login({
      id: 'USR1',
      name: 'Demo User',
      email: formData.email,
      age: 45
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-neo-purple flex items-center justify-center p-4">
      {/* Background patterns */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 w-32 h-32 border-4 border-black rounded-full" />
        <div className="absolute bottom-20 right-20 w-48 h-48 border-4 border-black rotate-45" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white brutal-border rounded-[2.5rem] p-8 md:p-10 brutal-shadow relative z-10"
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-10">
          <div className="bg-neo-yellow p-3 rounded-full brutal-border mb-4">
            <Stethoscope className="w-8 h-8 stroke-[3]" />
          </div>
          <h1 className="text-3xl font-black tracking-tight">Welcome Back</h1>
          <p className="text-gray-500 font-bold mt-1 text-center">Login to your ArogyaAI account</p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-black uppercase mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                required
                className="w-full pl-12 pr-4 py-4 rounded-2xl brutal-border font-bold text-lg outline-none focus:ring-4 focus:ring-neo-yellow/30 transition-all"
                placeholder="name@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-black uppercase mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="password"
                required
                className="w-full pl-12 pr-4 py-4 rounded-2xl brutal-border font-bold text-lg outline-none focus:ring-4 focus:ring-neo-yellow/30 transition-all"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>
            <div className="text-right mt-2">
              <a href="#" className="text-sm font-bold text-gray-500 hover:text-black hover:underline">Forgot Password?</a>
            </div>
          </div>

          <div className="flex gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="flex-1 bg-black text-white py-4 rounded-2xl brutal-border font-black text-xl brutal-shadow hover:translate-y-[-2px] transition-all flex items-center justify-center gap-3"
            >
              Login <ArrowRight className="w-6 h-6" />
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setFormData({ email: 'demo@arogyaai.com', password: 'password123' });
                // Note: We don't trigger submit directly here to let the user see the values for a moment
              }}
              className="px-6 bg-neo-yellow text-black py-4 rounded-2xl brutal-border font-black text-lg brutal-shadow hover:translate-y-[-2px] transition-all"
            >
              Demo
            </motion.button>
          </div>
        </form>

        <div className="relative my-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-gray-200"></div>
          </div>
          <div className="relative flex justify-center text-sm uppercase">
            <span className="bg-white px-4 font-black text-gray-500">Or continue with</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 bg-white brutal-border py-4 rounded-xl font-bold brutal-shadow text-sm"
          >
            <Globe className="w-5 h-5" /> Google
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 bg-white brutal-border py-4 rounded-xl font-bold brutal-shadow text-sm"
          >
            <Github className="w-5 h-5" /> Github
          </motion.button>
        </div>

        <p className="mt-10 text-center font-bold text-gray-500">
          Don't have an account?{' '}
          <button 
            className="text-black font-bold" 
            onClick={() => navigate('/signup')}
          >
            Sign up
          </button>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
