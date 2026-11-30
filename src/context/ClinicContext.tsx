import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  Patient, 
  Appointment, 
  QueueItem, 
  ClinicNotification, 
  ActivityLog, 
  Doctor, 
  AISummary,
  AppointmentStatus,
  QueueStatus
} from '../types';
import { 
  DEMO_CLINIC, 
  DEMO_DOCTORS, 
  INITIAL_PATIENTS, 
  INITIAL_APPOINTMENTS, 
  INITIAL_QUEUE, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_ACTIVITY_LOGS 
} from '../data/demoData';

interface ClinicContextType {
  // Auth & Mode
  user: User | null;
  isDemoMode: boolean;
  setUser: (user: User | null) => void;
  loginAsDemo: (role: 'admin' | 'doctor' | 'receptionist') => void;
  logout: () => void;
  
  // Doctors & Clinic
  clinic: typeof DEMO_CLINIC;
  doctors: Doctor[];
  
  // Patients
  patients: Patient[];
  addPatient: (patient: Omit<Patient, 'id' | 'registrationDate' | 'clinicId'>) => Patient;
  updatePatient: (id: string, updates: Partial<Patient>) => void;
  getPatientById: (id: string) => Patient | undefined;
  
  // Appointments
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id' | 'appointmentNumber' | 'clinicId' | 'createdAt'>) => Appointment;
  updateAppointment: (id: string, updates: Partial<Appointment>) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  
  // Live Queue
  queue: QueueItem[];
  addToQueue: (patientId: string, doctorId: string, appointmentId?: string) => QueueItem;
  updateQueueStatus: (id: string, status: QueueStatus) => void;
  callNextPatient: (doctorId: string) => QueueItem | null;
  completeConsultation: (queueId: string) => void;
  
  // AI Summaries
  aiSummaries: AISummary[];
  addAISummary: (summary: Omit<AISummary, 'id' | 'clinicId' | 'generatedAt'>) => AISummary;
  
  // Notifications & Logs
  notifications: ClinicNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  activityLogs: ActivityLog[];
  
  // Toast notifications helper
  toastMessage: { text: string; type: 'success' | 'error' | 'info' } | null;
  showToast: (text: string, type?: 'success' | 'error' | 'info') => void;
}

const ClinicContext = createContext<ClinicContextType | undefined>(undefined);

