import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, ChefHat, ClipboardList, MessageCircle, Sparkles, Mic, Camera, Send, X } from 'lucide-react';
import { FLOW_TYPES } from '../data/conversations';
import { userLists } from '../data/lists';
import CameraIntroModal from './CameraIntroModal';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'صبح بخیر';
  if (hour < 17) return 'عصر بخیر';
  return 'شب بخیر';
};

const quickActions = [
  {
    id: FLOW_TYPES.FREE,
    title: 'شروع آزاد',
    subtitle: 'بگو چی می‌خوای',
    icon: MessageCircle,
    color: 'from-snapp-green to-primary',
    bgLight: 'bg-blue-50',
  },
  {
    id: FLOW_TYPES.REORDER,
    title: 'سفارش همیشگی',
    subtitle: 'خریدهای هفتگی رو تکرار کن',
    icon: RefreshCw,
    color: 'from-blue-500 to-blue-600',
    bgLight: 'bg-blue-50',
  },
  {
    id: FLOW_TYPES.RECIPE,
    title: 'دستور پخت',
    subtitle: 'از دستور پخت شروع کن',
    icon: ChefHat,
    color: 'from-orange-500 to-red-500',
    bgLight: 'bg-orange-50',
  },
  {
    id: FLOW_TYPES.LISTS,
    title: 'لیست‌های من',
    subtitle: 'لیست‌ها رو مدیریت کن',
    icon: ClipboardList,
    color: 'from-purple-500 to-purple-600',
    bgLight: 'bg-purple-50',
  },
];

const suggestions = [
  { id: 1, icon: '🥛', text: 'شیر تموم شده؟ معمولا هر ۵ روز می‌خری', tag: 'یادآوری' },
  { id: 2, icon: '🎉', text: 'نوروز ۳ روز دیگه‌ست. سبزی پلو و ماهی؟', tag: 'مناسبت' },
  { id: 3, icon: '📋', text: 'لیست «خرید هفتگی» آماده سفارشه', tag: 'لیست' },
  { id: 4, icon: '💚', text: 'محصولات مورد علاقه‌ات تخفیف دارن!', tag: 'تخفیف' },
];

