import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ShieldCheck, UserCheck, Stethoscope, ArrowRight } from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const LoginPage: React.FC = () => {
  const { loginAsDemo, setUser, showToast } = useClinic();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);

  const handleCustomAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      showToast('Please provide an email address', 'error');
      return;
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      name: email.split('@')[0],
      email: email,
      role: 'admin' as const,
      clinicId: 'clinic-peshawar-01'
    };
    setUser(newUser);
    showToast(`Signed in successfully as ${newUser.name}`, 'success');
    navigate('/dashboard');
  };

  const handleDemoSignIn = (role: 'admin' | 'doctor' | 'receptionist') => {
    loginAsDemo(role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="w-12 h-12 rounded-2xl bg-blue-700 flex items-center justify-center text-white mx-auto shadow-lg shadow-blue-700/20">
          <Activity className="w-7 h-7" />
        </div>
        <h2 className="mt-4 text-3xl font-extrabold text-slate-900 tracking-tight">
          {isRegister ? 'Register Clinic Account' : 'Sign in to ClinicFlow AI'}
        </h2>
        <p className="mt-2 text-xs text-slate-500">
          Intelligent Healthcare Operations Platform for Clinics
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        {/* Hackathon Judge 1-Click Fast Pass Banner */}
        <div className="mb-6 bg-gradient-to-r from-blue-900 to-indigo-900 text-white rounded-2xl p-5 shadow-xl border border-blue-800">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
              Judges & Hackathon Evaluators
            </span>
          </div>
          <p className="text-xs text-slate-200 mb-4 leading-relaxed">
            Skip registration. Launch directly into any role with pre-loaded Peshawar clinic records:
          </p>

          <div className="grid grid-cols-1 gap-2">
            <button
              onClick={() => handleDemoSignIn('admin')}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white transition shadow-sm"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>Enter as Clinic Administrator</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleDemoSignIn('doctor')}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition border border-slate-700"
            >
              <div className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-blue-400" />
                <span>Enter as Attending Doctor (Dr. Bilal)</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => handleDemoSignIn('receptionist')}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition border border-slate-700"
            >
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-amber-300" />
                <span>Enter as Front-Desk Receptionist</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Regular Sign-In Form */}
        <div className="bg-white py-8 px-6 shadow-sm rounded-2xl border border-slate-200 sm:px-10">
          <form className="space-y-4" onSubmit={handleCustomAuth}>
            {isRegister && (
              <div>
                <label className="block text-xs font-semibold text-slate-700">Clinic Name</label>
                <input
                  type="text"
                  required
                  defaultValue="Khyber Specialist Clinic"
                  className="mt-1 block w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700">Staff Email address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="doctor@peshawarclinic.pk"
                className="mt-1 block w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 block w-full px-3 py-2 text-xs border border-slate-300 rounded-xl focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 shadow-md transition"
            >
              {isRegister ? 'Create Clinic Account' : 'Sign In with Email'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800"
            >
              {isRegister ? 'Already registered? Sign in instead' : "Don't have an account? Register your clinic"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
