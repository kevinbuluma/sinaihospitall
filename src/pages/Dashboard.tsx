import { motion } from "framer-motion";
import { CalendarDays, Clock, User, Activity, FileText, Bell } from "lucide-react";

const appointments = [
  { id: 1, doctor: "Dr. Grace Wanjiku", specialty: "General Medicine", date: "Apr 18, 2026", time: "10:00 AM", status: "upcoming" },
  { id: 2, doctor: "Dr. Faith Njeri", specialty: "Obstetrics & Gynecology", date: "Apr 22, 2026", time: "14:30 PM", status: "upcoming" },
  { id: 3, doctor: "Dr. Peter Omondi", specialty: "Internal Medicine", date: "Mar 10, 2026", time: "09:00 AM", status: "completed" },
  { id: 4, doctor: "Dr. Kevin Otieno", specialty: "Dental", date: "Feb 15, 2026", time: "11:00 AM", status: "completed" },
];

const stats = [
  { label: "Appointments", value: "8", icon: CalendarDays, change: "+2 this month" },
  { label: "Active Reports", value: "3", icon: FileText, change: "1 pending" },
  { label: "Health Score", value: "92", icon: Activity, change: "+5 from last check" },
];

const Dashboard = () => (
  <div className="min-h-screen pt-32 pb-12">
    <div className="container mx-auto px-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold">Patient Portal</h1>
            <p className="text-muted-foreground">Welcome back — Sinai Hospital, Ongata Rongai</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-xl glass flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary" />
            </button>
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
            </div>
            <p className="font-display text-3xl font-bold">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <p className="text-xs text-primary mt-1">{stat.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Appointments */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-6"
      >
        <h2 className="font-display text-xl font-semibold mb-4">Your Appointments</h2>
        <div className="space-y-3">
          {appointments.map((apt) => (
            <div
              key={apt.id}
              className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors flex-wrap gap-3"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <CalendarDays className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{apt.doctor}</p>
                  <p className="text-sm text-muted-foreground">{apt.specialty}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-foreground">{apt.date}</p>
                <div className="flex items-center gap-1 justify-end">
                  <Clock className="w-3 h-3 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{apt.time}</span>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  apt.status === "upcoming"
                    ? "bg-primary/10 text-primary"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {apt.status}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </div>
);

export default Dashboard;
