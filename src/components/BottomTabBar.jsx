import { motion } from 'framer-motion';
import { Home, Sparkles, ShoppingBag, User } from 'lucide-react';

const tabs = [
  { id: 'profile', label: 'پروفایل', icon: User, disabled: true },
  { id: 'orders', label: 'سفارش‌ها', icon: ShoppingBag, disabled: true },
  { id: 'assistant', label: 'دستیار', icon: Sparkles, disabled: false, primary: true },
  { id: 'home', label: 'خانه', icon: Home, disabled: true },
];

export default function BottomTabBar({ activeTab, onTabChange }) {
  return (
    <div className="shrink-0 bg-bg-primary/80 backdrop-blur-xl border-t border-border/30 pb-[env(safe-area-inset-bottom,8px)]">
      <div className="flex items-end justify-around px-2 pt-2 pb-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;

          if (tab.primary) {
            return (
              <motion.button
                key={tab.id}
                whileTap={{ scale: 0.9 }}
                onClick={() => onTabChange(tab.id)}
                className="flex flex-col items-center gap-0.5 -mt-3 relative"
              >
                <motion.div
                  className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg relative"
                  style={{
                    background: isActive
                      ? 'linear-gradient(135deg, #0A84FF, #007AFF)'
                      : 'linear-gradient(135deg, #E5E5EA, #D1D1D6)',
                  }}
                  animate={{
                    scale: isActive ? 1 : 0.92,
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <Icon
                    size={26}
                    className={isActive ? 'text-white' : 'text-text-secondary'}
                  />
                  {isActive && (
                    <motion.div
                      className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-error rounded-full flex items-center justify-center"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', delay: 0.2 }}
                    >
                      <span className="text-white text-[9px] font-bold">۳</span>
                    </motion.div>
                  )}
                </motion.div>
                <span className={`text-[10px] font-medium ${isActive ? 'text-primary' : 'text-text-secondary'}`}>
                  {tab.label}
                </span>
              </motion.button>
            );
          }

          return (
            <motion.button
              key={tab.id}
              whileTap={tab.disabled ? {} : { scale: 0.9 }}
              onClick={() => !tab.disabled && onTabChange(tab.id)}
              className={`flex flex-col items-center gap-0.5 py-1 px-3 ${tab.disabled ? 'opacity-40' : ''}`}
            >
              <Icon
                size={22}
                className={isActive ? 'text-primary' : 'text-text-secondary'}
              />
              <span className={`text-[10px] font-medium ${isActive ? 'text-primary' : 'text-text-secondary'}`}>
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
