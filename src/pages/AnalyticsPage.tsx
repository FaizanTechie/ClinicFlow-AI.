import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Calendar, 
  Clock, 
  DollarSign, 
  ArrowUpRight,
  Filter
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid, 
  Legend 
} from 'recharts';

export const AnalyticsPage: React.FC = () => {
  const { appointments, queue, doctors, clinic } = useClinic();
  const [dateFilter, setDateFilter] = useState<'7days' | '30days' | 'quarter'>('7days');

  // Synthetic Historical Analytics Derived from Clinic Operations
  const trendData = [
    { date: 'Nov 24', appointments: 15, completed: 13, revenue: 32500, waitMinutes: 14 },
    { date: 'Nov 25', appointments: 18, completed: 16, revenue: 40000, waitMinutes: 18 },
    { date: 'Nov 26', appointments: 14, completed: 14, revenue: 35000, waitMinutes: 12 },
    { date: 'Nov 27', appointments: 22, completed: 20, revenue: 50000, waitMinutes: 22 },
    { date: 'Nov 28', appointments: 20, completed: 18, revenue: 45000, waitMinutes: 16 },
    { date: 'Nov 29', appointments: 25, completed: 23, revenue: 57500, waitMinutes: 19 },
    { date: 'Nov 30', appointments: appointments.length, completed: appointments.filter(a => a.status === 'Completed').length, revenue: 38500, waitMinutes: 15 },
  ];

  const doctorWorkload = doctors.map(doc => {
    const docApts = appointments.filter(a => a.doctorId === doc.id);
    const completed = docApts.filter(a => a.status === 'Completed').length;
    return {
      name: doc.name.split(' ')[1] || doc.name,
      total: docApts.length,
      completed,
      revenue: (docApts.length || 1) * doc.consultationFee
    };
  });

  const totalRevenue = trendData.reduce((acc, curr) => acc + curr.revenue, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
            Clinic Operations & Financial Analytics
          </h2>
          <p className="text-xs md:text-sm text-slate-500">
            Real-time charts, patient volume trends, and physician workload analytics in PKR
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="p-1 rounded-xl bg-slate-200/70 text-xs font-bold flex items-center">
            <button
              onClick={() => setDateFilter('7days')}
              className={`px-3 py-1.5 rounded-lg transition ${dateFilter === '7days' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'}`}
            >
              Past 7 Days
            </button>
            <button
              onClick={() => setDateFilter('30days')}
              className={`px-3 py-1.5 rounded-lg transition ${dateFilter === '30days' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'}`}
            >
              Month to Date
            </button>
          </div>
        </div>
      </div>

      {/* Top 4 KPI Metric Strips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Gross Consultations</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">PKR {totalRevenue.toLocaleString()}</p>
          <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1 mt-1">
            <TrendingUp className="w-3.5 h-3.5" /> +14.2% vs previous period
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Patients Seen</span>
          <p className="text-2xl font-extrabold text-blue-700 mt-1">128 Consultations</p>
          <span className="text-[11px] text-slate-500 mt-1 block">91.4% Attendance rate</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Average Waiting Time</span>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">16.2 Minutes</p>
          <span className="text-[11px] text-emerald-600 font-medium mt-1 block">-3.4 min improvement</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Cancellation Ratio</span>
          <p className="text-2xl font-extrabold text-rose-600 mt-1">4.6%</p>
          <span className="text-[11px] text-slate-500 mt-1 block">Well below 10% benchmark</span>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Line: Patient Volume & Wait Times */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Patient Volume & Wait Times</h3>
              <p className="text-xs text-slate-500">Correlation between daily volume and waiting minutes</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '11px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="appointments" stroke="#3B82F6" strokeWidth={2.5} name="Appointments" />
                <Line type="monotone" dataKey="waitMinutes" stroke="#F59E0B" strokeWidth={2} name="Avg Wait (mins)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart: Doctor Workload Comparison */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900">Doctor Workload & Capacity</h3>
              <p className="text-xs text-slate-500">Distribution across active Peshawar specialists</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={doctorWorkload}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '11px' }} />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="total" fill="#6366F1" radius={[4, 4, 0, 0]} name="Total Booked" />
                <Bar dataKey="completed" fill="#10B981" radius={[4, 4, 0, 0]} name="Completed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
