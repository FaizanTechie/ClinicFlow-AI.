import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Activity, 
  ArrowRight, 
  Sparkles, 
  Users, 
  Clock, 
  CheckCircle2, 
  ShieldCheck, 
  ListOrdered, 
  Calendar, 
  BarChart3,
  ChevronRight,
  Stethoscope,
  Building,
  HeartPulse,
  HelpCircle,
  PhoneCall
} from 'lucide-react';
import { useClinic } from '../context/ClinicContext';

export const LandingPage: React.FC = () => {
  const { loginAsDemo } = useClinic();

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Navbar */}
      <nav className="border-b border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">ClinicFlow</span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded-md bg-blue-100 text-blue-800 border border-blue-200">AI</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Healthcare OS for Pakistani Clinics</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition">Features</a>
            <a href="#how-it-works" className="hover:text-blue-600 transition">How It Works</a>
            <a href="#ai-capabilities" className="hover:text-blue-600 transition">Gemini AI</a>
            <a href="#pricing" className="hover:text-blue-600 transition">Pricing (PKR)</a>
            <a href="#faq" className="hover:text-blue-600 transition">FAQ</a>
          </div>

          <div className="flex items-center gap-3">
            <NavLink
              to="/login"
              className="text-sm font-semibold text-slate-700 hover:text-blue-700 px-4 py-2 rounded-xl transition"
            >
              Sign In
            </NavLink>
            <NavLink
              to="/dashboard"
              onClick={() => loginAsDemo('admin')}
              className="text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 px-5 py-2.5 rounded-xl shadow-md shadow-blue-700/20 hover:shadow-lg transition flex items-center gap-2"
            >
              <span>Live Hackathon Demo</span>
              <ArrowRight className="w-4 h-4" />
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 bg-gradient-to-b from-slate-50/80 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            {/* Hackathon Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
              MLH x CNP Hack Day Peshawar • Best AI Startup MVP
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Run Your Clinic Smarter. <br />
              <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-500 bg-clip-text text-transparent">
                Not Harder.
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 font-normal leading-relaxed">
              An intelligent clinic management platform that simplifies appointments, patient queues, and daily operations — so healthcare teams can focus on patients.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <NavLink
                to="/dashboard"
                onClick={() => loginAsDemo('admin')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-base shadow-xl shadow-blue-700/25 hover:shadow-2xl transition flex items-center justify-center gap-3"
              >
                <span>Enter Demo Dashboard</span>
                <ArrowRight className="w-5 h-5" />
              </NavLink>
              <a
                href="#features"
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-bold text-base border border-slate-200 shadow-sm transition flex items-center justify-center gap-2"
              >
                <span>Explore Features</span>
              </a>
            </div>

            {/* Micro Highlights */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero Installation Required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Pakistani Phone & PKR Native</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Powered by Google Gemini 1.5/2.5</span>
              </div>
            </div>
          </div>

          {/* Interactive UI Preview Showcase Card */}
          <div className="mt-16 max-w-5xl mx-auto rounded-3xl bg-slate-900 p-3 shadow-2xl shadow-blue-900/20 border border-slate-800">
            <div className="rounded-2xl bg-white overflow-hidden border border-slate-200">
              {/* Fake Browser Top */}
              <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  <span className="ml-3 text-xs font-mono text-slate-500 bg-white px-3 py-1 rounded-md border border-slate-200">
                    https://clinicflow.pk/dashboard
                  </span>
                </div>
                <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                  Khyber MedCare & Specialist Clinic • Peshawar
                </span>
              </div>

              {/* Mock Dashboard Preview Grid */}
              <div className="p-6 bg-[#F8FAFC] grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-xs text-slate-500 font-medium">Today's Appointments</span>
                  <p className="text-2xl font-bold text-slate-900 mt-1">18 Patients</p>
                  <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1 mt-1">
                    <CheckCircle2 className="w-3 h-3" /> 12 Completed
                  </span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-xs text-slate-500 font-medium">Live Queue Waiting</span>
                  <p className="text-2xl font-bold text-amber-600 mt-1">4 In Waiting</p>
                  <span className="text-[11px] text-slate-500 mt-1 block">Avg. Wait: 15 mins</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-xs text-slate-500 font-medium">Gemini AI Assistant</span>
                  <p className="text-2xl font-bold text-indigo-600 mt-1">Instant Intake</p>
                  <span className="text-[11px] text-indigo-500 mt-1 block">Clinical summaries</span>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <span className="text-xs text-slate-500 font-medium">Today's Collections</span>
                  <p className="text-2xl font-bold text-slate-900 mt-1">PKR 38,500</p>
                  <span className="text-[11px] text-emerald-600 mt-1 block">+18% vs yesterday</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Customers Strip */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-400 mb-6">
            Engineered for Pakistan's Modern Healthcare Providers
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            {['Private Medical Clinics', 'General Practitioners (GPs)', 'Dental Clinics & Surgeons', 'Pediatric Specialists', 'Diagnostic & Day Centers'].map((title, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-50 hover:bg-blue-50/50 border border-slate-200/60 transition">
                <span className="text-sm font-semibold text-slate-800">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section id="features" className="py-20 bg-slate-50/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-blue-700 uppercase tracking-widest">Built for Daily Operational Excellence</h2>
            <p className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Everything your clinic needs on one clean canvas</p>
            <p className="mt-4 text-slate-600 text-sm sm:text-base">Say goodbye to paper token slips, chaotic waiting rooms, and unorganized patient folders.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-6">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Conflict-Free Appointments</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Schedule consultations with automated double-booking prevention, doctor availability filters, and instant WhatsApp-friendly time slots.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-6">
                <ListOrdered className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Live Patient Queue System</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dynamic token generator with estimated waiting times based on each doctor's actual consultation pace. Call next patient in 1 click.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Gemini AI Patient Intake</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Transforms patient-submitted complaints into structured summaries and suggests clarifying questions for the attending physician.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Unified Patient Records</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fast search by Pakistani mobile number (+92), blood group, medical history, past appointment logs, and clinical intake notes.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Executive Clinic Analytics</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Track doctor workload, consultation revenue in PKR, cancellation ratios, and queue bottleneck trends using live Recharts.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Role-Based Security</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Separated access tiers for Clinic Admins, Attending Doctors, and Front-desk Receptionists with Firestore security validation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Deep Dive Section */}
      <section id="ai-capabilities" className="py-20 bg-gradient-to-br from-[#0B1528] to-[#112240] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-xs font-semibold mb-4">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                Google Gemini API Integration
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                AI Built Strictly for Clinical Assistance, Not Disruption
              </h2>
              <p className="mt-4 text-slate-300 text-base leading-relaxed">
                We believe AI in healthcare must respect professional boundaries. ClinicFlow AI does not guess diagnoses or prescribe medications. Instead, it eliminates clerical fatigue:
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600/40 text-blue-400 flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">AI Patient Intake Summarization</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Summarizes free-form patient complaints into chief issues, duration, and key doctor questions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600/40 text-blue-400 flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">Natural Language Operations Assistant</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Ask questions like "How many patients are waiting for Dr. Bilal?" with live authorized context.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-600/40 text-blue-400 flex items-center justify-center mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">Automated Daily Clinic Briefings</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Generates executive operations reports analyzing patient throughput and tomorrow's preparation.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Summary Live Preview Card */}
            <div className="bg-slate-800/90 rounded-2xl border border-slate-700 p-6 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between pb-4 border-b border-slate-700">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-400" />
                  <span className="font-bold text-sm text-white">AI Intake Summary Output</span>
                </div>
                <span className="text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 px-2.5 py-0.5 rounded-full border border-indigo-400/30">
                  gemini-1.5-flash
                </span>
              </div>

              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <span className="text-slate-400 font-medium">Chief Complaint:</span>
                  <p className="text-white font-semibold mt-0.5">Persistent frontal headaches and episodic dizziness</p>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Patient Reported Duration:</span>
                  <p className="text-white mt-0.5">5 days, worse in morning hours</p>
                </div>
                <div>
                  <span className="text-slate-400 font-medium">Questions for Attending Doctor to Clarify:</span>
                  <ul className="list-disc list-inside text-indigo-200 mt-1 space-y-1">
                    <li>Confirm baseline blood pressure readings at home.</li>
                    <li>Verify screen time exposure or visual blurriness.</li>
                    <li>Check history of analgesic overuse.</li>
                  </ul>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/60">
                  <span className="text-slate-400 font-medium">Concise Brief for Doctor:</span>
                  <p className="text-slate-200 mt-1">
                    "Patient (Male, 38) presents with 5-day morning frontal headaches. Mentions work-related stress. Recommend checking vitals and fundoscopy."
                  </p>
                </div>
                <p className="text-[10px] text-slate-400 italic">
                  * Administrative summary for preparation. Does not constitute medical diagnosis.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section (PKR Localized) */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-blue-700 uppercase tracking-widest">Transparent SaaS Pricing</h2>
            <p className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">Simple, predictable plans for Pakistani clinics</p>
            <p className="mt-3 text-xs text-slate-500 font-medium">* Proposed commercial pricing for MVP release. All fees in PKR.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="rounded-2xl border border-slate-200 p-8 flex flex-col justify-between hover:border-slate-300 transition">
              <div>
                <h3 className="font-bold text-lg text-slate-900">Starter</h3>
                <p className="text-xs text-slate-500 mt-1">Single practitioner or dental office</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-slate-900">PKR 2,999</span>
                  <span className="text-xs text-slate-500">/month</span>
                </div>
                <ul className="mt-8 space-y-3 text-xs text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Up to 2 Doctor profiles</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Unlimited appointments</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Live patient queue system</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Patient records & search</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Basic daily analytics</li>
                </ul>
              </div>
              <NavLink
                to="/dashboard"
                onClick={() => loginAsDemo('admin')}
                className="mt-8 w-full py-2.5 rounded-xl border border-slate-300 text-center text-xs font-bold text-slate-800 hover:bg-slate-50 transition"
              >
                Try Starter Demo
              </NavLink>
            </div>

            {/* Professional (Featured) */}
            <div className="rounded-2xl border-2 border-blue-600 p-8 flex flex-col justify-between relative shadow-xl shadow-blue-600/10 bg-blue-50/20">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Most Popular
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900">Professional</h3>
                <p className="text-xs text-slate-500 mt-1">Multi-specialty clinics & medical centers</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-blue-700">PKR 5,999</span>
                  <span className="text-xs text-slate-500">/month</span>
                </div>
                <ul className="mt-8 space-y-3 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Up to 10 Doctor profiles</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Gemini AI Patient Summaries</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Multi-consultation room queues</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Role-based logins (Admin/Doctor/Desk)</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-blue-600" /> Advanced revenue & wait-time analytics</li>
                </ul>
              </div>
              <NavLink
                to="/dashboard"
                onClick={() => loginAsDemo('admin')}
                className="mt-8 w-full py-2.5 rounded-xl bg-blue-700 text-center text-xs font-bold text-white hover:bg-blue-800 shadow-md transition"
              >
                Start Professional Demo
              </NavLink>
            </div>

            {/* Enterprise */}
            <div className="rounded-2xl border border-slate-200 p-8 flex flex-col justify-between hover:border-slate-300 transition">
              <div>
                <h3 className="font-bold text-lg text-slate-900">Enterprise</h3>
                <p className="text-xs text-slate-500 mt-1">Hospital chains & multi-city branches</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold text-slate-900">Custom</span>
                </div>
                <ul className="mt-8 space-y-3 text-xs text-slate-600">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Unlimited doctors & staff</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Dedicated Firebase tenant & backup</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Custom EHR/EMR integrations</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> 24/7 WhatsApp & on-ground support</li>
                </ul>
              </div>
              <a
                href="mailto:contact@clinicflow.pk"
                className="mt-8 w-full py-2.5 rounded-xl border border-slate-300 text-center text-xs font-bold text-slate-800 hover:bg-slate-50 transition"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold text-blue-700 uppercase tracking-widest">Frequently Asked Questions</h2>
            <p className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Everything you need to know about ClinicFlow AI</p>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm">Does the AI replace the doctor's clinical decisions?</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Absolutely not. ClinicFlow AI is strictly an administrative and intake structuring tool. It organizes patient complaints and suggests clarifying questions for the doctor to review before stepping into the room. It never prescribes drugs or claims diagnostic authority.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm">Can we test the product without setting up Firebase or Gemini keys?</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Yes! We built a comprehensive, zero-setup Hackathon Demo Mode pre-loaded with realistic clinics, patients, appointments, queues, and local intelligence engines. Click "Enter Demo Dashboard" to test immediately.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <h4 className="font-bold text-slate-900 text-sm">Is ClinicFlow AI optimized for Pakistan?</h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Yes. Default currencies are set to PKR, phone formats match Pakistani mobile prefixes (+92 3XX), and the scheduling interface is tailored to local OPD and private clinic timings.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0B1528] text-slate-400 py-12 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold">
              CF
            </div>
            <div>
              <span className="font-bold text-sm text-white">ClinicFlow AI</span>
              <p className="text-[11px] text-slate-400">Peshawar, Khyber Pakhtunkhwa, Pakistan</p>
            </div>
          </div>
          <p>© 2026 ClinicFlow AI. MLH x CNP Hack Day Peshawar Edition. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <NavLink to="/dashboard" onClick={() => loginAsDemo('admin')} className="text-blue-400 hover:text-blue-300 font-semibold">
              Enter Demo Mode
            </NavLink>
            <NavLink to="/login" className="hover:text-white">
              Staff Portal
            </NavLink>
          </div>
        </div>
      </footer>
    </div>
  );
};
