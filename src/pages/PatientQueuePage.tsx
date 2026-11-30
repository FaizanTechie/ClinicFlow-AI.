import React, { useState } from 'react';
import { 
  ListOrdered, 
  Clock, 
  UserCheck, 
  CheckCircle2, 
  Play, 
  SkipForward, 
  AlertCircle, 
  Phone, 
  Plus, 
  Stethoscope,
  Volume2
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { QueueStatus } from '../types';

export const PatientQueuePage: React.FC = () => {
  const { 
    queue, 
    doctors, 
    patients, 
    clinic, 
    addToQueue, 
    updateQueueStatus, 
    callNextPatient, 
    completeConsultation,
    showToast 
  } = useClinic();

  const [selectedDoctorFilter, setSelectedDoctorFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [quickPatientId, setQuickPatientId] = useState(patients[0]?.id || '');
  const [quickDoctorId, setQuickDoctorId] = useState(doctors[0]?.id || '');

  const filteredQueue = queue.filter(q => {
    if (selectedDoctorFilter === 'all') return true;
    return q.doctorId === selectedDoctorFilter;
  });

  const waitingCount = filteredQueue.filter(q => q.status === 'Waiting').length;
  const inConsultationCount = filteredQueue.filter(q => q.status === 'In Consultation').length;
  const completedCount = filteredQueue.filter(q => q.status === 'Completed').length;

  const handleQuickQueue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPatientId || !quickDoctorId) {
      showToast('Select patient and doctor', 'error');
      return;
    }
    addToQueue(quickPatientId, quickDoctorId);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
              Live Patient Queue Desk
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
              Real-time Active
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-500">
            Automated token assignment, live status updates, and dynamic wait-time estimation
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition flex items-center gap-2 shadow-sm shadow-blue-700/20"
          >
            <Plus className="w-4 h-4" />
            <span>Issue Token (Walk-in)</span>
          </button>
        </div>
      </div>

      {/* Doctor Fast-Action Strips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {doctors.map(doc => {
          const docQueue = queue.filter(q => q.doctorId === doc.id);
          const currentInRoom = docQueue.find(q => q.status === 'In Consultation' || q.status === 'Called');
          const docWaiting = docQueue.filter(q => q.status === 'Waiting');

          return (
            <div key={doc.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{doc.name}</h3>
                    <p className="text-[11px] text-slate-500">{doc.roomNumber} • {doc.specialty}</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                    {docWaiting.length} Waiting
                  </span>
                </div>

                <div className="my-3">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Current in Room</span>
                  {currentInRoom ? (
                    <div className="mt-1 p-2.5 rounded-xl bg-blue-50/70 border border-blue-200 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-extrabold text-blue-900">Token #{currentInRoom.queueNumber}</span>
                        <p className="text-xs font-bold text-slate-900">{currentInRoom.patientName}</p>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white">
                        {currentInRoom.status}
                      </span>
                    </div>
                  ) : (
                    <div className="mt-1 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-400 text-center">
                      Room Available / Idle
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={() => callNextPatient(doc.id)}
                  disabled={docWaiting.length === 0}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    docWaiting.length === 0 
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Call Next Patient</span>
                </button>

                {currentInRoom && (
                  <button
                    onClick={() => completeConsultation(currentInRoom.id)}
                    title="Mark Done"
                    className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Queue Table Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-blue-700" />
            <h3 className="font-bold text-sm text-slate-900">Live Waiting Hall Queue</h3>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Filter Doctor:</span>
            <select
              value={selectedDoctorFilter}
              onChange={(e) => setSelectedDoctorFilter(e.target.value)}
              className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-700"
            >
              <option value="all">All Consultation Rooms</option>
              {doctors.map(d => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-5 py-3.5">Token #</th>
                <th className="px-5 py-3.5">Patient Name</th>
                <th className="px-4 py-3.5">Assigned Doctor</th>
                <th className="px-4 py-3.5">Check-In Time</th>
                <th className="px-4 py-3.5">Est. Wait Duration</th>
                <th className="px-4 py-3.5">Queue Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredQueue.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-400">
                    No patients in the queue for this doctor.
                  </td>
                </tr>
              ) : (
                filteredQueue.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition">
                    <td className="px-5 py-3.5">
                      <div className="w-8 h-8 rounded-xl bg-slate-900 text-white font-extrabold flex items-center justify-center font-mono">
                        #{item.queueNumber}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900">{item.patientName}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{item.patientPhone}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-slate-800">{item.doctorName}</div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600 font-mono">
                      {new Date(item.checkInTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-amber-700">
                      {item.status === 'In Consultation' ? (
                        <span className="text-blue-600 font-bold">In Room</span>
                      ) : item.status === 'Completed' ? (
                        <span className="text-emerald-600">Finished</span>
                      ) : (
                        `~${item.estimatedWaitMinutes} mins`
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        item.status === 'In Consultation' ? 'bg-blue-100 text-blue-800' :
                        item.status === 'Called' ? 'bg-emerald-100 text-emerald-800 animate-pulse' :
                        item.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                        item.status === 'Skipped' ? 'bg-rose-100 text-rose-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-right space-x-1.5">
                      {item.status === 'Waiting' && (
                        <button
                          onClick={() => updateQueueStatus(item.id, 'Called')}
                          className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-[11px] border border-emerald-200 transition"
                        >
                          Call
                        </button>
                      )}

                      {item.status === 'Called' && (
                        <button
                          onClick={() => updateQueueStatus(item.id, 'In Consultation')}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[11px] border border-blue-200 transition"
                        >
                          Start Visit
                        </button>
                      )}

                      {(item.status === 'In Consultation' || item.status === 'Called') && (
                        <button
                          onClick={() => completeConsultation(item.id)}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] transition shadow-xs"
                        >
                          Complete
                        </button>
                      )}

                      {item.status === 'Waiting' && (
                        <button
                          onClick={() => updateQueueStatus(item.id, 'Skipped')}
                          className="px-2 py-1 rounded-lg text-rose-600 hover:bg-rose-50 text-[11px] font-semibold"
                        >
                          Skip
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

      {/* Modal: Fast Issue Token */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-base text-slate-900">Issue Live Queue Token</h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold">✕</button>
            </div>

            <form onSubmit={handleQuickQueue} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Select Registered Patient</label>
                <select
                  value={quickPatientId}
                  onChange={(e) => setQuickPatientId(e.target.value)}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.phone})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Assign to Doctor</label>
                <select
                  value={quickDoctorId}
                  onChange={(e) => setQuickDoctorId(e.target.value)}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                >
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>{d.name} ({d.specialty})</option>
                  ))}
                </select>
              </div>

              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <p className="font-semibold">Automatic Token & Time Engine</p>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  The system will calculate the wait time based on the active queue for this doctor ({clinic.avgConsultationMinutes} min/patient standard).
                </p>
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
                  Generate Token
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