export default function WelcomeScreen({ onStartFlow, onStartCameraFlow, onVoiceSubmit }) {
  const [inputText, setInputText] = useState('');
  const [showCameraIntro, setShowCameraIntro] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const handleSend = () => {
    if (inputText.trim()) {
      onStartFlow(FLOW_TYPES.FREE);
    }
  };

  const handleCameraClick = () => setShowCameraIntro(true);
  const handleCameraContinue = () => {
    setShowCameraIntro(false);
    if (onStartCameraFlow) {
      onStartCameraFlow();
    } else {
      onStartFlow(FLOW_TYPES.REORDER);
    }
  };
  const handleCameraClose = () => setShowCameraIntro(false);

  const handleMicPress = () => {
    if (onVoiceSubmit) {
      setIsRecording(true);
    } else {
      onStartFlow(FLOW_TYPES.REORDER);
    }
  };

  const handleVoiceSend = () => {
    setIsRecording(false);
    onVoiceSubmit?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.3 }}
      className="relative h-full flex flex-col overflow-hidden"
    >
      <div className="flex-1 overflow-y-auto relative">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/80 via-white to-white pointer-events-none" />

      <div className="relative pl-5 pr-8 pt-4 pb-8">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-snapp-green to-primary flex items-center justify-center shadow-lg shadow-primary/20"
            >
              <Sparkles size={24} className="text-white" />
            </motion.div>
            <div>
              <p className="text-text-secondary text-sm">{getGreeting()} علی 👋</p>
              <h2 className="text-xl font-bold text-text-primary">چطور می‌تونم کمکت کنم؟</h2>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 pl-5 pr-8" style={{ scrollSnapType: 'x mandatory' }}>
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <motion.button
                  key={action.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onStartFlow(action.id)}
                  className="flex-shrink-0 w-[140px] bg-bg-primary rounded-2xl p-4 shadow-sm border border-border/20 text-right"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 shadow-sm`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="text-[14px] font-semibold text-text-primary mb-1">{action.title}</h3>
                  <p className="text-[11px] text-text-secondary leading-relaxed">{action.subtitle}</p>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Smart Suggestions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h3 className="text-[13px] font-semibold text-text-secondary mb-3 flex items-center gap-1.5">
            <Sparkles size={14} className="text-primary" />
            پیشنهادهای هوشمند
          </h3>
          <div className="space-y-2.5">
            {suggestions.map((suggestion, index) => (
              <motion.button
                key={suggestion.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.08 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onStartFlow(FLOW_TYPES.FREE)}
                className="w-full flex items-center gap-3 bg-bg-primary rounded-2xl p-3.5 shadow-sm border border-border/20 text-right"
              >
                <span className="text-2xl">{suggestion.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-text-primary leading-relaxed">{suggestion.text}</p>
                </div>
                <span className="text-[10px] text-text-tertiary bg-bg-secondary rounded-full px-2 py-0.5 shrink-0">
                  {suggestion.tag}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Active Lists */}
        {(() => {
          const activeLists = userLists.filter(l => l.status === 'active');
          if (activeLists.length === 0) return null;
          return (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <h3 className="text-[13px] font-semibold text-text-secondary mb-3 flex items-center gap-1.5">
                <ClipboardList size={14} className="text-purple-500" />
                لیست‌های فعال
              </h3>
              <div className="space-y-2.5">
                {activeLists.map((list, index) => {
                  const checkedCount = list.items.filter(i => i.checked).length;
                  const totalCount = list.items.length;
                  return (
                    <motion.button
                      key={list.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.55 + index * 0.08 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onStartFlow(FLOW_TYPES.LISTS)}
                      className="w-full flex items-center gap-3 bg-bg-primary rounded-2xl p-3.5 shadow-sm border border-border/20 text-right"
                    >
                      <span className="text-2xl">{list.recurring ? '🔁' : list.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-[14px] font-semibold text-text-primary">{list.name}</h4>
                        <p className="text-[11px] text-text-secondary mt-0.5">
                          {totalCount > 0
                            ? `${checkedCount} از ${totalCount} خریداری شده`
                            : `${list.itemCount} محصول`}
                          {list.shared && ` · اشتراکی با ${list.sharedWith} نفر`}
                          {list.recurring && ` · موعد بعدی: ${list.nextDate}`}
                        </p>
                      </div>
                      {totalCount > 0 && (
                        <div className="w-9 h-9 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
                          <span className="text-[11px] font-bold text-purple-600">
                            {totalCount - checkedCount}
                          </span>
                        </div>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          );
        })()}
      </div>
      </div>

      {/* Voice Recording Overlay */}
      <AnimatePresence>
        {isRecording && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-0 left-0 right-0 bg-bg-primary border-t border-border/20 px-4 py-6 z-20"
          >
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-[3px] h-10 mb-4">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-[3px] bg-error rounded-full"
                    style={{
                      animation: 'waveform 0.8s ease-in-out infinite',
                      animationDelay: `${i * 0.05}s`,
                      height: '8px',
                    }}
                  />
                ))}
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 bg-error rounded-full animate-pulse" />
                <span className="text-[13px] text-text-secondary font-mono" dir="ltr">0:05</span>
              </div>
              <p className="text-[13px] text-text-secondary mb-4">رها کن برای ارسال</p>
              <div className="flex gap-4">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsRecording(false)}
                  className="w-12 h-12 rounded-full bg-bg-secondary flex items-center justify-center"
                >
                  <X size={20} className="text-text-secondary" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleVoiceSend}
                  className="w-12 h-12 rounded-full bg-error flex items-center justify-center"
                >
                  <Send size={20} className="text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Input Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="shrink-0 bg-bg-primary border-t border-border/20 pl-3 pr-5 py-2.5"
      >
        <CameraIntroModal
          isOpen={showCameraIntro}
          onContinue={handleCameraContinue}
          onClose={handleCameraClose}
        />
        <div className="flex items-center gap-2">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleCameraClick}
            className="w-9 h-9 rounded-full flex items-center justify-center text-text-secondary hover:bg-bg-secondary transition-colors"
          >
            <Camera size={20} />
          </motion.button>
          <div className="flex-1">
            <input
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="چی می‌خوای بخری؟"
              className="w-full px-4 py-2.5 bg-bg-secondary rounded-2xl text-[14px] text-text-primary border border-border/20 outline-none placeholder:text-text-tertiary focus:border-user-bubble/30 transition-colors"
            />
          </div>
          {inputText.trim() ? (
            <motion.button
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              whileTap={{ scale: 0.85 }}
              onClick={handleSend}
              className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-sm shadow-primary/20"
            >
              <Send size={18} className="text-white rotate-180" />
            </motion.button>
          ) : (
            <motion.button
              whileTap={{ scale: 0.85 }}
              onMouseDown={handleMicPress}
              onTouchStart={handleMicPress}
              type="button"
              className="w-9 h-9 rounded-full bg-bg-secondary flex items-center justify-center touch-manipulation"
            >
              <Mic size={20} className="text-text-secondary" />
            </motion.button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
