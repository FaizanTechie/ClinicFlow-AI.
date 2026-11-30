import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  Plus, 
  Search, 
  Filter, 
  Clock, 
  User, 
  CheckCircle2, 
  XCircle, 
  Edit, 
  Eye, 
  AlertCircle,
  FileText
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { Appointment, AppointmentStatus } from '../types';

export const AppointmentsPage: React.FC = () => {
  const { 
    appointments, 
    addAppointment, 
    updateAppointmentStatus, 
    doctors, 
    patients,
    addToQueue,
    showToast 
  } = useClinic();

  const [search, setSearch] = useState('');
  const [doctorFilter, setDoctorFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedApt, setSelectedApt] = useState<Appointment | null>(null);

  // Form State for new appointment
  const [formData, setFormData] = useState({
    patientName: '',
    patientPhone: '+92 3',
    patientAge: 30,
    doctorId: doctors[0]?.id || '',
    date: new Date().toISOString().split('T')[0],
    time: '10:00',
    type: 'Consultation' as const,
    reason: '',
    fee: 2500,
  });

  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch = 
      apt.patientName.toLowerCase().includes(search.toLowerCase()) ||
      apt.patientPhone.includes(search) ||
      apt.appointmentNumber.toLowerCase().includes(search.toLowerCase());

    const matchesDoctor = doctorFilter === 'all' || apt.doctorId === doctorFilter;
    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;

    return matchesSearch && matchesDoctor && matchesStatus;
  });

  const handleCreateAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.patientName || !formData.patientPhone || !formData.reason) {
      showToast('Please fill out all mandatory fields.', 'error');
      return;
    }

    // Check doctor conflict
    const conflict = appointments.find(
      (a) => a.doctorId === formData.doctorId && a.date === formData.date && a.time === formData.time && a.status !== 'Cancelled'
    );

    if (conflict) {
      showToast(`Conflict detected: Doctor already has an appointment at ${formData.time} on ${formData.date}.`, 'error');
      return;
    }

    const doc = doctors.find(d => d.id === formData.doctorId) || doctors[0];
    const newApt = addAppointment({
      patientId: `pat-${Date.now().toString().slice(-4)}`,
      patientName: formData.patientName,
      patientPhone: formData.patientPhone,
      patientAge: Number(formData.patientAge),
      doctorId: doc.id,
      doctorName: doc.name,
      date: formData.date,
      time: formData.time,
      type: formData.type,
      status: 'Scheduled',
      reason: formData.reason,
      fee: Number(formData.fee)
    });

    setModalOpen(false);
    setFormData({
      patientName: '',
      patientPhone: '+92 3',
      patientAge: 30,
      doctorId: doctors[0]?.id || '',
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      type: 'Consultation',
      reason: '',
      fee: 2500,
    });
  };

  const handleCheckInToQueue = (apt: Appointment) => {
    addToQueue(apt.patientId, apt.doctorId, apt.id);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Appointment Management
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Schedule, modify, and track patient consultations with double-booking safety
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition flex items-center gap-2 shadow-sm shadow-blue-700/20"
        >
          <Plus className="w-4 h-4" />
          <span>Book Appointment</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by patient name, phone (+92), or token..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full text-xs pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:outline-none focus:border-blue-600 transition"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Doctor Filter */}
          <select
            value={doctorFilter}
            onChange={(e) => setDoctorFilter(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none text-slate-700"
          >
            <option value="all">All Doctors</option>
            {doctors.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-xs px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none text-slate-700"
          >
            <option value="all">All Statuses</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Waiting">Waiting</option>
            <option value="In Consultation">In Consultation</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Appointments Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5">Apt #</th>
                <th className="px-5 py-3.5">Patient Details</th>
                <th className="px-4 py-3.5">Doctor & Specialty</th>
                <th className="px-4 py-3.5">Schedule</th>
                <th className="px-4 py-3.5">Chief Reason</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredAppointments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-400">
                    No appointments match the selected filters.
                  </td>
                </tr>
              ) : (
                filteredAppointments.map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/70 transition">
                    <td className="px-5 py-3 font-mono font-bold text-blue-700">
                      {apt.appointmentNumber}
                    </td>
                    <td className="px-5 py-3">
                      <div className="font-bold text-slate-900">{apt.patientName}</div>
                      <div className="text-[11px] text-slate-500">{apt.patientPhone} • {apt.patientAge}y</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{apt.doctorName}</div>
                      <div className="text-[10px] text-slate-400">Fee: PKR {apt.fee}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-semibold text-slate-800">{apt.date}</div>
                      <div className="text-[11px] text-blue-600 font-medium">{apt.time} ({apt.type})</div>
                    </td>
                    <td className="px-4 py-3 max-w-xs truncate text-slate-600">
                      {apt.reason}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        apt.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
                        apt.status === 'Waiting' ? 'bg-amber-100 text-amber-800' :
                        apt.status === 'In Consultation' ? 'bg-blue-100 text-blue-800' :
                        apt.status === 'Confirmed' ? 'bg-indigo-100 text-indigo-800' :
                        apt.status === 'Cancelled' ? 'bg-rose-100 text-rose-800' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {apt.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right space-x-1">
                      {apt.status !== 'Completed' && apt.status !== 'Waiting' && apt.status !== 'In Consultation' && apt.status !== 'Cancelled' && (
                        <button
                          onClick={() => handleCheckInToQueue(apt)}
                          title="Check-In Patient to Live Queue"
                          className="px-2.5 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded-lg text-[11px] font-bold border border-amber-200 transition"
                        >
                          Check In
                        </button>
                      )}

                      {apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
                        <button
                          onClick={() => updateAppointmentStatus(apt.id, 'Completed')}
                          title="Mark Consultation Complete"
                          className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-[11px] font-bold border border-emerald-200 transition"
                        >
                          Complete
                        </button>
                      )}

                      {apt.status !== 'Cancelled' && apt.status !== 'Completed' && (
                        <button
                          onClick={() => updateAppointmentStatus(apt.id, 'Cancelled')}
                          title="Cancel Appointment"
                          className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg text-[11px] font-bold border border-rose-200 transition"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Create Appointment */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div>
                <h3 className="font-bold text-base text-slate-900">Book New Patient Appointment</h3>
                <p className="text-xs text-slate-500">Auto-checks doctor schedule for conflicts</p>
              </div>
              <button 
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateAppointment} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Patient Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Asad Ullah Khan"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Phone Number (PK)</label>
                  <input
                    type="text"
                    required
                    placeholder="+92 300 1234567"
                    value={formData.patientPhone}
                    onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                    className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Age</label>
                  <input
                    type="number"
                    min="1"
                    max="115"
                    value={formData.patientAge}
                    onChange={(e) => setFormData({ ...formData, patientAge: Number(e.target.value) })}
                    className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Select Doctor</label>
                  <select
                    value={formData.doctorId}
                    onChange={(e) => {
                      const doc = doctors.find(d => d.id === e.target.value);
                      setFormData({ 
                        ...formData, 
                        doctorId: e.target.value,
                        fee: doc?.consultationFee || 2500
                      });
                    }}
                    className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  >
                    {doctors.map(d => (
                      <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700">Appointment Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                    className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  >
                    <option value="Consultation">Consultation</option>
                    <option value="General Checkup">General Checkup</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Dental">Dental</option>
                    <option value="Emergency">Emergency</option>
                    <option value="Routine">Routine</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-slate-700">Date</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="mt-1 w-full text-xs px-2.5 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-slate-700">Time Slot</label>
                  <select
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="mt-1 w-full text-xs px-2.5 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                  >
                    <option value="09:00">09:00 AM</option>
                    <option value="09:30">09:30 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="10:30">10:30 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="11:30">11:30 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="15:30">03:30 PM</option>
                    <option value="16:00">04:00 PM</option>
                    <option value="16:30">04:30 PM</option>
                    <option value="17:00">05:00 PM</option>
                  </select>
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-slate-700">Fee (PKR)</label>
                  <input
                    type="number"
                    value={formData.fee}
                    onChange={(e) => setFormData({ ...formData, fee: Number(e.target.value) })}
                    className="mt-1 w-full text-xs px-2.5 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Primary Reason for Visit</label>
                <textarea
                  required
                  rows={2}
                  placeholder="e.g. Complaining of throat irritation and high fever for 2 days."
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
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
                  Confirm & Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
