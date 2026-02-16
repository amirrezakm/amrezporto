import { motion, AnimatePresence } from 'framer-motion';
import { Camera } from 'lucide-react';

export default function CameraIntroModal({ isOpen, onContinue, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 z-50 flex flex-col justify-end"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/50" />
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="relative bg-bg-primary rounded-t-3xl shadow-xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drag handle - tap to close */}
          <button
            type="button"
            onClick={onClose}
            className="w-full flex justify-center pt-3 pb-2 cursor-pointer touch-manipulation active:bg-bg-secondary/50 transition-colors"
          >
            <div className="w-10 h-1 bg-border rounded-full" />
          </button>
          <div className="p-5 pb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center mb-4">
              <Camera size={24} className="text-white" />
            </div>
            <h3 className="text-lg font-bold text-text-primary mb-2">
              جستجوی محصول با دوربین
            </h3>
            <p className="text-[14px] text-text-secondary leading-relaxed mb-6">
              با دوربین محصولی که دارید یا در لیست خریدتان است را اسکن کنید و جستجو کنید.
            </p>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={onContinue}
              className="w-full py-2.5 bg-primary text-white rounded-xl text-[13px] font-medium flex items-center justify-center"
            >
              ادامه
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
