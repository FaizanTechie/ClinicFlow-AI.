export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'doctor' | 'receptionist';
  clinicId: string;
  avatar?: string;
  specialty?: string;
}

export interface Clinic {
  id: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  currency: string;
  avgConsultationMinutes: number;
}

export type AppointmentStatus = 
  | 'Scheduled' 
  | 'Confirmed' 
  | 'Waiting' 
  | 'In Consultation' 
  | 'Completed' 
  | 'Cancelled';

export type QueueStatus = 
  | 'Waiting' 
  | 'Called' 
  | 'In Consultation' 
  | 'Completed' 
  | 'Skipped';

export interface Patient {
  id: string;
  clinicId: string;
  name: string;
  age: number;
  phone: string;
  email?: string;
  gender: 'Male' | 'Female' | 'Other';
  registrationDate: string;
  address?: string;
  bloodGroup?: string;
  emergencyContact?: string;
  notes?: string;
}

export interface Appointment {
  id: string;
  clinicId: string;
  appointmentNumber: string; // e.g. APT-2026-001
  patientId: string;
  patientName: string;
  patientPhone: string;
  patientAge: number;
  doctorId: string;
  doctorName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  type: 'General Checkup' | 'Follow-up' | 'Consultation' | 'Emergency' | 'Dental' | 'Routine';
  status: AppointmentStatus;
  reason: string;
  notes?: string;
  aiSummaryId?: string;
  fee: number;
  createdAt: string;
}

export interface QueueItem {
  id: string;
  clinicId: string;
  queueNumber: number; // e.g. 1, 2, 3...
  patientId: string;
  patientName: string;
  patientPhone: string;
  appointmentId?: string;
  doctorId: string;
  doctorName: string;
  status: QueueStatus;
  checkInTime: string; // ISO
  calledTime?: string;
  completedTime?: string;
  estimatedWaitMinutes: number;
}

export interface AISummary {
  id: string;
  clinicId: string;
  patientId?: string;
  patientName: string;
  appointmentId?: string;
  chiefComplaint: string;
  duration: string;
  symptomsAndDetails: string;
  clarificationQuestions: string[];
  conciseSummaryForDoctor: string;
  adminContext?: string;
  generatedAt: string;
  isDemo?: boolean;
}

export interface ClinicNotification {
  id: string;
  clinicId: string;
  title: string;
  message: string;
  type: 'appointment' | 'queue' | 'system' | 'ai';
  timestamp: string;
  read: boolean;
  link?: string;
}

export interface ActivityLog {
  id: string;
  clinicId: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  details: string;
  timestamp: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  roomNumber: string;
  availableDays: string[];
  consultationFee: number;
  avatar: string;
}
