import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Check } from "lucide-react";
import DoctorCard from "@/components/DoctorCard";

const doctors = [
  { id: 1, name: "Dr. Grace Wanjiku", specialty: "General Medicine", rating: 4.9, available: true, image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face" },
  { id: 2, name: "Dr. Peter Omondi", specialty: "Internal Medicine", rating: 4.7, available: true, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face" },
  { id: 3, name: "Dr. Faith Njeri", specialty: "Obstetrics & Gynecology", rating: 4.9, available: true, image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=100&h=100&fit=crop&crop=face" },
  { id: 4, name: "Dr. Mary Akinyi", specialty: "Pediatrics", rating: 4.8, available: true, image: "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=100&h=100&fit=crop&crop=face" },
  { id: 5, name: "Dr. James Mwangi", specialty: "Surgery", rating: 4.6, available: true, image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=100&h=100&fit=crop&crop=face" },
  { id: 6, name: "Dr. Ann Wambui", specialty: "Family Medicine", rating: 4.7, available: true, image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=100&h=100&fit=crop&crop=face" },
  { id: 7, name: "Dr. Kevin Otieno", specialty: "Dental", rating: 4.5, available: true, image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=100&h=100&fit=crop&crop=face" },
  { id: 8, name: "Dr. Susan Chebet", specialty: "Cardiology", rating: 4.8, available: false, image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face" },
];

const specialties = ["All", "General Medicine", "Internal Medicine", "Obstetrics & Gynecology", "Pediatrics", "Surgery", "Family Medicine", "Dental", "Cardiology"];

const timeSlots = ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];

const Booking = () => {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [visitType, setVisitType] = useState<"normal" | "urgent">("normal");
  const [confirmed, setConfirmed] = useState(false);

  const today = new Date();
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return d;
  });

  const filtered = doctors.filter((d) => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    const matchSpec = specialty === "All" || d.specialty === specialty;
    return matchSearch && matchSpec;
  });

  const doc = selectedDoctor ? doctors.find((d) => d.id === selectedDoctor) : null;

  if (confirmed && doc) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass rounded-3xl p-12 text-center max-w-md"
        >
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6 glow-primary">
            <Check className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-display text-2xl font-bold mb-2">Appointment Confirmed!</h2>
          <p className="text-muted-foreground mb-6">
            Your appointment with <span className="text-foreground font-medium">{doc.name}</span> has been booked.
          </p>
          <div className="glass rounded-xl p-4 text-sm space-y-2 mb-6 text-left">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Patient</span>
              <span className="text-foreground">{patientName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Phone</span>
              <span className="text-foreground">{patientPhone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date</span>
              <span className="text-foreground">{selectedDate !== null ? days[selectedDate].toLocaleDateString("en-KE", { weekday: "long", month: "long", day: "numeric" }) : ""}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Time</span>
              <span className="text-foreground">{selectedTime}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Department</span>
              <span className="text-foreground">{doc.specialty}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Visit Type</span>
              <span className={visitType === "urgent" ? "text-destructive font-medium" : "text-foreground"}>{visitType === "urgent" ? "🚨 Urgent" : "Normal"}</span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-4">A confirmation SMS will be sent to {patientPhone}</p>
          <button
            onClick={() => { setConfirmed(false); setSelectedDoctor(null); setSelectedDate(null); setSelectedTime(null); setPatientName(""); setPatientPhone(""); }}
            className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Book Another
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-12">
      <div className="container mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold mb-2">Book an Appointment</h1>
          <p className="text-muted-foreground mb-8">Find the right doctor and schedule your visit at Sinai Hospital</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left — Doctor list */}
          <div className="lg:col-span-2 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search doctors..."
                className="w-full bg-secondary rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {specialties.map((s) => (
                <button
                  key={s}
                  onClick={() => setSpecialty(s)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    specialty === s
                      ? "bg-primary text-primary-foreground"
                      : "glass text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {filtered.map((d) => (
                <DoctorCard key={d.id} {...d} onBook={() => setSelectedDoctor(d.id)} />
              ))}
            </div>
          </div>

          {/* Right — Booking panel */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display font-semibold mb-4">
                {doc ? `Booking with ${doc.name}` : "Select a doctor first"}
              </h3>

              {doc && (
                <>
                  {/* Visit type */}
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-2">Visit Type</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setVisitType("normal")}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${visitType === "normal" ? "bg-primary text-primary-foreground" : "glass text-muted-foreground"}`}
                      >
                        Normal
                      </button>
                      <button
                        onClick={() => setVisitType("urgent")}
                        className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${visitType === "urgent" ? "bg-destructive text-destructive-foreground" : "glass text-muted-foreground"}`}
                      >
                        🚨 Urgent
                      </button>
                    </div>
                  </div>

                  {/* Patient info */}
                  <div className="mb-4 space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Patient Name *</p>
                      <input
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Full name"
                        maxLength={100}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Phone Number *</p>
                      <input
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="+254 7XX XXX XXX"
                        maxLength={15}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                  </div>

                  {/* Date picker */}
                  <div className="mb-4">
                    <p className="text-sm text-muted-foreground mb-3">Select Date</p>
                    <div className="grid grid-cols-7 gap-1">
                      {days.map((d, i) => (
                        <button
                          key={i}
                          onClick={() => setSelectedDate(i)}
                          className={`p-2 rounded-lg text-center text-xs transition-colors ${
                            selectedDate === i
                              ? "bg-primary text-primary-foreground"
                              : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <div className="font-medium">{d.toLocaleDateString("en-KE", { weekday: "short" }).slice(0, 2)}</div>
                          <div className="font-bold text-sm">{d.getDate()}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Time slots */}
                  {selectedDate !== null && (
                    <div className="mb-4">
                      <p className="text-sm text-muted-foreground mb-3">Select Time</p>
                      <div className="grid grid-cols-3 gap-2">
                        {timeSlots.map((t) => (
                          <button
                            key={t}
                            onClick={() => setSelectedTime(t)}
                            className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                              selectedTime === t
                                ? "bg-primary text-primary-foreground"
                                : "glass text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Confirm */}
                  {selectedTime && patientName.trim() && patientPhone.trim() && (
                    <button
                      onClick={() => setConfirmed(true)}
                      className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-primary"
                    >
                      Confirm Appointment
                    </button>
                  )}
                  {selectedTime && (!patientName.trim() || !patientPhone.trim()) && (
                    <p className="text-xs text-destructive text-center">Please fill in your name and phone number</p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
