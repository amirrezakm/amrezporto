import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MessageBubble from './MessageBubble';
import RichContent from './RichContent';
import QuickChips from './QuickChips';
import ThinkingIndicator from './ThinkingIndicator';
import InputBar from './InputBar';

export default function ChatInterface({
  messages,
  isTyping,
  currentChips,
  onSendChip,
  onSendText,
  onVendorSelect,
  onCheckout,
  onAddToCart,
  onCameraProductSelect,
  onVoiceSubmit,
}) {
  const scrollRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, currentChips]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 30 }}
      transition={{ duration: 0.3 }}
      className="h-full flex flex-col bg-bg-secondary/50"
    >
      {/* Messages Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 pt-4 pb-2"
      >
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id || msg.timestamp}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className={`mb-3 flex ${msg.type === 'user' ? 'justify-start' : 'justify-end'}`}
            >
              <div style={{ maxWidth: msg.type === 'user' ? '80%' : '92%' }}>
                {msg.content && (
                  <MessageBubble type={msg.type} content={msg.content} />
                )}
                {msg.richContent && (
                  <RichContent
                    data={msg.richContent}
                    onVendorSelect={onVendorSelect}
                    onCheckout={onCheckout}
                    onChipSelect={onSendChip}
                    onAddToCart={onAddToCart}
                  />
                )}
                {msg.followUp && (
                  <div className="mt-2">
                    <MessageBubble type="ai" content={msg.followUp} />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* AI Thinking Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="mb-3 flex justify-end"
            >
              <ThinkingIndicator />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quick Chips */}
        <AnimatePresence>
          {currentChips.length > 0 && !isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-3"
            >
              <QuickChips chips={currentChips} onSelect={onSendChip} />
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} className="h-1" />
      </div>

      {/* Input Bar */}
      <InputBar
        onSendText={onSendText}
        onCameraProductSelect={onCameraProductSelect}
        onVoiceSubmit={onVoiceSubmit}
      />
    </motion.div>
  );
}
