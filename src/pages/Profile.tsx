import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { User, Mail, Phone, Calendar, Droplet, AlertCircle, CheckCircle, ArrowLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

const ProfilePage = () => {
  const { patient, updateProfile, isLoading, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    firstName: patient?.firstName || "",
    lastName: patient?.lastName || "",
    email: patient?.email || "",
    phone: patient?.phone || "",
    dateOfBirth: patient?.dateOfBirth || "",
    gender: patient?.gender || "male",
    bloodType: patient?.bloodType || "O+",
    allergies: patient?.allergies || "",
    emergencyContact: patient?.emergencyContact || "",
    emergencyPhone: patient?.emergencyPhone || "",
    insurance: patient?.insurance || "",
    insuranceNumber: patient?.insuranceNumber || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setError("");
    setSuccess("");

    try {
      await updateProfile(formData);
      setSuccess("Profile updated successfully!");
      setIsEditing(false);
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update profile");
    }
  };

  const handleCancel = () => {
    setFormData({
      firstName: patient?.firstName || "",
      lastName: patient?.lastName || "",
      email: patient?.email || "",
      phone: patient?.phone || "",
      dateOfBirth: patient?.dateOfBirth || "",
      gender: patient?.gender || "male",
      bloodType: patient?.bloodType || "O+",
      allergies: patient?.allergies || "",
      emergencyContact: patient?.emergencyContact || "",
      emergencyPhone: patient?.emergencyPhone || "",
      insurance: patient?.insurance || "",
      insuranceNumber: patient?.insuranceNumber || "",
    });
    setIsEditing(false);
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
                <h1 className="font-display text-3xl font-bold">My Profile</h1>
                <p className="text-muted-foreground text-sm">Manage your personal and medical information</p>
              </div>
            </div>
            <button
              onClick={() => {
                logout();
              }}
              className="px-4 py-2 rounded-lg glass text-muted-foreground hover:text-foreground transition-colors text-sm"
            >
              Sign Out
            </button>
          </motion.div>

          {/* Success Alert */}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/30 mb-6"
            >
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <p className="text-sm text-green-700">{success}</p>
            </motion.div>
          )}

          {/* Error Alert */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/30 mb-6"
            >
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </motion.div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-6 lg:col-span-1"
            >
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-primary" />
                </div>
                <h2 className="font-display text-xl font-semibold">
                  {patient?.firstName} {patient?.lastName}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">{patient?.email}</p>
                <div className="mt-4 pt-4 border-t border-border space-y-2 text-left">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">{patient?.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Droplet className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">{patient?.bloodType}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Profile Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-6 lg:col-span-2"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg font-semibold">Personal Information</h3>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              {isEditing ? (
                <div className="space-y-4">
                  {/* Name Fields */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">First Name</label>
                      <input
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Last Name</label>
                      <input
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                  </div>

                  {/* Contact Fields */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Email</label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled
                      className="w-full bg-secondary rounded-lg px-3 py-2 text-sm opacity-50 cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Phone</label>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                    />
                  </div>

                  {/* Medical Info */}
                  <div className="grid sm:grid-cols-3 gap-4 pt-4 border-t border-border">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Date of Birth</label>
                      <input
                        name="dateOfBirth"
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Gender</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                      >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Blood Type</label>
                      <select
                        name="bloodType"
                        value={formData.bloodType}
                        onChange={handleChange}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                      >
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>
                  </div>

                  {/* Allergies */}
                  <div className="pt-4">
                    <label className="text-sm font-medium text-foreground mb-1 block">Known Allergies</label>
                    <textarea
                      name="allergies"
                      value={formData.allergies}
                      onChange={handleChange}
                      rows={3}
                      className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50 resize-none"
                    />
                  </div>

                  {/* Emergency Contact */}
                  <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Emergency Contact Name</label>
                      <input
                        name="emergencyContact"
                        value={formData.emergencyContact}
                        onChange={handleChange}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Emergency Phone</label>
                      <input
                        name="emergencyPhone"
                        value={formData.emergencyPhone}
                        onChange={handleChange}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                  </div>

                  {/* Insurance */}
                  <div className="grid sm:grid-cols-2 gap-4 pt-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Insurance Provider</label>
                      <input
                        name="insurance"
                        value={formData.insurance}
                        onChange={handleChange}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Policy Number</label>
                      <input
                        name="insuranceNumber"
                        value={formData.insuranceNumber}
                        onChange={handleChange}
                        className="w-full bg-secondary rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary/50"
                      />
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-6 border-t border-border">
                    <button
                      onClick={handleSave}
                      disabled={isLoading}
                      className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                      {isLoading ? "Saving..." : "Save Changes"}
                    </button>
                    <button
                      onClick={handleCancel}
                      disabled={isLoading}
                      className="flex-1 py-2 rounded-lg glass font-semibold hover:bg-secondary/50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Full Name</p>
                      <p className="text-foreground font-medium mt-1">
                        {patient?.firstName} {patient?.lastName}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Email Address</p>
                      <p className="text-foreground font-medium mt-1">{patient?.email}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Phone Number</p>
                      <p className="text-foreground font-medium mt-1">{patient?.phone}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Date of Birth</p>
                      <p className="text-foreground font-medium mt-1">{patient?.dateOfBirth || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Gender</p>
                      <p className="text-foreground font-medium mt-1 capitalize">{patient?.gender || "Not set"}</p>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">Blood Type</p>
                      <p className="text-foreground font-medium mt-1">{patient?.bloodType || "Not set"}</p>
                    </div>
                  </div>

                  {patient?.allergies && (
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs font-medium text-muted-foreground uppercase">Known Allergies</p>
                      <p className="text-foreground mt-1">{patient.allergies}</p>
                    </div>
                  )}

                  {(patient?.emergencyContact || patient?.emergencyPhone) && (
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs font-medium text-muted-foreground uppercase mb-2">Emergency Contact</p>
                      <div className="space-y-1">
                        <p className="text-foreground text-sm">{patient?.emergencyContact}</p>
                        <p className="text-foreground text-sm">{patient?.emergencyPhone}</p>
                      </div>
                    </div>
                  )}

                  {(patient?.insurance || patient?.insuranceNumber) && (
                    <div className="pt-4 border-t border-border">
                      <p className="text-xs font-medium text-muted-foreground uppercase mb-2">Insurance Information</p>
                      <div className="space-y-1">
                        <p className="text-foreground text-sm">{patient?.insurance}</p>
                        <p className="text-foreground text-sm">{patient?.insuranceNumber}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default ProfilePage;
