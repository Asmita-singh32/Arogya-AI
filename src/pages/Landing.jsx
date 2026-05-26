import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Mic, Activity, ShieldAlert, ArrowRight,
  Stethoscope, FileText, HeartPulse, Sparkles, AlertTriangle, ArrowUpRight,
  Menu, X, MapPin, Navigation
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.5, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const Landing = () => {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-black p-4 md:p-6 lg:p-8 font-sans">

      {/* NAVBAR */}
      <nav className="max-w-7xl mx-auto bg-white brutal-border rounded-full px-6 py-4 relative z-50 mb-8 brutal-shadow">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="bg-neo-yellow p-1.5 rounded-full brutal-border group-hover:rotate-12 transition-transform">
              <Stethoscope className="w-6 h-6 stroke-[3]" />
            </div>
            <span className="text-2xl font-black tracking-tight group-hover:text-[#8b5cf6] transition-colors">ArogyaAI</span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-bold text-lg">
            <a href="#solutions" onClick={(e) => scrollToSection(e, 'solutions')} className="cursor-pointer hover:text-[#8b5cf6] hover:-translate-y-0.5 transition-all duration-300">Solutions</a>
            <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="cursor-pointer hover:text-[#8b5cf6] hover:-translate-y-0.5 transition-all duration-300">Features</a>
            <a href="#insights" onClick={(e) => scrollToSection(e, 'insights')} className="cursor-pointer hover:text-[#8b5cf6] hover:-translate-y-0.5 transition-all duration-300">Insights</a>
            <a href="#company" onClick={(e) => scrollToSection(e, 'company')} className="cursor-pointer hover:text-[#8b5cf6] hover:-translate-y-0.5 transition-all duration-300">Company</a>
          </div>

          <div className="hidden md:flex items-center gap-4 text-sm font-black uppercase tracking-wide">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/login')}
              className="bg-white px-6 py-2.5 rounded-full brutal-border brutal-hover brutal-hover-active shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              Login
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/signup')}
              className="bg-neo-yellow px-6 py-2.5 rounded-full brutal-border brutal-hover brutal-hover-active shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              Signup
            </motion.button>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden flex flex-col gap-4 pt-4 pb-2 overflow-hidden border-t-2 border-black mt-4"
            >
              <a href="#solutions" onClick={(e) => scrollToSection(e, 'solutions')} className="font-bold text-lg hover:bg-[#8b5cf6]/10 hover:text-[#8b5cf6] p-2 rounded-xl transition-all">Solutions</a>
              <a href="#features" onClick={(e) => scrollToSection(e, 'features')} className="font-bold text-lg hover:bg-[#8b5cf6]/10 hover:text-[#8b5cf6] p-2 rounded-xl transition-all">Features</a>
              <a href="#insights" onClick={(e) => scrollToSection(e, 'insights')} className="font-bold text-lg hover:bg-[#8b5cf6]/10 hover:text-[#8b5cf6] p-2 rounded-xl transition-all">Insights</a>
              <a href="#company" onClick={(e) => scrollToSection(e, 'company')} className="font-bold text-lg hover:bg-[#8b5cf6]/10 hover:text-[#8b5cf6] p-2 rounded-xl transition-all">Company</a>
              <div className="flex gap-4 mt-2">
                <button
                  onClick={() => navigate('/login')}
                  className="flex-1 bg-white px-4 py-3 rounded-full font-black uppercase tracking-wide brutal-border brutal-hover-active text-sm"
                >
                  Login
                </button>
                <button
                  onClick={() => navigate('/signup')}
                  className="flex-1 bg-neo-yellow px-4 py-3 rounded-full font-black uppercase tracking-wide brutal-border brutal-hover-active text-sm"
                >
                  Signup
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="max-w-7xl mx-auto space-y-8">

        {/* HERO SECTION */}
        <motion.section
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative bg-white brutal-border rounded-[2.5rem] md:rounded-[3rem] overflow-hidden flex flex-col md:flex-row items-center min-h-[75vh]"
          style={{
            background: 'linear-gradient(135deg, white 40%, #e9d5ff 85%, #fef08a 100%)'
          }}
        >
          <div className="p-8 md:p-16 lg:p-24 flex-1 z-10 w-full">
            <motion.div
              initial={{ rotate: -15, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="absolute top-12 left-8 md:top-24 md:left-12 bg-neo-yellow brutal-border p-2 rounded-full hidden md:block"
            >
              <HeartPulse className="w-8 h-8 stroke-[2.5]" />
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-black leading-[1.05] tracking-tight mb-8">
              AI-Powered <br /> Healthcare for <br /> Every Indian
            </h1>

            <p className="text-xl md:text-2xl font-medium text-gray-700 max-w-xl mb-10 leading-relaxed">
              We provide instant risk analysis, emergency detection, and actionable health steps through a simple voice interface tailored for India.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/signup')}
                className="bg-neo-green px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3 brutal-border brutal-hover brutal-hover-active relative group"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Mic className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </motion.div>
                Try with Voice
                <motion.div
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute -top-6 -right-6 bg-neo-yellow w-14 h-14 rounded-full brutal-border flex items-center justify-center text-[10px] font-black uppercase text-center leading-tight shadow-md"
                >
                  <span className="opacity-90">Beta</span>
                </motion.div>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard')}
                className="bg-white px-8 py-4 rounded-full font-bold text-lg brutal-border brutal-hover brutal-hover-active shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                Open App
              </motion.button>
            </div>
          </div>

          <div className="flex-1 w-full relative h-[400px] md:h-[100%] flex items-center justify-center p-8">
            <div className="relative w-full max-w-md aspect-square">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="w-full h-full brutal-border bg-black relative"
                style={{
                  clipPath: "polygon(50% 0%, 83% 12%, 100% 43%, 94% 78%, 68% 100%, 32% 100%, 6% 78%, 0% 43%, 17% 12%)"
                }}
              >
                <img
                  src="/hero_premium_v2.png"
                  alt="Premium Healthcare AI"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div
                className="absolute top-3 left-3 w-full h-full bg-black -z-10"
                style={{
                  clipPath: "polygon(50% 0%, 83% 12%, 100% 43%, 94% 78%, 68% 100%, 32% 100%, 6% 78%, 0% 43%, 17% 12%)"
                }}
              ></div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -left-8 bg-neo-pink brutal-border p-4 rounded-3xl rotate-[-12deg]"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6" />
                  <span className="font-black text-xl">99.8% Accuracy</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        <section id="solutions" className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 scroll-mt-24">
          <FadeIn delay={0.1}>
            <div className="bg-neo-yellow rounded-[2.5rem] p-8 md:p-10 brutal-border brutal-hover group flex flex-col h-full h-[320px]">
              <div className="mb-auto">
                <div className="bg-white/50 w-12 h-12 rounded-full brutal-border flex items-center justify-center mb-6">
                  <Mic className="w-6 h-6 stroke-[3]" />
                </div>
                <h2 className="text-3xl font-black mb-4 tracking-tight leading-none">Voice Assistant</h2>
                <p className="text-lg font-medium text-black/80 max-w-[250px] leading-snug">
                  Speak your symptoms in Hindi, Hinglish, or English.
                </p>
              </div>
              <button className="bg-black text-white px-6 py-3 rounded-full font-bold self-start flex items-center gap-2 hover:bg-zinc-800 transition-colors mt-8">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="bg-neo-green rounded-[2.5rem] p-8 md:p-10 brutal-border brutal-hover group flex flex-col h-full h-[320px]">
              <div className="mb-auto">
                <div className="bg-white/50 w-12 h-12 rounded-full brutal-border flex items-center justify-center mb-6">
                  <Activity className="w-6 h-6 stroke-[3]" />
                </div>
                <h2 className="text-3xl font-black mb-4 tracking-tight leading-none">AI Triage</h2>
                <p className="text-lg font-medium text-black/80 max-w-[250px] leading-snug">
                  Get instant risk analysis and clear, actionable next steps.
                </p>
              </div>
              <button className="bg-black text-white px-6 py-3 rounded-full font-bold self-start flex items-center gap-2 hover:bg-zinc-800 transition-colors mt-8">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-neo-pink rounded-[2.5rem] p-8 md:p-10 brutal-border brutal-hover group flex flex-col h-full h-[320px]">
              <div className="mb-auto">
                <div className="bg-white/50 w-12 h-12 rounded-full brutal-border flex items-center justify-center mb-6">
                  <ShieldAlert className="w-6 h-6 stroke-[3]" />
                </div>
                <h2 className="text-3xl font-black mb-4 tracking-tight leading-none">Emergency System</h2>
                <p className="text-lg font-medium text-black/80 max-w-[250px] leading-snug">
                  Detects critical cases and triggers instant alerts.
                </p>
              </div>
              <button className="bg-black text-white px-6 py-3 rounded-full font-bold self-start flex items-center gap-2 hover:bg-zinc-800 transition-colors mt-8">
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </FadeIn>
        </section>

        <section id="features" className="bg-[#fffdf7] brutal-border rounded-[2.5rem] p-10 md:p-20 my-8 overflow-hidden relative scroll-mt-24">
          <div className="absolute top-10 right-10 opacity-10">
            <Stethoscope className="w-96 h-96" />
          </div>
          <div className="mb-16 relative z-10">
            <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">How Arogya Works</h2>
            <p className="text-xl font-medium text-gray-600 max-w-2xl">4 simple steps to access world-class AI diagnostic intelligence from anywhere in India.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {[
              { step: 1, title: 'Speak', desc: 'Describe how you feel naturally.', icon: Mic, color: 'bg-neo-yellow' },
              { step: 2, title: 'Analyze', desc: 'AI processes medical logic quickly.', icon: Activity, color: 'bg-neo-pink' },
              { step: 3, title: 'Score', desc: 'Generates a triage risk score.', icon: FileText, color: 'bg-neo-purple' },
              { step: 4, title: 'Action', desc: 'Get directed to a doctor or remedy.', icon: ArrowRight, color: 'bg-neo-green' }
            ].map((item, i) => (
              <FadeIn key={item.step} delay={i * 0.1}>
                <div className={`brutal-border rounded-[2rem] p-8 h-full brutal-hover bg-white relative flex flex-col`}>
                  <div className={`absolute -top-4 -right-4 w-12 h-12 rounded-full ${item.color} brutal-border flex items-center justify-center font-black text-xl z-20`}>
                    {item.step}
                  </div>
                  <item.icon className="w-10 h-10 mb-6 stroke-[2]" />
                  <h3 className="text-2xl font-black mb-3">{item.title}</h3>
                  <p className="font-medium text-gray-600">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        <div id="insights" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 scroll-mt-24">
          <section className="bg-[#fffdf7] brutal-border rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative flex flex-col justify-center items-center h-[500px]">
            <h3 className="text-3xl font-black w-full text-left mb-8 z-10">Live Example</h3>
            <motion.div className="w-full max-w-sm" whileHover={{ scale: 1.02 }}>
              <div className="bg-white brutal-border rounded-2xl rounded-tl-none p-4 w-5/6 mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative z-10">
                <p className="font-bold text-lg">"Mujhe bohot tez chest pain ho raha hai aur saans lene mein dikkat hai."</p>
              </div>
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                  className="bg-neo-red brutal-border rounded-[2rem] p-6 text-white ml-auto relative z-10 brutal-shadow transform rotate-[2deg]"
                >
                  <div className="flex items-center gap-3 justify-center mb-2">
                    <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1, repeat: Infinity }}>
                      <AlertTriangle className="w-8 h-8 fill-yellow-400 text-black stroke-[2]" />
                    </motion.div>
                    <span className="text-2xl font-black uppercase tracking-widest text-white shadow-black drop-shadow-md">Emergency Detected</span>
                  </div>
                  <p className="font-bold text-center">High risk of Cardiac Event. Please visit the ER immediately.</p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
            <div className="absolute -bottom-10 -right-10 bg-neo-yellow rounded-full w-64 h-64 blur-3xl opacity-30 z-0"></div>
          </section>

          <section className="bg-neo-purple brutal-border rounded-[2.5rem] p-8 md:p-12 flex flex-col justify-center gap-6 h-[500px]">
            <h3 className="text-3xl font-black mb-2">Instant Triage Report</h3>
            <motion.div className="bg-white brutal-border rounded-3xl p-6 brutal-shadow flex flex-col gap-4" whileHover={{ y: -5 }}>
              <div className="flex justify-between items-end border-b-2 border-black/10 pb-4">
                <div>
                  <span className="text-gray-500 font-bold text-sm uppercase tracking-wider">Risk Level</span>
                  <h4 className="text-4xl font-black text-neo-red">CRITICAL</h4>
                </div>
                <div className="bg-black text-white w-14 h-14 rounded-full flex items-center justify-center font-black text-2xl border-4 border-neo-red">
                  9
                </div>
              </div>
              <div>
                <span className="text-gray-500 font-bold text-sm uppercase tracking-wider">Recommendation</span>
                <p className="text-xl font-bold mt-1 leading-snug">Immediate Medical Attention Required.</p>
              </div>
              <button className="bg-neo-yellow w-full py-3 brutal-border border-black rounded-xl font-black text-black mt-2 hover:bg-[#ebd03d] transition-colors flex items-center justify-center gap-2">
                <Activity className="w-5 h-5" /> View Full Report
              </button>
            </motion.div>
          </section>
        </div>

        <section className="bg-neo-yellow brutal-border rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-12 overflow-hidden relative mb-12 brutal-shadow" id="smart-map">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <div className="w-full lg:w-1/2">
              <motion.div whileHover={{ y: -5 }} className="bg-[#fffdf7] brutal-border rounded-[2rem] p-4 h-[400px] relative overflow-hidden brutal-shadow shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-400 via-transparent to-transparent bg-[length:20px_20px]"></div>
                <svg className="absolute inset-0 w-full h-full text-gray-400 opacity-50" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0,50 Q100,20 200,60 T400,50 T600,80 T800,40 L800,400 L0,400 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                  <path d="M100,0 L100,400 M300,0 L300,400 M500,0 L500,400 M700,0 L700,400" stroke="currentColor" strokeWidth="1" />
                  <path d="M0,100 L800,100 M0,200 L800,200 M0,300 L800,300" stroke="currentColor" strokeWidth="1" />
                </svg>
                <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20">
                  <motion.div animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity }} className="absolute w-12 h-12 bg-blue-500 rounded-full opacity-30"></motion.div>
                  <div className="w-5 h-5 bg-blue-600 brutal-border rounded-full z-10 border-white border-[3px] shadow-lg"></div>
                  <div className="mt-2 bg-white brutal-border px-3 py-1 rounded-full text-xs font-bold shadow-sm whitespace-nowrap">You are here</div>
                </motion.div>
                <motion.div initial={{ y: -20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="absolute top-1/4 left-1/4 flex flex-col items-center z-10">
                  <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                    <MapPin className="w-8 h-8 fill-neo-red text-black stroke-[2] drop-shadow-md" />
                  </motion.div>
                  <div className="bg-white brutal-border px-2 py-1 flex flex-col items-center rounded-lg text-xs font-bold shadow-sm mt-1">
                    <span>City ER</span>
                    <span className="text-neo-red font-black">2.1 km</span>
                  </div>
                </motion.div>
                <motion.div initial={{ y: -20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="absolute bottom-1/3 right-1/4 flex flex-col items-center z-10">
                  <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 2.2, repeat: Infinity, delay: 0.5 }}>
                    <MapPin className="w-7 h-7 fill-green-400 text-black stroke-[2] drop-shadow-md" />
                  </motion.div>
                  <div className="bg-white brutal-border px-2 py-1 flex flex-col items-center rounded-lg text-xs font-bold shadow-sm mt-1">
                    <span>General Care</span>
                    <span className="text-gray-600">4.5 km</span>
                  </div>
                </motion.div>
                <div className="absolute top-4 left-4 right-4 bg-white brutal-border p-3 rounded-2xl flex items-center justify-between z-20 shadow-sm">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-500 uppercase">Triage Filter Active</span>
                    <span className="font-black text-sm">"Chest pain"</span>
                  </div>
                  <div className="bg-neo-red px-3 py-1 rounded-full border-2 border-black text-xs font-bold text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    ER Mode
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="w-full lg:w-1/2 space-y-6">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-none mb-4">Find the Right Hospital Near You</h2>
              <p className="text-xl font-medium text-black/80">Based on your symptoms and risk level, ArogyaAI suggests the most relevant nearby hospitals instantly.</p>
              <ul className="space-y-4 my-6">
                <li className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-full brutal-border"><MapPin className="w-5 h-5 stroke-[2.5]" /></div>
                  <span className="text-lg font-bold">Shows nearest hospitals</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-full brutal-border"><Activity className="w-5 h-5 stroke-[2.5]" /></div>
                  <span className="text-lg font-bold text-black">AI filters based on symptoms</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-full brutal-border"><AlertTriangle className="w-5 h-5 stroke-[2.5]" /></div>
                  <span className="text-lg font-bold text-black">Emergency prioritization</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-full brutal-border"><Navigation className="w-5 h-5 stroke-[2.5]" /></div>
                  <span className="text-lg font-bold text-black">Distance-based sorting</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-4 pt-2">
                <motion.button whileTap={{ scale: 0.95 }} className="bg-black text-white px-8 py-3.5 rounded-full font-black text-lg brutal-border border-black brutal-hover shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all">View Hospitals</motion.button>
                <motion.button whileTap={{ scale: 0.95 }} className="bg-white px-8 py-3.5 rounded-full font-black text-lg brutal-border brutal-hover flex items-center gap-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"><Navigation className="w-5 h-5" /> Get Directions</motion.button>
              </div>
            </div>
          </div>
        </section>

        <section id="company" className="bg-neo-green brutal-border rounded-[2.5rem] md:rounded-[3rem] p-12 md:p-24 text-center mt-12 mb-8 brutal-shadow relative overflow-hidden scroll-mt-24">
          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-8 max-w-4xl">Healthcare is now <br /> one voice away.</h2>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <motion.button whileTap={{ scale: 0.95 }} onClick={() => navigate('/signup')} className="bg-black text-white px-10 py-5 rounded-full font-black text-xl brutal-border border-black brutal-hover brutal-hover-active whitespace-nowrap shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">Try ArogyaAI Now</motion.button>
              <motion.button whileTap={{ scale: 0.95 }} onClick={() => navigate('/login')} className="bg-white text-black px-10 py-5 rounded-full font-black text-xl brutal-border border-black brutal-hover brutal-hover-active flex items-center justify-center gap-2 whitespace-nowrap shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">Launch Demo <ArrowUpRight className="w-6 h-6" /></motion.button>
            </div>
          </div>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute -top-32 -left-32 opacity-20 pointer-events-none"><Stethoscope className="w-[400px] h-[400px]" /></motion.div>
        </section>
      </main>

      <footer className="max-w-7xl mx-auto mt-16 pb-8 px-4 border-t-[3px] border-zinc-800 pt-16 text-white brutal-border border-l-0 border-r-0 border-b-0">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="flex flex-col gap-4 col-span-1 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="bg-neo-yellow p-1 rounded-full brutal-border"><Stethoscope className="w-6 h-6 text-black stroke-[3]" /></div>
              <span className="text-2xl font-black tracking-tight">ArogyaAI</span>
            </div>
            <p className="text-zinc-400 font-medium leading-relaxed">AI-powered healthcare assistant for fast, accessible triage and hospital discovery.</p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-black text-xl mb-2 text-zinc-100">PRODUCT</h4>
            <a href="#" className="text-zinc-400 hover:text-neo-yellow font-bold transition-colors">Voice Assistant</a>
            <a href="#" className="text-zinc-400 hover:text-neo-green font-bold transition-colors">AI Triage</a>
            <a href="#" className="text-zinc-400 hover:text-neo-pink font-bold transition-colors">Emergency System</a>
            <a href="#" className="text-zinc-400 hover:text-blue-400 font-bold transition-colors">Smart Map</a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-black text-xl mb-2 text-zinc-100">RESOURCES</h4>
            <a href="#" className="text-zinc-400 hover:text-white hover:underline font-bold transition-colors">Docs</a>
            <a href="#" className="text-zinc-400 hover:text-white hover:underline font-bold transition-colors">API</a>
            <a href="#" className="text-zinc-400 hover:text-white hover:underline font-bold transition-colors">Support</a>
            <a href="#" className="text-zinc-400 hover:text-white hover:underline font-bold transition-colors">Community</a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-black text-xl mb-2 text-zinc-100">LEGAL</h4>
            <a href="#" className="text-zinc-400 hover:text-white font-bold transition-colors">Privacy Policy</a>
            <a href="#" className="text-zinc-400 hover:text-white font-bold transition-colors">Terms & Conditions</a>
            <a href="#" className="text-zinc-400 hover:text-white font-bold transition-colors">Disclaimer</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-zinc-800 text-zinc-500 font-medium text-sm gap-4 text-center md:text-left">
          <span>© 2026 ArogyaAI.</span>
          <span>Not a replacement for professional diagnosis.</span>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
