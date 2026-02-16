import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, EllipsisVertical, Plus, History, Settings, Store, FileText } from 'lucide-react';

export default function TopNavBar({
  title,
  showBack,
  onBack,
  showMenu,
  onMenuToggle,
  menuOpen,
  onNewConversation,
  onStartVendorDemo,
  onViewProductDocs,
}) {
  return (
    <div className="relative shrink-0 z-40">
      <div className="flex items-center justify-between px-4 py-3 bg-bg-primary/80 backdrop-blur-xl border-b border-border/30">
        <div className="w-10 h-10 flex items-center justify-center">
          {showBack ? (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-bg-secondary active:bg-bg-tertiary transition-colors"
            >
              <ArrowRight size={22} className="text-user-bubble" />
            </motion.button>
          ) : (
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-snapp-green to-primary flex items-center justify-center">
              <span className="text-white text-sm">✨</span>
            </div>
          )}
        </div>

        <h1 className="text-[17px] font-semibold text-text-primary">{title}</h1>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onMenuToggle}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-bg-secondary active:bg-bg-tertiary transition-colors"
        >
          <EllipsisVertical size={20} className="text-text-secondary" />
        </motion.button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={onMenuToggle}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -8 }}
              transition={{ duration: 0.15 }}
              className="absolute left-4 top-full mt-1 bg-bg-primary rounded-2xl shadow-xl border border-border/30 overflow-hidden z-50 min-w-[220px]"
            >
              <button
                onClick={onNewConversation}
                className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-bg-secondary active:bg-bg-tertiary transition-colors"
              >
                <Plus size={18} className="text-primary" />
                <span className="text-[15px] text-text-primary">شروع مکالمه جدید</span>
              </button>
              <div className="h-px bg-border/30 mx-4" />
              <button className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-bg-secondary active:bg-bg-tertiary transition-colors">
                <History size={18} className="text-text-secondary" />
                <span className="text-[15px] text-text-primary">تاریخچه گفتگوها</span>
              </button>
              <div className="h-px bg-border/30 mx-4" />
              {onViewProductDocs && (
                <>
                  <button
                    onClick={onViewProductDocs}
                    className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-bg-secondary active:bg-bg-tertiary transition-colors"
                  >
                    <FileText size={18} className="text-text-secondary" />
                    <span className="text-[15px] text-text-primary">Product Documentation</span>
                  </button>
                  <div className="h-px bg-border/30 mx-4" />
                </>
              )}
              {onStartVendorDemo && (
                <>
                  <button
                    onClick={onStartVendorDemo}
                    className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-bg-secondary active:bg-bg-tertiary transition-colors"
                  >
                    <Store size={18} className="text-text-secondary" />
                    <span className="text-[15px] text-text-primary">دموی دستیار فروشگاه</span>
                  </button>
                  <div className="h-px bg-border/30 mx-4" />
                </>
              )}
              <button className="flex items-center gap-3 w-full px-4 py-3.5 hover:bg-bg-secondary active:bg-bg-tertiary transition-colors">
                <Settings size={18} className="text-text-secondary" />
                <span className="text-[15px] text-text-primary">تنظیمات دستیار</span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
