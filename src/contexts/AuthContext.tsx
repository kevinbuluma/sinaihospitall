import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { setOfflineData, storeAppointmentsOffline, clearOldOfflineData } from "@/lib/offlineStorage";

export interface Patient {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  bloodType: string;
  allergies: string;
  emergencyContact: string;
  emergencyPhone: string;
  insurance: string;
  insuranceNumber: string;
  profileImage?: string;
}

export interface Appointment {
  id: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: "upcoming" | "completed" | "cancelled";
  notes?: string;
  department: string;
}

interface AuthContextType {
  patient: Patient | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: Omit<Patient, "id">, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<Patient>) => Promise<void>;
  getAppointments: () => Appointment[];
  bookAppointment: (appointment: Omit<Appointment, "id">) => Promise<void>;
  cancelAppointment: (appointmentId: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Initialize auth state from localStorage and setup offline storage
  useEffect(() => {
    const storedPatient = localStorage.getItem("sinai_patient");
    const storedAppointments = localStorage.getItem("sinai_appointments");
    
    if (storedPatient) {
      try {
        const patientData = JSON.parse(storedPatient);
        setPatient(patientData);
        setOfflineData("patient", patientData);
      } catch (error) {
        console.error("Failed to parse stored patient data", error);
      }
    }
    
    if (storedAppointments) {
      try {
        const appointmentsData = JSON.parse(storedAppointments);
        setAppointments(appointmentsData);
        storeAppointmentsOffline(appointmentsData);
      } catch (error) {
        console.error("Failed to parse stored appointments", error);
      }
    }
    
    // Clean up old offline data weekly
    clearOldOfflineData();
    
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simulate API call with localStorage lookup
    setIsLoading(true);
    try {
      // Simulate delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // In a real app, this would call an API
      const storedPatient = localStorage.getItem(`sinai_patient_${email}`);
      if (!storedPatient) {
        throw new Error("Invalid credentials");
      }

      const patientData = JSON.parse(storedPatient);
      
      // Verify password (in production, never store plain passwords)
      const storedPassword = localStorage.getItem(`sinai_password_${email}`);
      if (storedPassword !== password) {
        throw new Error("Invalid credentials");
      }

      setPatient(patientData);
      localStorage.setItem("sinai_patient", JSON.stringify(patientData));
      localStorage.setItem("sinai_auth_token", `token_${email}_${Date.now()}`);
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: Omit<Patient, "id">, password: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      // Check if user already exists
      const existing = localStorage.getItem(`sinai_patient_${data.email}`);
      if (existing) {
        throw new Error("Email already registered");
      }

      // Create new patient
      const newPatient: Patient = {
        ...data,
        id: `patient_${Date.now()}`,
      };

      // Store patient data (in production, use backend)
      localStorage.setItem(`sinai_patient_${data.email}`, JSON.stringify(newPatient));
      localStorage.setItem(`sinai_password_${data.email}`, password);
      
      setPatient(newPatient);
      localStorage.setItem("sinai_patient", JSON.stringify(newPatient));
      localStorage.setItem("sinai_auth_token", `token_${data.email}_${Date.now()}`);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setPatient(null);
    setAppointments([]);
    localStorage.removeItem("sinai_patient");
    localStorage.removeItem("sinai_auth_token");
  };

  const updateProfile = async (data: Partial<Patient>) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));

      if (!patient) throw new Error("Not authenticated");

      const updatedPatient = { ...patient, ...data };
      
      // Update storage
      localStorage.setItem(`sinai_patient_${patient.email}`, JSON.stringify(updatedPatient));
      localStorage.setItem("sinai_patient", JSON.stringify(updatedPatient));
      
      setPatient(updatedPatient);
    } finally {
      setIsLoading(false);
    }
  };

  const getAppointments = () => {
    return appointments.filter(apt => apt.id); // Filter valid appointments
  };

  const bookAppointment = async (appointment: Omit<Appointment, "id">) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      if (!patient) throw new Error("Not authenticated");

      const newAppointment: Appointment = {
        ...appointment,
        id: `apt_${Date.now()}`,
      };

      const updatedAppointments = [...appointments, newAppointment];
      setAppointments(updatedAppointments);
      localStorage.setItem("sinai_appointments", JSON.stringify(updatedAppointments));
      storeAppointmentsOffline(updatedAppointments);
    } finally {
      setIsLoading(false);
    }
  };

  const cancelAppointment = async (appointmentId: string) => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 300));

      const updatedAppointments = appointments.map(apt =>
        apt.id === appointmentId ? { ...apt, status: "cancelled" as const } : apt
      );
      
      setAppointments(updatedAppointments);
      localStorage.setItem("sinai_appointments", JSON.stringify(updatedAppointments));
      storeAppointmentsOffline(updatedAppointments);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        patient,
        isAuthenticated: !!patient,
        isLoading,
        login,
        signup,
        logout,
        updateProfile,
        getAppointments,
        bookAppointment,
        cancelAppointment,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
