import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Search, 
  Phone, 
  Mail, 
  Calendar, 
  FileText, 
  Clock, 
  ChevronRight,
  Shield,
  Activity,
  UserCheck
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { Patient } from '../types';

export const PatientsPage: React.FC = () => {
  const { patients, addPatient, updatePatient, appointments, showToast, addToQueue, doctors } = useClinic();

  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // New Patient Form State
  const [formData, setFormData] = useState({
    name: '',
    age: 35,
    gender: 'Male' as const,
    phone: '+92 3',
    email: '',
    bloodGroup: 'B+',
    address: 'Peshawar',
    notes: '',
  });

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search) ||
    p.id.toLowerCase().includes(search.toLowerCase())
  );

  const handleRegisterPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      showToast('Name and Phone are mandatory.', 'error');
      return;
    }

    const created = addPatient({
      name: formData.name,
      age: Number(formData.age),
      gender: formData.gender,
      phone: formData.phone,
      email: formData.email || undefined,
      bloodGroup: formData.bloodGroup,
      address: formData.address,
      notes: formData.notes
    });

    setModalOpen(false);
    setSelectedPatient(created);
    setFormData({
      name: '',
      age: 35,
      gender: 'Male',
      phone: '+92 3',
      email: '',
      bloodGroup: 'B+',
      address: 'Peshawar',
      notes: '',
    });
  };

  const patientAppointments = selectedPatient
    ? appointments.filter(a => a.patientId === selectedPatient.id || a.patientName === selectedPatient.name)
    : [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Patient Registry
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Secure health records, appointment histories, and direct queue intake
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition flex items-center gap-2 shadow-sm shadow-blue-700/20"
        >
          <Plus className="w-4 h-4" />
          <span>Register New Patient</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by patient name, Pakistani phone (+92 3XX), or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition"
          />
        </div>
      </div>

      {/* Main Grid: Patients List (Left) & Profile Detail Card (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patients Table (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-500">
              Registered Patients ({filteredPatients.length})
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3">Patient Name</th>
                  <th className="px-4 py-3">Age / Gender</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Blood Group</th>
                  <th className="px-4 py-3">Registered</th>
                  <th className="px-5 py-3 text-right">View</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredPatients.map((pat) => (
                  <tr
                    key={pat.id}
                    onClick={() => setSelectedPatient(pat)}
                    className={`cursor-pointer transition ${
                      selectedPatient?.id === pat.id ? 'bg-blue-50/80 font-medium' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900">{pat.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{pat.id}</div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">{pat.age}y / {pat.gender}</td>
                    <td className="px-4 py-3.5 font-mono text-slate-600">{pat.phone}</td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 font-bold border border-rose-200 text-[10px]">
                        {pat.bloodGroup || 'N/A'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">{pat.registrationDate}</td>
                    <td className="px-5 py-3.5 text-right">
                      <span className="text-blue-600 hover:text-blue-800 font-semibold text-xs inline-flex items-center">
                        Select →
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Selected Patient Record Side Pane (1 col) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          {selectedPatient ? (
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-700 text-white font-bold flex items-center justify-center text-sm">
                    {selectedPatient.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm">{selectedPatient.name}</h3>
                    <p className="text-[11px] text-slate-400 font-mono">{selectedPatient.id}</p>
                  </div>
                </div>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                  {selectedPatient.gender}
                </span>
              </div>

              {/* Bio Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 font-medium">Age & Blood</span>
                  <p className="font-bold text-slate-800 mt-0.5">{selectedPatient.age} yrs • {selectedPatient.bloodGroup || 'Unspecified'}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-400 font-medium">Phone</span>
                  <p className="font-bold text-slate-800 mt-0.5 font-mono truncate">{selectedPatient.phone}</p>
                </div>
              </div>

              {/* Address & Emergency */}
              <div className="text-xs space-y-2">
                <div>
                  <span className="text-slate-400 font-medium">Residential Address:</span>
                  <p className="text-slate-700 font-medium">{selectedPatient.address || 'Peshawar, KP'}</p>
                </div>
                {selectedPatient.emergencyContact && (
                  <div>
                    <span className="text-slate-400 font-medium">Emergency Contact:</span>
                    <p className="text-slate-700 font-mono">{selectedPatient.emergencyContact}</p>
                  </div>
                )}
                {selectedPatient.notes && (
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">Clinical & Admin Notes:</span>
                    <p className="text-amber-900 mt-1 text-xs">{selectedPatient.notes}</p>
                  </div>
                )}
              </div>

              {/* Appointment History */}
              <div className="pt-2">
                <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider mb-2">
                  Consultation History ({patientAppointments.length})
                </h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {patientAppointments.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No previous appointments found.</p>
                  ) : (
                    patientAppointments.map(a => (
                      <div key={a.id} className="p-2.5 rounded-xl border border-slate-100 bg-slate-50/70 text-xs flex items-center justify-between">
                        <div>
                          <p className="font-bold text-slate-800">{a.date} • {a.time}</p>
                          <p className="text-[10px] text-slate-500">{a.doctorName} ({a.type})</p>
                        </div>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                          {a.status}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Fast Action */}
              <div className="pt-3 border-t border-slate-100">
                <button
                  onClick={() => addToQueue(selectedPatient.id, doctors[0].id)}
                  className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs shadow-md transition"
                >
                  Issue Queue Token for {selectedPatient.name.split(' ')[0]}
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-slate-400 text-xs">
              <Users className="w-8 h-8 mx-auto mb-2 text-slate-300" />
              Select any patient record on the left to inspect detailed clinical profile and consultation history.
            </div>
          )}
        </div>
      </div>

      {/* Modal: Register Patient */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-base text-slate-900">Register New Patient</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
            </div>

            <form onSubmit={handleRegisterPatient} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shah Faisal"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Age</label>
                  <input
                    type="number"
                    min="1"
                    max="115"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                    className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                    className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Blood Group</label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  >
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Pakistani Mobile (+92)</label>
                  <input
                    type="text"
                    required
                    placeholder="+92 300 1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="patient@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Address / City</label>
                <input
                  type="text"
                  placeholder="e.g. University Town, Peshawar"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Allergies / Medical Notes</label>
                <textarea
                  rows={2}
                  placeholder="Known allergies, chronic conditions, or administrative alerts..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 rounded-xl shadow-md"
                >
                  Register Patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
