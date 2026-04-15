import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Clock, MapPin, CheckCircle, X, ArrowLeft, Plus } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

type StatusFilter = "all" | "upcoming" | "completed" | "cancelled";

const AppointmentHistoryPage = () => {
  const { getAppointments, cancelAppointment, isLoading } = useAuth();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [cancelSuccess, setCancelSuccess] = useState("");

  const appointments = getAppointments();

  const filteredAppointments = appointments.filter((apt) => {
    if (statusFilter === "all") return true;
    return apt.status === statusFilter;
  });

  const handleCancelAppointment = async (appointmentId: string) => {
    try {
      setCancellingId(appointmentId);
      await cancelAppointment(appointmentId);
      setCancelSuccess("Appointment cancelled successfully");
      setTimeout(() => setCancelSuccess(""), 3000);
    } catch (error) {
      console.error("Failed to cancel appointment:", error);
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "bg-blue-500/10 text-blue-700 border-blue-500/30";
      case "completed":
        return "bg-green-500/10 text-green-700 border-green-500/30";
      case "cancelled":
        return "bg-red-500/10 text-red-700 border-red-500/30";
      default:
        return "bg-gray-500/10 text-gray-700 border-gray-500/30";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "upcoming":
        return <Calendar className="w-4 h-4" />;
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "cancelled":
        return <X className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen pt-32 pb-12">
        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="p-2 rounded-lg glass hover:bg-secondary/50 transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="font-display text-3xl font-bold">Appointments</h1>
                <p className="text-muted-foreground text-sm">View and manage your medical appointments</p>
              </div>
            </div>
            <Link
              to="/booking"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <Plus className="w-5 h-5" />
              <span className="text-sm font-semibold">New Appointment</span>
            </Link>
          </motion.div>

          {/* Success Alert */}
          {cancelSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/30 mb-6"
            >
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <p className="text-sm text-green-700">{cancelSuccess}</p>
            </motion.div>
          )}

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass rounded-xl p-4 mb-6 flex gap-2 overflow-x-auto"
          >
            {["all", "upcoming", "completed", "cancelled"].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status as StatusFilter)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  statusFilter === status
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </motion.div>

          {/* Appointments List */}
          <div className="space-y-4">
          {isLoading ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-muted-foreground">Loading appointments...</p>
            </motion.div>
          ) : !filteredAppointments.length ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-2xl p-12 text-center"
            >
              <Calendar className="w-12 h-12 text-muted-foreground/40 mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">No appointments found</h3>
              <p className="text-muted-foreground text-sm mb-6">
                You don't have any {statusFilter === "all" ? "" : statusFilter} appointments.
              </p>
              {statusFilter === "all" && (
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  <Plus className="w-4 h-4" />
                  Book an Appointment
                </Link>
              )}
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filteredAppointments.map((appointment, index) => (
                <motion.div
                  key={appointment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="glass rounded-2xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Main Info */}
                    <div className="md:col-span-2">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-display text-xl font-semibold">{appointment.doctorName}</h3>
                          <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                        </div>
                        <span
                          className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                            appointment.status
                          )}`}
                        >
                          {getStatusIcon(appointment.status)}
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </span>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Calendar className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Date</p>
                            <p className="text-foreground font-medium">{appointment.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Clock className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">Time</p>
                            <p className="text-foreground font-medium">{appointment.time}</p>
                          </div>
                        </div>
                        {appointment.department && (
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-lg bg-primary/10">
                              <MapPin className="w-4 h-4 text-primary" />
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Department</p>
                              <p className="text-foreground font-medium">{appointment.department}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {appointment.notes && (
                        <div className="mt-4 pt-4 border-t border-border">
                          <p className="text-xs text-muted-foreground uppercase mb-2">Notes</p>
                          <p className="text-sm text-foreground">{appointment.notes}</p>
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="md:col-span-1">
                      <div className="flex flex-col gap-2 h-full justify-between">
                        {appointment.status === "upcoming" && (
                          <>
                            <Link
                              to={`/reschedule/${appointment.id}`}
                              className="w-full px-4 py-2 rounded-lg glass text-primary font-medium text-sm hover:bg-secondary/50 transition-colors text-center"
                            >
                              Reschedule
                            </Link>
                            <button
                              onClick={() => handleCancelAppointment(appointment.id)}
                              disabled={cancellingId === appointment.id || isLoading}
                              className="w-full px-4 py-2 rounded-lg bg-red-500/10 text-red-600 font-medium text-sm hover:bg-red-500/20 transition-colors disabled:opacity-50"
                            >
                              {cancellingId === appointment.id ? "Cancelling..." : "Cancel"}
                            </button>
                          </>
                        )}
                        {appointment.status === "completed" && (
                          <Link
                            to="/booking"
                            className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity text-center"
                          >
                            Book Again
                          </Link>
                        )}
                        {appointment.status === "cancelled" && (
                          <Link
                            to="/booking"
                            className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity text-center"
                          >
                            Rebook
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

          {/* Summary Stats */}
          {appointments.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-12 grid sm:grid-cols-3 gap-4"
            >
              <div className="glass rounded-xl p-6 text-center">
                <p className="text-3xl font-bold text-primary">
                  {appointments.filter((a) => a.status === "upcoming").length}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Upcoming Appointments</p>
              </div>
              <div className="glass rounded-xl p-6 text-center">
                <p className="text-3xl font-bold text-green-600">
                  {appointments.filter((a) => a.status === "completed").length}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Completed Appointments</p>
              </div>
              <div className="glass rounded-xl p-6 text-center">
                <p className="text-3xl font-bold text-red-600">
                  {appointments.filter((a) => a.status === "cancelled").length}
                </p>
                <p className="text-sm text-muted-foreground mt-1">Cancelled Appointments</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default AppointmentHistoryPage;
