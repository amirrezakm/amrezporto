import { useState, useCallback, useRef, useEffect } from 'react';
import { getConversation, FLOW_TYPES } from '../data/conversations';

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentChips, setCurrentChips] = useState([]);
  const [waitingFor, setWaitingFor] = useState(null);
  const flowRef = useRef([]);
  const flowIndexRef = useRef(0);
  const timeoutsRef = useRef([]);

  const clearTimeouts = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  };

  const addMessage = useCallback((msg) => {
    setMessages(prev => [...prev, { ...msg, timestamp: Date.now() }]);
  }, []);

  const processNextMessages = useCallback(() => {
    const flow = flowRef.current;
    let idx = flowIndexRef.current;

    if (idx >= flow.length) {
      setIsTyping(false);
      return;
    }

    const processMessage = (index) => {
      if (index >= flow.length) {
        setIsTyping(false);
        return;
      }

      const msg = flow[index];

      if (msg.waitForChip || msg.waitForVendor || msg.waitForCheckout || msg.waitForAddToCart) {
        setWaitingFor(msg);
        flowIndexRef.current = index;
        setIsTyping(false);
        return;
      }

      if (msg.type === 'ai') {
        setIsTyping(true);
        const t = setTimeout(() => {
          setIsTyping(false);
          addMessage(msg);

          if (msg.chips && msg.chips.length > 0) {
            setCurrentChips(msg.chips);
          }

          flowIndexRef.current = index + 1;

          const nextMsg = flow[index + 1];
          if (nextMsg && nextMsg.type === 'ai' && !nextMsg.waitForChip && !nextMsg.waitForVendor && !nextMsg.waitForCheckout && !nextMsg.waitForAddToCart) {
            const t2 = setTimeout(() => processMessage(index + 1), 400);
            timeoutsRef.current.push(t2);
          } else if (nextMsg && (nextMsg.waitForChip || nextMsg.waitForVendor || nextMsg.waitForCheckout || nextMsg.waitForAddToCart)) {
            setWaitingFor(nextMsg);
            flowIndexRef.current = index + 1;
          }
        }, msg.delay || 1000);
        timeoutsRef.current.push(t);
      } else {
        addMessage(msg);
        flowIndexRef.current = index + 1;
        processMessage(index + 1);
      }
    };

    processMessage(idx);
  }, [addMessage]);

  const startFlow = useCallback((flowType) => {
    clearTimeouts();
    setMessages([]);
    setCurrentChips([]);
    setWaitingFor(null);
    setIsTyping(false);
    flowRef.current = getConversation(flowType);
    flowIndexRef.current = 0;

    setTimeout(() => processNextMessages(), 300);
  }, [processNextMessages]);

  const startFlowWithVoice = useCallback((flowType, voiceText) => {
    clearTimeouts();
    setMessages([{ type: 'user', content: voiceText, id: `user-${Date.now()}`, timestamp: Date.now() }]);
    setCurrentChips([]);
    setWaitingFor(null);
    setIsTyping(false);
    flowRef.current = getConversation(flowType);
    flowIndexRef.current = 0;

    setTimeout(() => processNextMessages(), 300);
  }, [processNextMessages]);

  const startCameraFlow = useCallback(() => {
    clearTimeouts();
    setMessages([]);
    setCurrentChips([]);
    setWaitingFor(null);
    setIsTyping(false);
    addMessage({ type: 'user', content: '[عکس ارسال شد] 📸', id: `user-${Date.now()}` });
    flowRef.current = getConversation(FLOW_TYPES.CAMERA);
    flowIndexRef.current = 0;

    setTimeout(() => processNextMessages(), 300);
  }, [addMessage, processNextMessages]);

  const sendChip = useCallback((chipText) => {
    setCurrentChips([]);
    const waiting = waitingFor;

    if (waiting) {
      addMessage({ type: 'user', content: chipText, id: `user-${Date.now()}` });
      setWaitingFor(null);

      const flow = flowRef.current;
      let nextIdx = flowIndexRef.current;

      if (waiting.waitForChip && waiting.waitForChip !== chipText) {
        const matchIdx = flow.findIndex(
          (m, i) => i >= nextIdx && m.waitForChip === chipText
        );
        if (matchIdx >= 0) {
          flowIndexRef.current = matchIdx + 1;
        } else {
          flowIndexRef.current = nextIdx + 1;
        }
      } else {
        flowIndexRef.current = nextIdx + 1;
      }

      setTimeout(() => processNextMessages(), 300);
    } else {
      addMessage({ type: 'user', content: chipText, id: `user-${Date.now()}` });
    }
  }, [waitingFor, addMessage, processNextMessages]);

  const sendVendorSelect = useCallback(() => {
    setCurrentChips([]);
    setWaitingFor(null);
    addMessage({ type: 'user', content: 'فروشگاه سبزستان رو انتخاب می‌کنم', id: `user-${Date.now()}` });
    flowIndexRef.current = flowIndexRef.current + 1;
    setTimeout(() => processNextMessages(), 300);
  }, [addMessage, processNextMessages]);

  const sendCheckout = useCallback(() => {
    setCurrentChips([]);
    setWaitingFor(null);
    addMessage({ type: 'user', content: 'تایید سفارش ✅', id: `user-${Date.now()}` });
    flowIndexRef.current = flowIndexRef.current + 1;
    setTimeout(() => processNextMessages(), 300);
  }, [addMessage, processNextMessages]);

  const sendAddToCart = useCallback(() => {
    setCurrentChips([]);
    setWaitingFor(null);
    addMessage({ type: 'user', content: 'به سبد خرید اضافه شد ✅', id: `user-${Date.now()}` });
    flowIndexRef.current = flowIndexRef.current + 1;
    setTimeout(() => processNextMessages(), 300);
  }, [addMessage, processNextMessages]);

  const sendText = useCallback((text) => {
    if (!text.trim()) return;
    setCurrentChips([]);
    addMessage({ type: 'user', content: text, id: `user-${Date.now()}` });

    setIsTyping(true);
    const t = setTimeout(() => {
      setIsTyping(false);
      addMessage({
        type: 'ai',
        content: 'متوجه شدم! بذار کمکت کنم... 😊\n\nاز دکمه‌های بالا یکی از حالت‌های خرید رو انتخاب کن تا بتونم بهتر کمکت کنم.',
        id: `ai-fallback-${Date.now()}`,
        chips: [],
      });
    }, 1500);
    timeoutsRef.current.push(t);
  }, [addMessage]);

  const reset = useCallback(() => {
    clearTimeouts();
    setMessages([]);
    setCurrentChips([]);
    setWaitingFor(null);
    setIsTyping(false);
    flowRef.current = [];
    flowIndexRef.current = 0;
  }, []);

  useEffect(() => {
    return () => clearTimeouts();
  }, []);

  return {
    messages,
    isTyping,
    currentChips,
    startFlow,
    startFlowWithVoice,
    startCameraFlow,
    sendChip,
    sendText,
    sendVendorSelect,
    sendCheckout,
    sendAddToCart,
    reset,
  };
}
