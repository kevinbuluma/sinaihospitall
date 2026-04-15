import { motion } from "framer-motion";
import { Star, Clock } from "lucide-react";

interface DoctorCardProps {
  name: string;
  specialty: string;
  rating: number;
  available: boolean;
  image: string;
  onBook?: () => void;
}

const DoctorCard = ({ name, specialty, rating, available, image, onBook }: DoctorCardProps) => (
  <motion.div
    whileHover={{ y: -4, scale: 1.02 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="glass rounded-2xl p-5 flex flex-col gap-4"
  >
    <div className="flex items-center gap-4">
      <div className="w-14 h-14 rounded-xl bg-secondary overflow-hidden flex items-center justify-center">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <h3 className="font-display font-semibold text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{specialty}</p>
      </div>
    </div>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1 text-sm">
        <Star className="w-4 h-4 text-primary fill-primary" />
        <span className="text-foreground font-medium">{rating}</span>
      </div>
      <div className="flex items-center gap-1 text-sm">
        <Clock className="w-3.5 h-3.5 text-muted-foreground" />
        <span className={available ? "text-primary" : "text-muted-foreground"}>
          {available ? "Available" : "Unavailable"}
        </span>
      </div>
    </div>
    <button
      onClick={onBook}
      disabled={!available}
      className="w-full py-2.5 rounded-xl text-sm font-medium transition-all bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      Book Appointment
    </button>
  </motion.div>
);

export default DoctorCard;
