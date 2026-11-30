import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  ArrowUpRight, 
  Plus, 
  Sparkles,
  Phone,
  AlertCircle,
  Activity,
  UserPlus
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

export const OverviewPage: React.FC = () => {
  const { 
    clinic, 
    patients, 
    appointments, 
    queue, 
    activityLogs,
    callNextPatient,
    doctors
  } = useClinic();

  const todayStr = new Date().toISOString().split('T')[0];
  const todayAppointments = appointments.filter(a => a.date === todayStr || a.date === '2026-11-30');
  const waitingPatients = queue.filter(q => q.status === 'Waiting');
  const completedToday = appointments.filter(a => a.status === 'Completed');
  const inConsultation = queue.filter(q => q.status === 'In Consultation');

  // Total fees collected today
  const revenueToday = completedToday.reduce((sum, item) => sum + (item.fee || 2500), 0);

  // Status distribution data for Donut Chart
  const statusCounts = {
    Completed: appointments.filter(a => a.status === 'Completed').length,
    Waiting: appointments.filter(a => a.status === 'Waiting').length,
    'In Consultation': appointments.filter(a => a.status === 'In Consultation').length,
    Scheduled: appointments.filter(a => a.status === 'Scheduled' || a.status === 'Confirmed').length,
    Cancelled: appointments.filter(a => a.status === 'Cancelled').length,
  };

  const pieData = Object.entries(statusCounts)
    .filter(([_, count]) => count > 0)
    .map(([name, value]) => ({ name, value }));

  const STATUS_COLORS: Record<string, string> = {
    Completed: '#10B981',
    Waiting: '#F59E0B',
    'In Consultation': '#3B82F6',
    Scheduled: '#6366F1',
    Cancelled: '#EF4444',
  };

  // Weekly Appointments Chart Data
  const weeklyData = [
    { day: 'Mon', appointments: 14, completed: 12 },
    { day: 'Tue', appointments: 16, completed: 15 },
    { day: 'Wed', appointments: 19, completed: 17 },
    { day: 'Thu', appointments: 22, completed: 20 },
    { day: 'Fri', appointments: 18, completed: 16 },
    { day: 'Sat', appointments: 25, completed: 22 },
    { day: 'Sun', appointments: 8, completed: 8 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner / Welcome */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Clinic Operations Command
          </h2>
          <p className="text-xs md:text-sm text-slate-500 mt-0.5">
            Real-time patient flow, live queues, and appointments for today
          </p>
        </div>
        <div className="flex items-center gap-2">
          <NavLink
            to="/dashboard/ai-assistant"
            className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold border border-indigo-200 transition flex items-center gap-1.5 shadow-xs"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>AI Intake Assistant</span>
          </NavLink>
          <NavLink
            to="/dashboard/appointments"
            className="px-3.5 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm shadow-blue-700/20"
          >
            <Plus className="w-4 h-4" />
            <span>New Appointment</span>
          </NavLink>
        </div>
      </div>

      {/* Top 4 KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Patients */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Patients</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{patients.length}</p>
            <span className="text-[11px] font-medium text-emerald-600 flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> All active Peshawar records
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Card 2: Today's Appointments */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Today's Schedule</span>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">{todayAppointments.length} Booked</p>
            <span className="text-[11px] font-medium text-blue-600 flex items-center gap-1 mt-1">
              Across 3 Consultation Rooms
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Card 3: Live Queue Waiting */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Currently Waiting</span>
            <p className="text-2xl font-extrabold text-amber-600 mt-1">{waitingPatients.length} Patients</p>
            <span className="text-[11px] font-medium text-amber-700 flex items-center gap-1 mt-1">
              <Clock className="w-3 h-3" /> Avg wait ~15 mins
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        {/* Card 4: Completed Consultations & Revenue */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Completed Today</span>
            <p className="text-2xl font-extrabold text-emerald-600 mt-1">{completedToday.length} Visited</p>
            <span className="text-[11px] font-medium text-slate-600 mt-1 block">
              PKR {revenueToday.toLocaleString()} collected
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Live Queue & Today's Appointments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 spans): Today's Appointments Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-700" />
              <h3 className="font-bold text-sm text-slate-900">Today's Appointment Schedule</h3>
            </div>
            <NavLink to="/dashboard/appointments" className="text-xs text-blue-700 hover:text-blue-900 font-semibold flex items-center gap-1">
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </NavLink>
          </div>

          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-100">
                <tr>
                  <th className="px-5 py-3">Patient</th>
                  <th className="px-4 py-3">Time</th>
                  <th className="px-4 py-3">Doctor</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {todayAppointments.slice(0, 5).map((apt) => (
                  <tr key={apt.id} className="hover:bg-slate-50/70 transition">
                    <td className="px-5 py-3">
                      <div className="font-semibold text-slate-900">{apt.patientName}</div>
                      <div className="text-[11px] text-slate-400 font-mono">{apt.patientPhone}</div>
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-800">{apt.time}</td>
                    <td className="px-4 py-3 text-slate-600">{apt.doctorName}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium text-[11px]">
                        {apt.type}
                      </span>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column (1 span): Live Queue Fast-Action Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-sm text-slate-900">Live Queue Tokens</h3>
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                {queue.filter(q => q.status !== 'Completed').length} active
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {queue.filter(q => q.status !== 'Completed').slice(0, 4).map((qItem) => (
                <div 
                  key={qItem.id} 
                  className={`p-3 rounded-xl border flex items-center justify-between ${
                    qItem.status === 'In Consultation' 
                      ? 'bg-blue-50/70 border-blue-200' 
                      : qItem.status === 'Called'
                      ? 'bg-emerald-50/70 border-emerald-200 animate-pulse'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                      #{qItem.queueNumber}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{qItem.patientName}</p>
                      <p className="text-[10px] text-slate-500">{qItem.doctorName}</p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    qItem.status === 'In Consultation' ? 'bg-blue-600 text-white' :
                    qItem.status === 'Called' ? 'bg-emerald-600 text-white' :
                    'bg-amber-100 text-amber-800'
                  }`}>
                    {qItem.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100">
            <button
              onClick={() => callNextPatient(doctors[0].id)}
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Call Next for Dr. Bilal</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <NavLink
              to="/dashboard/queue"
              className="block text-center text-xs font-semibold text-blue-700 hover:text-blue-900 mt-2"
            >
              Manage Full Queue Desk →
            </NavLink>
          </div>
        </div>
      </div>

      {/* Analytics Visualizations Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Appointments Trend Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Weekly Patient Throughput</h3>
              <p className="text-xs text-slate-500">Booked vs Completed Consultations</p>
            </div>
            <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-md">Past 7 Days</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="appointments" fill="#3B82F6" radius={[4, 4, 0, 0]} name="Booked" />
                <Bar dataKey="completed" fill="#10B981" radius={[4, 4, 0, 0]} name="Completed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Appointment Status Donut Chart */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Status Distribution</h3>
            <p className="text-xs text-slate-500 mb-2">Breakdown of appointments</p>

            <div className="h-44 w-full relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.name] || '#94a3b8'} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
              {pieData.map(item => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[item.name] || '#94a3b8' }}></span>
                  <span className="text-slate-600 truncate">{item.name}: <strong>{item.value}</strong></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Log Feed */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h3 className="font-bold text-sm text-slate-900 mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-blue-700" />
          <span>Real-time Clinic Activity Feed</span>
        </h3>

        <div className="space-y-3">
          {activityLogs.slice(0, 5).map((log) => (
            <div key={log.id} className="flex items-start justify-between text-xs py-2 border-b border-slate-100 last:border-0">
              <div className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-blue-600 mt-1.5 flex-shrink-0"></span>
                <div>
                  <p className="font-bold text-slate-800">{log.action}</p>
                  <p className="text-slate-500 text-[11px]">{log.details}</p>
                </div>
              </div>
              <div className="text-right flex-shrink-0 text-[11px] text-slate-400">
                <span className="font-medium text-slate-600">{log.userName}</span>
                <p>{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
