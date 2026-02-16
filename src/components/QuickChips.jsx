import { motion } from 'framer-motion';

export default function QuickChips({ chips, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 justify-start">
      {chips.map((chip, index) => (
        <motion.button
          key={chip}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.06, type: 'spring', stiffness: 400, damping: 25 }}
          whileTap={{ scale: 0.92 }}
          onClick={() => onSelect(chip)}
          className="px-4 py-2 bg-bg-primary text-user-bubble text-[13px] font-medium rounded-full border border-user-bubble/25 shadow-sm active:bg-user-bubble/5 transition-colors"
        >
          {chip}
        </motion.button>
      ))}
    </div>
  );
}