export const ClinicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Authentication & Demo Mode State
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('clinicflow_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    // Default demo user is admin
    return {
      id: 'usr-admin-01',
      name: 'Dr. Tariq Mahmood (Clinic Admin)',
      email: 'admin@clinicflow.pk',
      role: 'admin',
      clinicId: DEMO_CLINIC.id,
      specialty: 'Clinical Director & Dental Surgeon'
    };
  });

  // Data Collections (initialized from localStorage if available, or realistic seed data)
  const [patients, setPatients] = useState<Patient[]>(() => {
    const saved = localStorage.getItem('clinicflow_patients');
    return saved ? JSON.parse(saved) : INITIAL_PATIENTS;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('clinicflow_appointments');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });

  const [queue, setQueue] = useState<QueueItem[]>(() => {
    const saved = localStorage.getItem('clinicflow_queue');
    return saved ? JSON.parse(saved) : INITIAL_QUEUE;
  });

  const [aiSummaries, setAiSummaries] = useState<AISummary[]>(() => {
    const saved = localStorage.getItem('clinicflow_summaries');
    return saved ? JSON.parse(saved) : [];
  });

  const [notifications, setNotifications] = useState<ClinicNotification[]>(() => {
    const saved = localStorage.getItem('clinicflow_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('clinicflow_logs');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITY_LOGS;
  });

  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('clinicflow_patients', JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem('clinicflow_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('clinicflow_queue', JSON.stringify(queue));
  }, [queue]);

  useEffect(() => {
    localStorage.setItem('clinicflow_summaries', JSON.stringify(aiSummaries));
  }, [aiSummaries]);

  useEffect(() => {
    localStorage.setItem('clinicflow_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('clinicflow_logs', JSON.stringify(activityLogs));
  }, [activityLogs]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('clinicflow_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('clinicflow_user');
    }
  }, [user]);

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage(prev => (prev?.text === text ? null : prev));
    }, 4000);
  };

  const logActivity = (action: string, details: string) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      clinicId: DEMO_CLINIC.id,
      userId: user?.id || 'sys',
      userName: user?.name || 'Clinic System',
      userRole: user?.role || 'System',
      action,
      details,
      timestamp: new Date().toISOString()
    };
    setActivityLogs(prev => [newLog, ...prev]);
  };

  const createNotification = (title: string, message: string, type: ClinicNotification['type'], link?: string) => {
    const notif: ClinicNotification = {
      id: `notif-${Date.now()}`,
      clinicId: DEMO_CLINIC.id,
      title,
      message,
      type,
      timestamp: new Date().toISOString(),
      read: false,
      link
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const loginAsDemo = (role: 'admin' | 'doctor' | 'receptionist') => {
    setIsDemoMode(true);
    let demoUser: User;
    if (role === 'admin') {
      demoUser = {
        id: 'usr-admin-01',
        name: 'Dr. Tariq Mahmood (Admin)',
        email: 'admin@clinicflow.pk',
        role: 'admin',
        clinicId: DEMO_CLINIC.id,
        specialty: 'Clinical Director & Dental Surgeon'
      };
    } else if (role === 'doctor') {
      demoUser = {
        id: 'doc-01',
        name: 'Dr. Bilal Arshad',
        email: 'dr.bilal@clinicflow.pk',
        role: 'doctor',
        clinicId: DEMO_CLINIC.id,
        specialty: 'Consultant Physician & Internal Medicine'
      };
    } else {
      demoUser = {
        id: 'usr-rec-01',
        name: 'Kalsoom Bibi',
        email: 'reception@clinicflow.pk',
        role: 'receptionist',
        clinicId: DEMO_CLINIC.id
      };
    }
    setUser(demoUser);
    showToast(`Logged in as ${demoUser.name} (${demoUser.role.toUpperCase()})`, 'info');
  };

  const logout = () => {
    setUser(null);
    showToast('Signed out of ClinicFlow AI', 'info');
  };

  // Patient Actions
  const addPatient = (patientData: Omit<Patient, 'id' | 'registrationDate' | 'clinicId'>): Patient => {
    const newPatient: Patient = {
      ...patientData,
      id: `pat-${Date.now().toString().slice(-4)}`,
      clinicId: DEMO_CLINIC.id,
      registrationDate: new Date().toISOString().split('T')[0]
    };
    setPatients(prev => [newPatient, ...prev]);
    logActivity('Patient Registered', `Registered new patient: ${newPatient.name} (${newPatient.phone})`);
    createNotification('Patient Registered', `${newPatient.name} registered into clinic records.`, 'system');
    showToast(`Patient ${newPatient.name} registered successfully!`, 'success');
    return newPatient;
  };

  const updatePatient = (id: string, updates: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    logActivity('Patient Record Updated', `Updated details for patient ID: ${id}`);
    showToast('Patient details updated', 'success');
  };

  const getPatientById = (id: string) => {
    return patients.find(p => p.id === id);
  };

  // Appointment Actions
  const addAppointment = (aptData: Omit<Appointment, 'id' | 'appointmentNumber' | 'clinicId' | 'createdAt'>): Appointment => {
    // Generate next appointment number
    const count = appointments.length + 1;
    const aptNumber = `APT-${new Date().getFullYear().toString().slice(-2)}${count.toString().padStart(3, '0')}`;
    
    const newAppointment: Appointment = {
      ...aptData,
      id: `apt-${Date.now()}`,
      clinicId: DEMO_CLINIC.id,
      appointmentNumber: aptNumber,
      createdAt: new Date().toISOString()
    };

    setAppointments(prev => [newAppointment, ...prev]);
    logActivity('Appointment Booked', `Booked ${aptNumber} for ${newAppointment.patientName} with ${newAppointment.doctorName}`);
    createNotification('Appointment Booked', `${newAppointment.patientName} scheduled with ${newAppointment.doctorName} at ${newAppointment.time}.`, 'appointment');
    showToast(`Appointment ${aptNumber} created successfully!`, 'success');
    return newAppointment;
  };

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
    logActivity('Appointment Updated', `Updated appointment ID: ${id}`);
    showToast('Appointment updated', 'success');
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setAppointments(prev => prev.map(a => {
      if (a.id === id) {
        logActivity('Appointment Status Changed', `Appointment ${a.appointmentNumber} changed to ${status}`);
        return { ...a, status };
      }
      return a;
    }));
    showToast(`Appointment status updated to ${status}`, 'info');
  };

  // Queue Actions
  const addToQueue = (patientId: string, doctorId: string, appointmentId?: string): QueueItem => {
    const patient = patients.find(p => p.id === patientId);
    const doctor = DEMO_DOCTORS.find(d => d.id === doctorId) || DEMO_DOCTORS[0];

    // Compute next sequential queue number for today
    const currentMax = queue.reduce((max, item) => item.queueNumber > max ? item.queueNumber : max, 0);
    const queueNumber = currentMax + 1;

    // Calculate waiting patients ahead for this doctor
    const ahead = queue.filter(q => q.doctorId === doctorId && (q.status === 'Waiting' || q.status === 'In Consultation')).length;
    const estimatedWaitMinutes = ahead * DEMO_CLINIC.avgConsultationMinutes;

    const newItem: QueueItem = {
      id: `q-${Date.now()}`,
      clinicId: DEMO_CLINIC.id,
      queueNumber,
      patientId,
      patientName: patient?.name || 'Walk-in Patient',
      patientPhone: patient?.phone || '+92 300 0000000',
      appointmentId,
      doctorId: doctor.id,
      doctorName: doctor.name,
      status: 'Waiting',
      checkInTime: new Date().toISOString(),
      estimatedWaitMinutes
    };

    setQueue(prev => [...prev, newItem]);

    // If linked to appointment, update appointment status to Waiting
    if (appointmentId) {
      setAppointments(prev => prev.map(a => a.id === appointmentId ? { ...a, status: 'Waiting' } : a));
    }

    logActivity('Patient Queued', `Checked-in ${newItem.patientName} (Token #${queueNumber}) for ${doctor.name}`);
    createNotification('Patient Checked In', `${newItem.patientName} assigned Token #${queueNumber} for ${doctor.name}.`, 'queue');
    showToast(`Token #${queueNumber} assigned to ${newItem.patientName}`, 'success');
    return newItem;
  };

  const updateQueueStatus = (id: string, status: QueueStatus) => {
    setQueue(prev => prev.map(item => {
      if (item.id === id) {
        const updates: Partial<QueueItem> = { status };
        if (status === 'Called') updates.calledTime = new Date().toISOString();
        if (status === 'Completed') updates.completedTime = new Date().toISOString();
        return { ...item, ...updates };
      }
      return item;
    }));
    showToast(`Queue item updated to ${status}`, 'info');
  };

  const callNextPatient = (doctorId: string): QueueItem | null => {
    const doctor = DEMO_DOCTORS.find(d => d.id === doctorId);
    const nextItem = queue.find(q => q.doctorId === doctorId && q.status === 'Waiting');
    if (!nextItem) {
      showToast(`No patients currently waiting for ${doctor?.name || 'this doctor'}`, 'info');
      return null;
    }

    // Move current in-consultation to completed if any
    setQueue(prev => prev.map(item => {
      if (item.doctorId === doctorId && item.status === 'In Consultation') {
        return { ...item, status: 'Completed', completedTime: new Date().toISOString() };
      }
      if (item.id === nextItem.id) {
        return { ...item, status: 'Called', calledTime: new Date().toISOString() };
      }
      return item;
    }));

    // Update appointment if linked
    if (nextItem.appointmentId) {
      setAppointments(prev => prev.map(a => a.id === nextItem.appointmentId ? { ...a, status: 'In Consultation' } : a));
    }

    logActivity('Patient Called', `Called Token #${nextItem.queueNumber} (${nextItem.patientName}) to ${doctor?.roomNumber || 'Consultation Room'}`);
    createNotification('Patient Called', `Token #${nextItem.queueNumber} (${nextItem.patientName}) called by ${doctor?.name}.`, 'queue');
    showToast(`Called Token #${nextItem.queueNumber}: ${nextItem.patientName}!`, 'success');
    return nextItem;
  };

  const completeConsultation = (queueId: string) => {
    const item = queue.find(q => q.id === queueId);
    if (!item) return;

    setQueue(prev => prev.map(q => q.id === queueId ? { ...q, status: 'Completed', completedTime: new Date().toISOString() } : q));

    if (item.appointmentId) {
      setAppointments(prev => prev.map(a => a.id === item.appointmentId ? { ...a, status: 'Completed' } : a));
    }

    logActivity('Consultation Completed', `Completed consultation for Token #${item.queueNumber} (${item.patientName})`);
    createNotification('Consultation Completed', `Consultation finished for Token #${item.queueNumber}.`, 'appointment');
    showToast(`Consultation for ${item.patientName} marked completed.`, 'success');
  };

  const addAISummary = (summaryData: Omit<AISummary, 'id' | 'clinicId' | 'generatedAt'>): AISummary => {
    const newSummary: AISummary = {
      ...summaryData,
      id: `sum-${Date.now()}`,
      clinicId: DEMO_CLINIC.id,
      generatedAt: new Date().toISOString(),
      isDemo: isDemoMode
    };

    setAiSummaries(prev => [newSummary, ...prev]);

    // If attached to appointment, update appointment
    if (newSummary.appointmentId) {
      setAppointments(prev => prev.map(a => a.id === newSummary.appointmentId ? { ...a, aiSummaryId: newSummary.id } : a));
    }

    logActivity('AI Summary Generated', `Generated intake summary for ${newSummary.patientName}`);
    createNotification('AI Intake Summary Ready', `Intake analysis generated for ${newSummary.patientName}.`, 'ai');
    showToast('AI intake summary generated and saved!', 'success');
    return newSummary;
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  return (
    <ClinicContext.Provider value={{
      user,
      isDemoMode,
      setUser,
      loginAsDemo,
      logout,
      clinic: DEMO_CLINIC,
      doctors: DEMO_DOCTORS,
      patients,
      addPatient,
      updatePatient,
      getPatientById,
      appointments,
      addAppointment,
      updateAppointment,
      updateAppointmentStatus,
      queue,
      addToQueue,
      updateQueueStatus,
      callNextPatient,
      completeConsultation,
      aiSummaries,
      addAISummary,
      notifications,
      markNotificationRead,
      markAllNotificationsRead,
      activityLogs,
      toastMessage,
      showToast
    }}>
      {children}
    </ClinicContext.Provider>
  );
};

export const useClinic = () => {
  const context = useContext(ClinicContext);
  if (!context) {
    throw new Error('useClinic must be used within a ClinicProvider');
  }
  return context;
};
