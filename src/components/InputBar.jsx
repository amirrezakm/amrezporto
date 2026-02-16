import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Camera, Send, X } from 'lucide-react';
import CameraIntroModal from './CameraIntroModal';

export default function InputBar({ onSendText, onCameraProductSelect, onVoiceSubmit }) {
  const [text, setText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [showCameraIntro, setShowCameraIntro] = useState(false);
  const inputRef = useRef(null);

  const handleSend = () => {
    if (text.trim()) {
      onSendText(text.trim());
      setText('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const startRecording = () => {
    setIsRecording(true);
  };

  const stopRecording = () => {
    setIsRecording(false);
    const voiceText = 'می‌خوام همون خرید قبلیم رو بگیرم';
    if (onVoiceSubmit) {
      onVoiceSubmit();
    } else {
      onSendText(voiceText);
    }
  };

  const handleCameraClick = () => {
    setShowCameraIntro(true);
  };

  const handleCameraContinue = () => {
    setShowCameraIntro(false);
    if (onCameraProductSelect) {
      onCameraProductSelect();
    }
  };

  const handleCameraClose = () => {
    setShowCameraIntro(false);
  };

  return (
    <div className="shrink-0 bg-bg-primary border-t border-border/20">
      {/* Voice Recording Overlay */}
      <AnimatePresence>
        {isRecording && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-0 left-0 right-0 bg-bg-primary border-t border-border/20 px-4 py-6 z-10"
          >
            <div className="flex flex-col items-center">
              {/* Waveform */}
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
                  onClick={stopRecording}
                  className="w-12 h-12 rounded-full bg-error flex items-center justify-center"
                >
                  <Send size={20} className="text-white" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Camera Intro Modal */}
      <CameraIntroModal
        isOpen={showCameraIntro}
        onContinue={handleCameraContinue}
        onClose={handleCameraClose}
      />

      {/* Main Input Area */}
      <div className="px-3 py-2.5 flex items-end gap-2">
        {/* Action Buttons */}
        <div className="flex items-center gap-1 pb-0.5">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={handleCameraClick}
            className="w-9 h-9 rounded-full flex items-center justify-center text-text-secondary hover:bg-bg-secondary active:bg-bg-tertiary transition-colors"
          >
            <Camera size={20} />
          </motion.button>
        </div>

        {/* Text Input */}
        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="بنویس، بگو، یا عکس بفرست..."
            rows={1}
            className="w-full px-4 py-2.5 bg-bg-secondary rounded-2xl text-[14px] text-text-primary border border-border/20 outline-none resize-none placeholder:text-text-tertiary focus:border-user-bubble/30 transition-colors leading-relaxed"
            style={{ maxHeight: '96px' }}
          />
        </div>

        {/* Send / Voice Button */}
        <div className="pb-0.5">
          <AnimatePresence mode="wait">
            {text.trim() ? (
              <motion.button
                key="send"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                whileTap={{ scale: 0.85 }}
                onClick={handleSend}
                className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shadow-sm shadow-primary/20"
              >
                <Send size={18} className="text-white rotate-180" />
              </motion.button>
            ) : (
              <motion.button
                key="mic"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                whileTap={{ scale: 0.85 }}
                onMouseDown={startRecording}
                onTouchStart={startRecording}
                className="w-9 h-9 rounded-full bg-bg-secondary flex items-center justify-center"
              >
                <Mic size={20} className="text-text-secondary" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
