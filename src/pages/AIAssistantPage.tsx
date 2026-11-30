import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  FileText, 
  Bot, 
  Copy, 
  Check, 
  RefreshCw, 
  ShieldAlert, 
  Calendar, 
  User, 
  Clock,
  ArrowRight,
  TrendingUp,
  Download
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const AIAssistantPage: React.FC = () => {
  const { 
    patients, 
    doctors, 
    appointments, 
    queue, 
    addAISummary, 
    aiSummaries, 
    clinic,
    showToast 
  } = useClinic();

  const [activeTab, setActiveTab] = useState<'intake' | 'assistant' | 'report'>('intake');

  // FEATURE A: AI Patient Intake Form State
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0]?.id || '');
  const [chiefComplaint, setChiefComplaint] = useState('Persistent throbbing headache on right temple with mild nausea');
  const [duration, setDuration] = useState('4 days, exacerbated under bright sunlight');
  const [symptomsAndDetails, setSymptomsAndDetails] = useState('Took paracetamol at home with minimal relief. No vomiting. Experiences neck stiffness after late evening office shifts.');
  const [adminContext, setAdminContext] = useState('Patient scheduled with Dr. Bilal Arshad (Room 101). Non-emergency walk-in.');
  const [intakeLoading, setIntakeLoading] = useState(false);
  const [summaryResult, setSummaryResult] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // FEATURE B: AI Admin Assistant Chat
  const [chatQuestion, setChatQuestion] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'assistant'; text: string; source?: string }>>([
    {
      sender: 'assistant',
      text: `Hello! I am your ClinicFlow AI Operations Assistant. Ask me anything about today's ${appointments.length} appointments, the ${queue.filter(q => q.status === 'Waiting').length} patients waiting in the queue, or doctor room schedules.`
    }
  ]);

  // FEATURE C: Daily Report
  const [reportLoading, setReportLoading] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<string | null>(null);

  // Handle Tab A: Generate Intake Summary
  const handleGenerateSummary = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chiefComplaint) {
      showToast('Chief complaint is required', 'error');
      return;
    }

    setIntakeLoading(true);
    setSummaryResult(null);

    const pat = patients.find(p => p.id === selectedPatientId);

    try {
      const res = await fetch('/api/ai/intake-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientName: pat?.name || 'Walk-in Patient',
          age: pat?.age || 35,
          gender: pat?.gender || 'Male',
          chiefComplaint,
          duration,
          symptomsAndDetails,
          adminContext
        })
      });

      const data = await res.json();
      if (data.data) {
        setSummaryResult(data);
        // Persist to context and history
        addAISummary({
          patientId: pat?.id,
          patientName: pat?.name || 'Walk-in Patient',
          chiefComplaint: data.data.chiefComplaint,
          duration: data.data.duration,
          symptomsAndDetails: data.data.symptomsAndDetails,
          clarificationQuestions: data.data.clarificationQuestions,
          conciseSummaryForDoctor: data.data.conciseSummaryForDoctor,
          adminContext
        });
      }
    } catch (err) {
      console.error(err);
      showToast('Error generating AI intake summary', 'error');
    } finally {
      setIntakeLoading(false);
    }
  };

  // Handle Tab B: Ask Operations Assistant
  const handleAskAssistant = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatQuestion.trim()) return;

    const userText = chatQuestion.trim();
    setChatQuestion('');
    setChatHistory(prev => [...prev, { sender: 'user', text: userText }]);
    setChatLoading(true);

    // Build authorized context snapshot
    const context = {
      clinicName: clinic.name,
      todayAppointmentsCount: appointments.length,
      waitingPatientsCount: queue.filter(q => q.status === 'Waiting').length,
      inConsultationCount: queue.filter(q => q.status === 'In Consultation').length,
      completedCount: appointments.filter(a => a.status === 'Completed').length,
      avgWaitMinutes: 15,
      activeDoctors: doctors.map(d => ({ name: d.name, room: d.roomNumber, specialty: d.specialty })),
      upcomingAppointments: appointments.slice(0, 5).map(a => ({ patient: a.patientName, time: a.time, doctor: a.doctorName }))
    };

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userText, context })
      });
      const data = await res.json();
      setChatHistory(prev => [...prev, { sender: 'assistant', text: data.answer, source: data.source }]);
    } catch (err) {
      setChatHistory(prev => [...prev, { sender: 'assistant', text: 'Error connecting to operations assistant.' }]);
    } finally {
      setChatLoading(false);
    }
  };

  // Handle Tab C: Generate Daily Report
  const handleGenerateReport = async () => {
    setReportLoading(true);
    const completedCount = appointments.filter(a => a.status === 'Completed').length;
    const stats = {
      totalAppointments: appointments.length,
      completedAppointments: completedCount,
      waitingPatients: queue.filter(q => q.status === 'Waiting').length,
      cancelledAppointments: appointments.filter(a => a.status === 'Cancelled').length,
      inConsultation: queue.filter(q => q.status === 'In Consultation').length,
      avgWaitMinutes: 16,
      revenue: completedCount * 2500
    };

    try {
      const res = await fetch('/api/ai/daily-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stats, clinicName: clinic.name })
      });
      const data = await res.json();
      setGeneratedReport(data.report);
      showToast('Daily operations report generated!', 'success');
    } catch (err) {
      showToast('Failed to generate daily report', 'error');
    } finally {
      setReportLoading(false);
    }
  };

  const handleCopySummary = () => {
    if (!summaryResult?.data) return;
    const text = `CLINICAL INTAKE SUMMARY (ClinicFlow AI)
Patient: ${summaryResult.data.patientName || 'Patient'}
Chief Complaint: ${summaryResult.data.chiefComplaint}
Duration: ${summaryResult.data.duration}
Key Symptoms: ${summaryResult.data.symptomsAndDetails}
Recommended Questions for Doctor:
${summaryResult.data.clarificationQuestions?.map((q: string, i: number) => `${i+1}. ${q}`).join('\n')}
Summary for Attending Doctor:
${summaryResult.data.conciseSummaryForDoctor}

Notice: Administrative summary only. Does not replace professional medical judgment.`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast('Summary copied to clipboard', 'info');
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl md:text-2xl font-extrabold text-slate-900 tracking-tight">
              Clinical & Administrative AI Suite
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200">
              Google Gemini Powered
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-500">
            Intelligent patient intake structuring, natural language clinic queries, and operations briefings
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center p-1 rounded-xl bg-slate-200/70 text-xs font-bold">
          <button
            onClick={() => setActiveTab('intake')}
            className={`px-3.5 py-1.5 rounded-lg transition ${
              activeTab === 'intake' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            A. Intake Summarizer
          </button>
          <button
            onClick={() => setActiveTab('assistant')}
            className={`px-3.5 py-1.5 rounded-lg transition ${
              activeTab === 'assistant' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            B. Admin Assistant
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className={`px-3.5 py-1.5 rounded-lg transition ${
              activeTab === 'report' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            C. Daily Clinic Report
          </button>
        </div>
      </div>

      {/* Safety Guardrail Alert Banner */}
      <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 flex items-start gap-3 text-xs text-blue-900">
        <ShieldAlert className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-bold">Medical Safety & Regulatory Policy: </span>
          ClinicFlow AI strictly generates administrative summaries and operational briefs. It does not formulate clinical diagnoses, prescribe pharmacological agents, or substitute for licensed medical practitioners.
        </div>
      </div>

      {/* TAB A: AI PATIENT INTAKE SUMMARIZER */}
      {activeTab === 'intake' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Intake Input Form */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-sm text-slate-900 mb-1 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-700" />
              <span>Patient Intake Form</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">Enter patient-reported symptoms to generate structured physician briefings</p>

            <form onSubmit={handleGenerateSummary} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700">Patient File</label>
                <select
                  value={selectedPatientId}
                  onChange={(e) => setSelectedPatientId(e.target.value)}
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                >
                  {patients.map(p => (
                    <option key={p.id} value={p.id}>{p.name} ({p.age}y, {p.phone})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Chief Complaint (Patient Words)</label>
                <input
                  type="text"
                  required
                  value={chiefComplaint}
                  onChange={(e) => setChiefComplaint(e.target.value)}
                  placeholder="e.g. Constant right ear pain and ringing"
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Duration of Symptoms</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g. Started 3 days ago after swimming"
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Additional Details & Context</label>
                <textarea
                  rows={3}
                  value={symptomsAndDetails}
                  onChange={(e) => setSymptomsAndDetails(e.target.value)}
                  placeholder="Reported home remedies, allergies, or related discomfort..."
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">Administrative Context</label>
                <input
                  type="text"
                  value={adminContext}
                  onChange={(e) => setAdminContext(e.target.value)}
                  placeholder="e.g. Referred from ENT clinic or routine walk-in"
                  className="mt-1 w-full text-xs px-3 py-2 border border-slate-300 rounded-xl focus:outline-none focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                disabled={intakeLoading}
                className="w-full py-2.5 px-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs shadow-md shadow-blue-700/20 transition flex items-center justify-center gap-2"
              >
                {intakeLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing with Gemini AI...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-indigo-300" />
                    <span>Generate AI Summary</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* AI Intake Output Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
            {summaryResult ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    <h3 className="font-bold text-sm text-slate-900">Physician Intake Brief</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {summaryResult.source}
                    </span>
                    <button
                      onClick={handleCopySummary}
                      className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 transition"
                      title="Copy Summary"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="font-semibold text-slate-500 uppercase tracking-wider text-[10px]">1. Main Reported Issue</span>
                    <p className="font-bold text-slate-900 mt-0.5">{summaryResult.data.chiefComplaint}</p>
                    <p className="text-[11px] text-slate-500 mt-1">Duration: {summaryResult.data.duration}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="font-semibold text-slate-500 uppercase tracking-wider text-[10px]">2. Patient Reported Details</span>
                    <p className="text-slate-700 mt-0.5 leading-relaxed">{summaryResult.data.symptomsAndDetails}</p>
                  </div>

                  <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100">
                    <span className="font-bold text-indigo-900 uppercase tracking-wider text-[10px]">3. Questions Doctor May Clarify</span>
                    <ul className="mt-1.5 space-y-1 list-disc list-inside text-indigo-950">
                      {summaryResult.data.clarificationQuestions?.map((q: string, idx: number) => (
                        <li key={idx}>{q}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-900 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">4. Executive Summary for Doctor</span>
                    <p className="mt-1 text-slate-200 font-medium leading-relaxed">
                      "{summaryResult.data.conciseSummaryForDoctor}"
                    </p>
                  </div>

                  <p className="text-[10px] text-slate-400 italic">
                    {summaryResult.data.disclaimer}
                  </p>
                </div>
              </div>
            ) : (
              <div className="text-center py-24 text-slate-400 text-xs">
                <Sparkles className="w-10 h-10 mx-auto mb-3 text-indigo-300" />
                <p className="font-semibold text-slate-700">No Summary Generated Yet</p>
                <p className="mt-1">Fill out the patient complaint on the left and click "Generate AI Summary".</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB B: AI ADMINISTRATIVE ASSISTANT */}
      {activeTab === 'assistant' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[580px]">
          {/* Assistant Header */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-600 text-white flex items-center justify-center shadow-xs">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">Clinic Operations AI Assistant</h3>
                <p className="text-[11px] text-slate-500">Live query assistant for Peshawar clinic operations</p>
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              Live Data Connected
            </span>
          </div>

          {/* Chat Messages Log */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4">
            {chatHistory.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 text-xs ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center flex-shrink-0 font-bold text-xs mt-1">
                    AI
                  </div>
                )}
                <div
                  className={`max-w-md p-3.5 rounded-2xl leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-700 text-white font-medium rounded-br-xs'
                      : 'bg-slate-100 text-slate-800 rounded-bl-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.source && (
                    <span className="block mt-1 text-[9px] text-slate-400 font-mono">source: {msg.source}</span>
                  )}
                </div>
              </div>
            ))}
            {chatLoading && (
              <div className="flex gap-3 text-xs justify-start">
                <div className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center flex-shrink-0">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                </div>
                <div className="bg-slate-100 text-slate-500 p-3 rounded-2xl animate-pulse">
                  Analyzing authorized clinic data...
                </div>
              </div>
            )}
          </div>

          {/* Quick Prompts Strip */}
          <div className="p-2.5 border-t border-slate-100 bg-slate-50 flex items-center gap-2 overflow-x-auto text-[11px]">
            <span className="text-slate-400 font-semibold px-2">Suggestions:</span>
            {[
              'How many appointments do we have today?',
              'How many patients are waiting in the queue?',
              'Summarize today\'s clinic activity',
              'Available doctor slots tomorrow?'
            ].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => { setChatQuestion(prompt); }}
                className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-blue-400 whitespace-nowrap transition"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleAskAssistant} className="p-4 border-t border-slate-100 flex items-center gap-2 bg-white">
            <input
              type="text"
              placeholder="Ask a question about today's schedule, waiting list, or doctors..."
              value={chatQuestion}
              onChange={(e) => setChatQuestion(e.target.value)}
              className="flex-1 text-xs px-4 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 bg-slate-50 focus:bg-white"
            />
            <button
              type="submit"
              disabled={chatLoading || !chatQuestion.trim()}
              className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white font-bold text-xs flex items-center gap-1.5 transition"
            >
              <span>Ask</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* TAB C: AI DAILY CLINIC REPORT */}
      {activeTab === 'report' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-4">
            <div>
              <h3 className="font-bold text-base text-slate-900">Executive Daily Operations Report</h3>
              <p className="text-xs text-slate-500">Aggregated throughput analysis, wait-time bottlenecks, and recommendations</p>
            </div>
            <button
              onClick={handleGenerateReport}
              disabled={reportLoading}
              className="px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition flex items-center gap-2 shadow-md shadow-blue-700/20"
            >
              {reportLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Compiling Aggregates...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-indigo-300" />
                  <span>Generate Daily Report</span>
                </>
              )}
            </button>
          </div>

          {generatedReport ? (
            <div className="prose prose-slate max-w-none text-xs leading-relaxed bg-slate-50 p-6 rounded-2xl border border-slate-200 whitespace-pre-line font-sans">
              {generatedReport}
            </div>
          ) : (
            <div className="text-center py-20 text-slate-400 text-xs">
              <TrendingUp className="w-10 h-10 mx-auto mb-3 text-slate-300" />
              <p className="font-bold text-slate-700">No Daily Report Generated Yet</p>
              <p className="mt-1">Click "Generate Daily Report" to let Gemini analyze today's clinic metrics.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
