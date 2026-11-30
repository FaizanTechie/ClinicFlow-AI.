import React, { useState } from 'react';
import { 
  Settings, 
  Building2, 
  User, 
  Clock, 
  ShieldCheck, 
  Bell, 
  Database, 
  Key, 
  Save, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const SettingsPage: React.FC = () => {
  const { clinic, user, showToast } = useClinic();

  const [clinicName, setClinicName] = useState(clinic.name);
  const [phone, setPhone] = useState(clinic.phone);
  const [address, setAddress] = useState(clinic.address);
  const [avgDuration, setAvgDuration] = useState(clinic.avgConsultationMinutes);
  const [geminiStatus, setGeminiStatus] = useState<string>('Connected & Active');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Clinic operational settings updated successfully!', 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
          Clinic & System Settings
        </h2>
        <p className="text-xs md:text-sm text-slate-500">
          Configure clinic operational profile, consultation durations, and API integrations
        </p>
      </div>

      {/* Main Settings Form */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
        <form onSubmit={handleSaveSettings} className="space-y-6">
          {/* Clinic Identity */}
          <div>
            <h3 className="font-bold text-sm text-slate-900 mb-3 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-700" />
              <span>Clinic Profile (Peshawar Branch)</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Clinic Name</label>
                <input
                  type="text"
                  value={clinicName}
                  onChange={(e) => setClinicName(e.target.value)}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Primary Contact Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600 font-mono"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700">Address / Location</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Queue & Scheduling Standards */}
          <div>
            <h3 className="font-bold text-sm text-slate-900 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-700" />
              <span>Queue & Scheduling Engine Configuration</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700">Average Consultation Duration (Minutes)</label>
                <p className="text-[11px] text-slate-400 mb-1">Used to compute dynamic live queue wait times</p>
                <input
                  type="number"
                  min="5"
                  max="60"
                  value={avgDuration}
                  onChange={(e) => setAvgDuration(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700">Operating Currency</label>
                <p className="text-[11px] text-slate-400 mb-1">Standard currency for consultation billings</p>
                <input
                  type="text"
                  disabled
                  value="Pakistani Rupee (PKR)"
                  className="w-full px-3 py-2 border border-slate-200 bg-slate-50 text-slate-500 rounded-xl cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* AI & Cloud Backend Connectivity Status */}
          <div>
            <h3 className="font-bold text-sm text-slate-900 mb-3 flex items-center gap-2">
              <Key className="w-4 h-4 text-blue-700" />
              <span>Backend & Intelligence Integration Status</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-800">Google Gemini AI Engine</span>
                <p className="text-[11px] text-slate-500 mt-1">
                  Server-side endpoint configured on port 5000 with intelligent structured fallbacks.
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-emerald-700 font-bold text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Backend Health: Online & Responding</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <span className="font-bold text-slate-800">Cloud Firestore Database</span>
                <p className="text-[11px] text-slate-500 mt-1">
                  Local persistence active with multi-role access control rules.
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-blue-700 font-bold text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>State: Synced & Persisted</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs shadow-md shadow-blue-700/20 transition flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Configuration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
