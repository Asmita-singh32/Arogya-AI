import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, AlertTriangle, MessageSquare, BarChart3, Map, CalendarDays,
  FileText, Settings, ChevronDown, ChevronRight, Bell, Search, Stethoscope, HeartPulse,
  Phone, Ambulance, CheckCircle, Activity, MapPin, Navigation, Download,
  ArrowUpRight, Clock, TrendingUp, TrendingDown,
  Menu, X, LogOut, User, Send, Filter, Users, Lock
} from 'lucide-react';
import { useUserStore } from '../store/userStore';
import { useChatStore } from '../store/chatStore';
import VoiceChatbot from '../components/Voice/VoiceChatbot';

/* ─────────────────────────── MOCK DATA (USER-SPECIFIC) ─────────────────────────── */

const myTrends = [
  { day: 'Mon', val: 24 }, { day: 'Tue', val: 32 }, { day: 'Wed', val: 18 },
  { day: 'Thu', val: 45 }, { day: 'Fri', val: 35 }, { day: 'Sat', val: 78 }, { day: 'Sun', val: 85 },
];

const myConversations = [
  { id: 1, message: 'Mujhe 3 din se bukhar aa raha hai...', risk: 'medium', time: 'Yesterday', aiStep: 'Symptom extraction complete' },
  { id: 2, message: 'Chest pain and breathlessness', risk: 'high', time: '2 hours ago', aiStep: 'Emergency flag evaluation' },
];

const personalHospitals = [
  { name: 'AIIMS Delhi', distance: '2.1 km', type: 'Trauma Center', beds: 12, severity: 'severe', match: '98%' },
  { name: 'Safdarjung Hospital', distance: '3.8 km', type: 'General Hospital', beds: 24, severity: 'moderate', match: '85%' },
  { name: 'Max Saket', distance: '5.2 km', type: 'Multi-Specialty', beds: 8, severity: 'severe', match: '92%' },
];

const myAppointments = [
  { id: 1, doctor: 'Dr. Mehra', time: 'Tomorrow, 10:00 AM', status: 'confirmed', type: 'Follow-up' },
  { id: 2, doctor: 'Dr. Kapoor', time: 'Apr 22, 11:30 AM', status: 'pending', type: 'New Consultation' },
];

const myReports = [
  { title: 'Personal Triage Report', date: 'Apr 16, 2026', type: 'Diagnostic', size: '1.2 MB' },
  { title: 'Blood Work Summary', date: 'Apr 10, 2026', type: 'Lab Result', size: '2.4 MB' },
];

const familyProfiles = [
  { name: 'Sarla Devi', relation: 'Mother', age: 72, lastCheck: '2 days ago' },
  { name: 'Amit Kumar', relation: 'Son', age: 28, lastCheck: '1 month ago' },
];

/* ─────────────────────────── SIDEBAR NAV ─────────────────────────── */

const sidebarItems = [
  { id: 'dashboard', label: 'My Health', icon: LayoutDashboard, badge: null },
  { id: 'profile', label: 'Profile', icon: User, badge: null },
  { id: 'conversations', label: 'My Chats', icon: MessageSquare, badge: null },
  { id: 'analytics', label: 'Health Trends', icon: BarChart3, badge: null },
  { id: 'map', label: 'Nearby Care', icon: Map, badge: null },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays, badge: null },
  { id: 'reports', label: 'My Reports', icon: FileText, badge: null },
  { id: 'settings', label: 'Settings', icon: Settings, badge: null },
];

/* ─────────────────────────── COMPONENT ─────────────────────────── */

const UserDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useUserStore();
  const { clearMessages } = useChatStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const currentUser = user || {
    name: "Rajesh Kumar",
    age: 58,
    id: "user_123",
    email: "rajesh@example.com"
  };
  const [riskFilter, setRiskFilter] = useState('all');
  const [nearbyView, setNearbyView] = useState('map');

  const getRiskColor = (risk) => {
    if (risk === 'high' || risk === 'critical') return 'bg-[#ff5656] text-white';
    if (risk === 'medium') return 'bg-[#ffd34d] text-black';
    return 'bg-[#d4ff60] text-black';
  };

  const getStatusColor = (status) => {
    if (status === 'confirmed') return 'bg-[#d4ff60]';
    if (status === 'pending') return 'bg-[#ffd34d]';
    return 'bg-[#ff9e9e]';
  };

  /* ─────────────── RENDER PAGES (USER-SPECIFIC) ─────────────── */

  const renderDashboard = () => (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'My Triage Score', value: '8.5', icon: HeartPulse, color: 'bg-[#ff5656]', textColor: 'text-white', change: '/10', up: true },
          { label: 'Risk Level', value: 'High', icon: AlertTriangle, color: 'bg-white', textColor: 'text-[#191919]', change: 'Current', up: true },
          { label: 'Last Symptoms', value: 'Chest Pain', icon: Activity, color: 'bg-white', textColor: 'text-[#191919]', change: '2h ago', up: true },
          { label: 'My Bookings', value: '1', icon: CalendarDays, color: 'bg-white', textColor: 'text-[#191919]', change: 'Next: Dr. Mehra', up: false },
        ].map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`${kpi.color} rounded-[2rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.08)] transition-all cursor-pointer relative overflow-hidden group border border-[#00000010]`}
          >
            <div className="flex items-start justify-between mb-6">
              <div className={`p-3 rounded-2xl ${kpi.color === 'bg-white' ? 'bg-[#f4f5f7]' : 'bg-white/20'}`}>
                <kpi.icon className={`w-6 h-6 ${kpi.color === 'bg-white' ? 'text-[#191919]' : 'text-white'} stroke-[2]`} />
              </div>
              <div className={`flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider ${kpi.textColor} opacity-60`}>
                {kpi.change}
              </div>
            </div>
            <h3 className={`text-4xl font-bold ${kpi.textColor} mb-2`}>{kpi.value}</h3>
            <p className={`text-sm font-medium ${kpi.textColor} opacity-60`}>{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Risk Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-[2.5rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] lg:col-span-1 border border-[#00000010]"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold flex items-center gap-3 text-[#191919]">
              <div className="w-10 h-10 bg-[#f4f5f7] rounded-xl flex items-center justify-center">
                <BarChart3 className="w-5 h-5" />
              </div>
              My Risk History
            </h3>
            <span className="text-gray-400"><X className="w-4 h-4 rotate-45" /></span>
          </div>
          <div className="space-y-6">
            {[
              { label: 'Stress Level', pct: 65, color: 'bg-[#ff5656]' },
              { label: 'Vitals Score', pct: 88, color: 'bg-[#d4ff60]' },
              { label: 'Sleep Quality', pct: 42, color: 'bg-[#ffd34d]' },
            ].map(bar => (
              <div key={bar.label}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-sm text-gray-700">{bar.label}</span>
                  <span className="font-bold text-sm text-[#191919]">{bar.pct}%</span>
                </div>
                <div className="h-2.5 bg-[#f4f5f7] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${bar.pct}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className={`h-full ${bar.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Health Activity Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#191919] rounded-[2.5rem] p-8 lg:col-span-2 text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] border border-white/5"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5" />
              </div>
              Sleep Analysis
            </h3>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs font-medium">
              Monthly <ChevronDown className="w-3 h-3" />
            </div>
          </div>
          <div className="flex items-end justify-between gap-4 h-44">
            {myTrends.map((d, i) => (
              <div key={d.day} className="flex flex-col items-center gap-3 flex-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.val / 85) * 100}%` }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className={`w-full ${d.val > 80 ? 'bg-[#d4ff60]' : 'bg-white/10'} rounded-2xl min-h-[4px] relative`}
                />
                <span className="text-[11px] font-medium text-gray-500">{d.day}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Appointment Quick View + Family Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="bg-white rounded-[2.5rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010]">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
             <div className="w-10 h-10 bg-[#f4f5f7] rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#8b5cf6]" />
              </div>
            Next Appointment
          </h3>
          <div className="bg-[#f4f5f7] rounded-3xl p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="font-bold text-2xl text-[#191919]">{myAppointments[0].doctor}</h4>
                <p className="font-medium text-gray-500">{myAppointments[0].type}</p>
              </div>
              <span className="bg-[#d4ff60] px-4 py-1.5 rounded-full font-bold text-[11px] uppercase tracking-wider">Confirmed</span>
            </div>
            <div className="flex items-center gap-3 bg-white rounded-2xl px-5 py-3 w-fit shadow-sm">
              <CalendarDays className="w-5 h-5 text-gray-400" />
              <span className="font-bold text-[#191919]">{myAppointments[0].time}</span>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="bg-white rounded-[2.5rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010]">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#f4f5f7] rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            Family Profiles
          </h3>
          <div className="space-y-4">
            {familyProfiles.map((f) => (
              <div key={f.name} className="bg-white border border-gray-100 rounded-[1.5rem] p-5 flex items-center justify-between hover:bg-[#f4f5f7] transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400 group-hover:bg-white group-hover:text-black transition-colors">
                    {f.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#191919]">{f.name}</h4>
                    <p className="text-xs font-medium text-gray-400">{f.relation} · Age {f.age}</p>
                  </div>
                </div>
                <button className="bg-[#191919] text-white px-5 py-2 rounded-full text-[11px] font-bold">Check</button>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-8">
      <div className="flex items-center gap-8 bg-white rounded-[2.5rem] p-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010]">
        <div className="w-32 h-32 bg-[#f4f5f7] rounded-full flex items-center justify-center font-bold text-5xl text-gray-300 overflow-hidden">
           <img src={`https://ui-avatars.com/api/?name=${currentUser.name}&background=f4f5f7&color=a0a0a0`} alt="Avatar" className="w-full h-full object-cover" />
        </div>
        <div>
          <h2 className="text-5xl font-bold text-[#191919] mb-2">{currentUser.name}</h2>
          <p className="text-lg font-medium text-gray-400">{currentUser.email} · Age {currentUser.age}</p>
          <div className="flex gap-3 mt-6">
            <span className="bg-[#f4f5f7] px-5 py-2 rounded-full text-xs font-bold text-gray-600">Patient Profile</span>
            <span className="bg-[#d4ff60] px-5 py-2 rounded-full text-xs font-bold text-[#191919]">Verified</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-[2.5rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010]">
          <h3 className="text-xl font-bold mb-6 text-[#191919]">Medical History</h3>
          <div className="space-y-4 h-[220px] overflow-y-auto pr-2">
            {['Mild Hypertension', 'Dust Allergy', 'Previous Triage (Apr 2026)', 'Recovery Phase'].map(h => (
              <div key={h} className="bg-[#f4f5f7] p-4 rounded-2xl flex items-center gap-4 group hover:bg-[#191919] transition-colors cursor-default">
                <CheckCircle className="w-5 h-5 text-[#d4ff60]" /> 
                <span className="font-semibold text-gray-700 group-hover:text-white transition-colors">{h}</span>
              </div>
            ))}
          </div>
        </div>
        <motion.div whileTap={{ scale: 0.98 }} className="bg-[#ff5656] text-white rounded-[2.5rem] p-10 flex flex-col justify-center items-center gap-6 cursor-pointer shadow-lg shadow-red-100">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
            <AlertTriangle className="w-10 h-10" />
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-1">Emergency Contact</h3>
            <p className="font-bold text-5xl tracking-tighter">108</p>
          </div>
          <p className="text-xs font-medium opacity-70">Direct line to emergency services</p>
        </motion.div>
      </div>
    </div>
  );

  const renderConversations = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-[#191919]">My Conversations</h2>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm text-xs font-bold text-gray-500">
          Last 24 Hours <ChevronDown className="w-3 h-3" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
        <div className="space-y-6">
          {myConversations.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[2rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.08)] transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#f4f5f7] rounded-full flex items-center justify-center font-bold text-gray-400">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#191919]">Me</h4>
                    <span className="text-xs text-gray-400 font-medium">{c.time}</span>
                  </div>
                </div>
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-wider ${getRiskColor(c.risk)}`}>
                  {c.risk.toUpperCase()}
                </span>
              </div>
              <p className="font-medium text-gray-600 text-lg mb-5 leading-relaxed">"{c.message}"</p>
              <div className="flex items-center gap-3 bg-[#f4f5f7] rounded-2xl px-5 py-3 border border-gray-100/50">
                <Activity className="w-5 h-5 text-[#8b5cf6]" />
                <span className="text-sm font-bold text-[#191919]">{c.aiStep}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-[#191919]">My Health Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white rounded-[2.5rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010]">
          <h3 className="font-bold text-lg mb-8 text-[#191919]">Triage Breakdown</h3>
          <div className="flex items-center justify-center">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#f4f5f7" strokeWidth="3" />
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#ff5656" strokeWidth="3" strokeDasharray="15, 85" strokeDashoffset="0" strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#ffd34d" strokeWidth="3" strokeDasharray="35, 65" strokeDashoffset="-15" strokeLinecap="round" />
                <circle cx="18" cy="18" r="15.5" fill="none" stroke="#d4ff60" strokeWidth="3" strokeDasharray="50, 50" strokeDashoffset="-50" strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-bold text-4xl text-[#191919]">12</span>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#191919] rounded-[2.5rem] p-8 shadow-sm md:col-span-2 text-white">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-bold text-lg">Symptom Activity (Monthly)</h3>
            <div className="flex gap-2">
               {[1,2,3].map(v => <div key={v} className="w-2 h-2 rounded-full bg-white/10" />)}
            </div>
          </div>
          <div className="flex items-end gap-3 h-44">
            {[8, 12, 5, 10, 20, 15, 8, 2, 5, 10, 28, 42].map((v, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${(v / 42) * 100}%` }}
                className={`flex-1 ${v > 25 ? 'bg-[#d4ff60]' : 'bg-white/10'} rounded-t-xl transition-all hover:bg-[#d4ff60] cursor-pointer`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-bold uppercase text-gray-500 tracking-widest px-1">
            <span>Jan</span><span>Mar</span><span>Jun</span><span>Sep</span><span>Dec</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Avg Risk Score', value: '4.2', color: 'bg-white', text: 'text-[#8b5cf6]' },
          { label: 'Consultations', value: '5', color: 'bg-white', text: 'text-[#ffd34d]' },
          { label: 'Emergency', value: '2', color: 'bg-white', text: 'text-[#ff5656]' },
          { label: 'Health Status', value: 'Good', color: 'bg-white', text: 'text-[#d4ff60]' },
        ].map(s => (
          <div key={s.label} className={`${s.color} rounded-3xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.08)] transition-all cursor-pointer`}>
            <p className="text-[10px] font-bold uppercase tracking-widest mb-3 text-gray-400">{s.label}</p>
            <p className={`text-4xl font-bold ${s.text}`}>{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMap = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-[#191919]">Nearby Care</h2>
        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-[#00000005]">
             <button 
                onClick={() => setNearbyView('list')}
                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                    nearbyView === 'list' ? 'bg-[#191919] text-white shadow-lg' : 'text-gray-400 hover:text-black'
                }`}
             >
                List View
             </button>
             <button 
                onClick={() => setNearbyView('map')}
                className={`px-6 py-2 rounded-xl text-xs font-bold transition-all ${
                    nearbyView === 'map' ? 'bg-[#191919] text-white shadow-lg' : 'text-gray-400 hover:text-black'
                }`}
             >
                Map View
             </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {nearbyView === 'map' ? (
          <motion.div
            key="map-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="w-full bg-[#191919] rounded-[3rem] p-6 shadow-[10px_10px_40px_rgba(0,0,0,0.15)] relative overflow-hidden h-[650px] border border-white/5"
          >
             {/* High-Fidelity Mock City Map Background */}
             <div className="absolute inset-0 bg-[#0c0c0c] overflow-hidden">
                <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="building-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                        <rect x="5" y="5" width="20" height="20" fill="#222" rx="2" />
                        <rect x="35" y="5" width="25" height="15" fill="#222" rx="2" />
                        <rect x="5" y="35" width="40" height="25" fill="#222" rx="2" />
                        <rect x="55" y="45" width="30" height="30" fill="#222" rx="2" />
                        <rect x="70" y="10" width="20" height="20" fill="#222" rx="2" />
                    </pattern>
                  </defs>
                  
                  {/* Land Mass / Building Blocks */}
                  <rect width="100%" height="100%" fill="url(#building-pattern)" />

                  <g className="streets">
                    {/* Main Arterial Roads - Lighter for visibility */}
                    <path d="M-100,300 Q400,280 1200,320" stroke="#333" strokeWidth="60" fill="none" />
                    <text x="100" y="290" fill="#555" fontSize="10" fontWeight="bold" className="uppercase tracking-[3px]">Arogya Blvd</text>
                    
                    <path d="M400,-100 Q420,500 380,1200" stroke="#333" strokeWidth="60" fill="none" />
                    <text x="410" y="100" fill="#555" fontSize="10" fontWeight="bold" className="uppercase tracking-[3px] [writing-mode:vertical-rl]">Main Street</text>
                    
                    <path d="M-100,700 Q600,680 1300,750" stroke="#333" strokeWidth="40" fill="none" />
                    <text x="800" y="690" fill="#555" fontSize="10" fontWeight="bold" className="uppercase tracking-[3px]">West Avenue</text>

                    {/* Neighborhood Streets */}
                    {Array.from({ length: 12 }).map((_, i) => (
                        <path key={`s1-${i}`} d={`M${i * 120},-100 L${i * 120 + 50},1200`} stroke="#1a1a1a" strokeWidth="2" fill="none" />
                    ))}
                    {Array.from({ length: 12 }).map((_, i) => (
                        <path key={`s2-${i}`} d={`M-100,${i * 120} L1200,${i * 120 + 30}`} stroke="#1a1a1a" strokeWidth="2" fill="none" />
                    ))}
                  </g>

                  {/* Landmarks */}
                  <rect x="850" y="400" width="250" height="200" rx="40" fill="#0f1a0f" className="opacity-40" />
                  <text x="940" y="500" fill="#d4ff60" fontSize="10" fontWeight="bold" className="uppercase opacity-20">Central Park</text>
                  
                  <path d="M0,800 Q300,850 600,1200" stroke="#0f1622" strokeWidth="150" fill="none" className="opacity-50" />
                  <text x="150" y="900" fill="#5c7fb6" fontSize="10" fontWeight="bold" className="uppercase opacity-20">Indus River</text>
                </svg>

                {/* Tracking Reticle */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20" />
                    <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white/20" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-white/10 rounded-full" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] border border-white/20 rounded-full" />
                </div>

                <motion.div 
                    animate={{ scale: [1, 2], opacity: [0.3, 0] }}
                    transition={{ repeat: Infinity, duration: 4 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-[#d4ff60]/20 rounded-full"
                />
             </div>

             {/* UI Decorations */}
             <div className="absolute top-8 right-8 z-30 flex flex-col items-end gap-2">
                <div className="w-12 h-12 bg-black/60 backdrop-blur-xl border border-white/10 rounded-xl flex items-center justify-center text-[#d4ff60]">
                    <div className="flex flex-col items-center">
                        <span className="text-[10px] font-black">N</span>
                        <div className="w-[1px] h-4 bg-[#d4ff60]" />
                    </div>
                </div>
                <div className="bg-black/60 backdrop-blur-xl border border-white/10 px-3 py-1.5 rounded-lg">
                    <span className="text-[10px] font-black text-white/40 tracking-widest">1 : 25,000</span>
                </div>
             </div>

             {/* Scale Bar */}
             <div className="absolute bottom-24 left-8 z-30 flex flex-col gap-1">
                <div className="flex justify-between w-32 border-b border-white/40">
                    <div className="h-1 border-l border-white/40" />
                    <div className="h-1 border-l border-white/40" />
                </div>
                <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">500 Meters</span>
             </div>

             {/* User Location Marker */}
            <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20">
              <div className="relative">
                <div className="w-10 h-10 bg-[#d4ff60] rounded-full z-10 border-[6px] border-[#191919] shadow-[0_0_30px_#d4ff60]" />
                <div className="absolute -inset-4 bg-[#d4ff60] rounded-full blur-xl opacity-20 animate-pulse" />
              </div>
              <div className="mt-5 bg-[#d4ff60] text-black shadow-2xl px-6 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.25em] whitespace-nowrap border-2 border-black/10">My Position</div>
            </motion.div>

            {/* Hospital Markers - Tactical Glass Style with Distance */}
            {personalHospitals.map((h, i) => (
              <motion.div 
                key={h.name} 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="absolute z-10 flex flex-col items-center group/pin" 
                style={{ top: `${15 + i * 25}%`, left: `${10 + i * 30}%` }}
              >
                <div className="relative cursor-pointer">
                    <motion.div 
                        whileHover={{ y: -5 }}
                        className={`px-6 py-4 rounded-[2rem] backdrop-blur-xl border border-white/10 shadow-3xl flex items-center gap-5 transition-all ${
                            h.severity === 'severe' ? 'bg-[#ff5656]/10' : 'bg-white/5'
                        }`}
                    >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-2xl ${
                            h.severity === 'severe' ? 'bg-[#ff5656] shadow-[#ff5656]/30' : 'bg-[#d4ff60] shadow-[#d4ff60]/40'
                        }`}>
                            <MapPin className="w-6 h-6 text-black" />
                        </div>
                        <div>
                            <p className="text-sm font-black text-white uppercase tracking-wider">{h.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                                <Navigation className="w-3 h-3 text-[#d4ff60]" />
                                <p className="text-[11px] font-bold text-[#d4ff60]">{h.distance} away</p>
                            </div>
                        </div>
                    </motion.div>
                    <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full ${
                        h.severity === 'severe' ? 'bg-[#ff5656]' : 'bg-[#d4ff60]'
                    } shadow-[0_0_15px_currentColor]`} />
                </div>
              </motion.div>
            ))}

            {/* Tactical Hud */}
            <div className="absolute top-8 left-8 z-30 pointer-events-none">
                <div className="bg-black/40 backdrop-blur-md px-6 py-4 rounded-3xl border border-white/5 space-y-2">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Available Centers</p>
                    <h4 className="text-2xl font-bold text-white">{personalHospitals.length} Units Found</h4>
                </div>
            </div>

            <div className="absolute bottom-8 right-8 left-8 flex justify-between items-center z-30">
                <div className="bg-[#d4ff60] px-6 py-3 rounded-2xl flex items-center gap-3 shadow-2xl border border-black/5">
                    <div className="w-2 h-2 bg-black rounded-full animate-pulse" />
                    <span className="text-xs font-black text-black uppercase tracking-widest">Real-Time Proximity Filter Active</span>
                </div>
                <button className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold text-sm border border-white/10 hover:bg-white/20 transition-all">Recenter Map</button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="list-view"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {personalHospitals.map((h, i) => (
              <motion.div
                key={h.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-[2.5rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010] transition-all hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,0.08)] cursor-pointer bg-white group`}
              >
                <div className="flex items-start justify-between mb-8">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                    h.severity === 'severe' ? 'bg-[#ff5656]/10 text-[#ff5656]' : 'bg-[#d4ff60]/10 text-[#191919]'
                  }`}>
                    <Activity className="w-7 h-7" />
                  </div>
                  <span className={`px-5 py-2 rounded-full text-[10px] font-black tracking-[0.2em] ${
                    h.severity === 'severe' ? 'bg-[#ff5656] text-white shadow-lg shadow-red-200' : 'bg-[#d4ff60] text-black'
                  }`}>{h.severity.toUpperCase()}</span>
                </div>
                
                <h4 className="font-bold text-2xl text-[#191919] mb-1">{h.name}</h4>
                <p className="text-sm font-bold text-gray-400 mb-8 uppercase tracking-widest">{h.type} · {h.match} Match</p>
                
                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest mb-1">Estimated Distance</span>
                    <span className="text-lg font-black text-[#191919] flex items-center gap-2">
                        <Navigation className="w-4 h-4 text-[#d4ff60]" />
                        {h.distance}
                    </span>
                  </div>
                  <button className="bg-[#191919] text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-xl hover:translate-y-[-4px] transition-all active:translate-y-0">Navigate</button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const renderAppointments = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-[#191919]">My Appointments</h2>
        <button className="bg-[#191919] text-white px-6 py-3 rounded-full text-xs font-bold shadow-lg shadow-black/10 transition-all hover:translate-y-[-2px]">+ Schedule New</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {myAppointments.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-[2.5rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010] transition-all hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.08)]"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                 <h4 className="font-bold text-3xl text-[#191919] mb-1">{a.doctor}</h4>
                 <p className="text-sm font-medium text-gray-400">{a.type}</p>
              </div>
              <span className={`px-5 py-2 rounded-full text-[10px] font-bold tracking-widest ${getStatusColor(a.status)}`}>
                {a.status.toUpperCase()}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-[#f4f5f7] p-4 rounded-2xl flex items-center gap-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <span className="text-sm font-bold text-[#191919]">{a.time}</span>
              </div>
              <div className="bg-[#f4f5f7] p-4 rounded-2xl flex items-center gap-3">
                <Activity className="w-5 h-5 text-gray-400" />
                <span className="text-sm font-bold text-[#191919]">Follow-up</span>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="flex-1 bg-[#191919] text-white py-4 rounded-3xl font-bold text-sm shadow-lg hover:bg-black transition-all">Reschedule</button>
              <button className="w-14 h-14 bg-[#f4f5f7] rounded-3xl flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"><X className="w-6 h-6" /></button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderReports = () => (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-[#191919]">My AI Reports</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {myReports.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white rounded-[2.5rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010] group hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,0.08)] transition-all"
          >
            <div className="flex items-start justify-between mb-8">
              <div className="w-16 h-16 bg-[#f4f5f7] rounded-2xl flex items-center justify-center text-[#8b5cf6] transition-transform group-hover:scale-110">
                <FileText className="w-8 h-8" />
              </div>
              <span className="bg-[#8b5cf6] text-white px-5 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase">{r.type}</span>
            </div>
            <h4 className="font-bold text-2xl text-[#191919] mb-2">{r.title}</h4>
            <p className="text-sm font-medium text-gray-400 mb-8">{r.date} · {r.size}</p>
            <motion.button whileTap={{ scale: 0.95 }} className="w-full bg-[#191919] text-white py-4 rounded-3xl font-bold text-sm flex items-center justify-center gap-3 shadow-lg shadow-black/5">
              <Download className="w-5 h-5 text-[#d4ff60]" /> Download Detailed PDF
            </motion.button>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-[#191919]">Preferences</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[2.5rem] p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010]">
          <h3 className="font-bold text-xl mb-8 flex items-center gap-4 text-[#191919]">
             <div className="w-12 h-12 bg-[#f4f5f7] rounded-xl flex items-center justify-center text-gray-400">
                <Bell className="w-6 h-6" />
             </div>
             Health Alerts
          </h3>
          <div className="space-y-4">
            {['Emergency SMS Notifications', 'Weekly Health Summary', 'Medication Reminders', 'Family Member Updates'].map((rule, i) => (
              <div key={i} className="flex items-center justify-between bg-[#f4f5f7] rounded-2xl px-6 py-4">
                <span className="font-bold text-sm text-[#191919]">{rule}</span>
                <div className="w-14 h-8 rounded-full bg-[#d4ff60] flex items-center justify-end px-1 cursor-pointer shadow-sm shadow-[#d4ff60]/20">
                    <div className="w-6 h-6 bg-white rounded-full shadow-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#191919] rounded-[2.5rem] p-8 shadow-xl text-white">
          <h3 className="font-bold text-xl mb-8 flex items-center gap-4">
             <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                <Lock className="w-6 h-6" />
             </div>
             Privacy & Security
          </h3>
          <div className="space-y-4">
            <button className="w-full bg-white/10 hover:bg-white/20 py-4 rounded-2xl font-bold text-sm transition-colors text-white border border-white/5">Update Password</button>
            <button className="w-full bg-white/10 hover:bg-white/20 py-4 rounded-2xl font-bold text-sm transition-colors text-white border border-white/5">Two-Factor Auth</button>
            <button className="w-full bg-[#ff5656] text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-red-900/20">Delete My Data</button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return renderDashboard();
      case 'conversations': return renderConversations();
      case 'analytics': return renderAnalytics();
      case 'map': return renderMap();
      case 'appointments': return renderAppointments();
      case 'reports': return renderReports();
      case 'profile': return renderProfile();
      case 'settings': return renderSettings();
      default: return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f5f7] font-sans flex text-[#191919]">
      
      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <aside className={`
        fixed top-0 left-0 h-screen z-50
        w-[280px] bg-[#191919] rounded-none
        flex flex-col transition-transform duration-300
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className="p-8 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-[#d4ff60] p-2 rounded-xl">
              <Stethoscope className="w-6 h-6 text-[#191919] stroke-[2.5]" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white italic">ArogyaAI</span>
          </div>
          <button className="lg:hidden text-white" onClick={() => setSidebarOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-6 space-y-2 overflow-y-auto custom-scrollbar">
          {sidebarItems.map(item => (
            <motion.button
              key={item.id}
              whileTap={{ scale: 0.97 }}
              onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-[1.25rem] font-semibold text-left transition-all duration-300 group ${
                activeTab === item.id
                  ? 'bg-white text-[#191919] shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-4">
                <item.icon className={`w-5 h-5 stroke-[2] ${activeTab === item.id ? 'text-[#191919]' : 'text-gray-500 group-hover:text-white'}`} />
                <span className="text-[15px]">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`bg-[#d4ff60] text-black text-[10px] px-2 py-0.5 rounded-full font-bold`}>
                  {item.badge}
                </span>
              )}
            </motion.button>
          ))}
        </nav>


        {/* Sidebar Footer */}
        <div className="p-6 pt-2">
          <div className="flex items-center gap-4 px-2 py-3 bg-white/5 rounded-2xl">
            <div className="w-10 h-10 bg-[#d4ff60] rounded-full flex items-center justify-center font-bold text-[#191919] text-sm">
              {currentUser.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm text-white truncate">{currentUser.name}</p>
            </div>
            <LogOut 
              className="w-4 h-4 text-gray-500 cursor-pointer hover:text-white transition-colors flex-shrink-0" 
              onClick={() => {
                logout();
                clearMessages();
                navigate('/');
              }}
            />
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-[280px]">
        
        {/* TOP BAR */}
        <header className="px-8 py-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-6 h-6 stroke-[2]" />
            </button>
            <div className="space-y-1">
              <h1 className="text-4xl font-bold tracking-tight text-[#191919]">Health Overview</h1>
              <p className="text-sm font-medium text-gray-400">Take control of your health today!</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center bg-white rounded-full px-6 py-3 gap-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.05)] border border-[#00000010]">
              <Search className="w-4 h-4 text-gray-400" />
              <input className="bg-transparent outline-none font-medium text-sm w-64 text-[#191919] placeholder:text-gray-300" placeholder="Search..." />
            </div>
            <div className="flex items-center gap-4">
               <motion.div whileTap={{ scale: 0.9 }} className="relative cursor-pointer w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100/50">
                <Bell className="w-5 h-5 text-gray-400" />
                <div className="absolute top-2.5 right-2.5 w-4 h-4 bg-[#ffd34d] text-[8px] font-bold text-black border-2 border-white rounded-full flex items-center justify-center">2</div>
              </motion.div>
              <div className="flex items-center gap-3 bg-white px-1.5 py-1.5 pr-4 rounded-full shadow-sm border border-gray-100/50 cursor-pointer">
                <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-400 text-sm overflow-hidden">
                   <img src={`https://ui-avatars.com/api/?name=${currentUser.name}&background=f4f5f7&color=a0a0a0`} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-[12px] font-bold text-[#191919] leading-none mb-0.5">{currentUser.name}</p>
                  <p className="text-[10px] text-gray-400 font-medium leading-none">{currentUser.email}</p>
                </div>
                <ChevronDown className="w-4 h-4 text-gray-300 ml-2" />
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-8 pt-0 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      
      <VoiceChatbot />
    </div>
  );
};

export default UserDashboard;
