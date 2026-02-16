import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import ChatInterface from './ChatInterface';
import { useChat } from '../hooks/useChat';
import { FLOW_TYPES } from '../data/conversations';

export default function VendorAssistOverlay({ onClose }) {
  const chat = useChat();
  const started = useRef(false);

  useEffect(() => {
    if (!started.current) {
      started.current = true;
      chat.startFlow(FLOW_TYPES.VENDOR_ASSIST);
    }
  }, []);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 z-40"
      />

      {/* Overlay */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: '0%' }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="absolute bottom-0 left-0 right-0 z-50 bg-bg-primary rounded-t-3xl overflow-hidden"
        style={{ height: '75%' }}
      >
        {/* Drag Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-border rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-border/20">
          <div className="flex items-center gap-2">
            <span className="text-lg">🏪</span>
            <div>
              <h3 className="text-[14px] font-semibold text-text-primary">دستیار فروشگاه سبزستان</h3>
              <p className="text-[10px] text-text-secondary">دستیار هوشمند خرید</p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="text-[13px] text-user-bubble font-medium px-3 py-1"
          >
            بستن
          </motion.button>
        </div>

        {/* Chat */}
        <div className="flex-1 h-[calc(100%-80px)]">
          <ChatInterface
            messages={chat.messages}
            isTyping={chat.isTyping}
            currentChips={chat.currentChips}
            onSendChip={chat.sendChip}
            onSendText={chat.sendText}
            onVendorSelect={chat.sendVendorSelect}
            onCheckout={chat.sendCheckout}
            onAddToCart={chat.sendAddToCart}
          />
        </div>
      </motion.div>
    </>
  );
}
