import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function VendorAssistButton({ onClick }) {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 300, damping: 20 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className="absolute bottom-24 left-5 z-30"
    >
      <div className="relative">
        {/* Pulse ring */}
        <div
          className="absolute inset-0 bg-primary rounded-full"
          style={{ animation: 'pulse-ring 2s ease-in-out infinite' }}
        />
        {/* Button */}
        <div className="relative w-14 h-14 bg-gradient-to-br from-snapp-green to-primary rounded-full flex items-center justify-center shadow-lg shadow-primary/30">
          <Sparkles size={24} className="text-white" />
        </div>
        {/* Badge */}
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-error rounded-full flex items-center justify-center border-2 border-bg-primary">
          <span className="text-white text-[9px] font-bold">۳</span>
        </div>
      </div>
    </motion.button>
  );
}
