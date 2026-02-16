import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import AppShell from './components/AppShell';
import BottomTabBar from './components/BottomTabBar';
import TopNavBar from './components/TopNavBar';
import WelcomeScreen from './components/WelcomeScreen';
import ChatInterface from './components/ChatInterface';
import ProductDocs from './components/ProductDocs';
import { useChat } from './hooks/useChat';
import { FLOW_TYPES } from './data/conversations';

function App() {
  const [activeTab, setActiveTab] = useState('assistant');
  const [currentView, setCurrentView] = useState('welcome');
  const [chatTitle, setChatTitle] = useState('دستیار خرید');
  const [showMenu, setShowMenu] = useState(false);
  const chat = useChat();

  const titles = {
    [FLOW_TYPES.REORDER]: 'سفارش همیشگی',
    [FLOW_TYPES.RECIPE]: 'دستور پخت',
    [FLOW_TYPES.LISTS]: 'لیست‌های من',
    [FLOW_TYPES.FREE]: 'دستیار خرید',
    [FLOW_TYPES.VENDOR_ASSIST]: 'دستیار فروشگاه',
    [FLOW_TYPES.CAMERA]: 'جستجوی محصول',
  };

  const handleStartFlow = useCallback((flowType) => {
    setChatTitle(titles[flowType] || 'دستیار خرید');
    chat.startFlow(flowType);
    setCurrentView('chat');
  }, [chat]);

  const handleStartCameraFlow = useCallback(() => {
    setChatTitle(titles[FLOW_TYPES.CAMERA] || 'جستجوی محصول');
    chat.startCameraFlow();
    setCurrentView('chat');
  }, [chat]);

  const handleVoiceFromWelcome = useCallback(() => {
    setChatTitle(titles[FLOW_TYPES.REORDER] || 'دستیار خرید');
    setCurrentView('chat');
    chat.startFlowWithVoice(FLOW_TYPES.REORDER, 'می‌خوام همون خرید قبلیم رو بگیرم');
  }, [chat]);

  const handleBack = useCallback(() => {
    chat.reset();
    setCurrentView('welcome');
    setChatTitle('دستیار خرید');
  }, [chat]);

  const handleNewConversation = useCallback(() => {
    chat.reset();
    setCurrentView('welcome');
    setChatTitle('دستیار خرید');
    setShowMenu(false);
  }, [chat]);

  const handleStartVendorDemo = useCallback(() => {
    setChatTitle(titles[FLOW_TYPES.VENDOR_ASSIST]);
    chat.startFlow(FLOW_TYPES.VENDOR_ASSIST);
    setCurrentView('chat');
    setShowMenu(false);
  }, [chat]);

  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
    if (tab === 'assistant') {
      if (currentView !== 'chat') {
        setCurrentView('welcome');
      }
    }
  }, [currentView]);

  const handleViewProductDocs = useCallback(() => {
    setCurrentView('productDocs');
    setChatTitle('Product Documentation');
    setShowMenu(false);
  }, []);

  const handleBackFromDocs = useCallback(() => {
    setCurrentView('welcome');
    setChatTitle('دستیار خرید');
  }, []);

  // Render product docs in full desktop mode without mobile frame
  if (currentView === 'productDocs') {
    return (
      <div className="w-full h-full bg-bg-primary overflow-hidden flex flex-col">
        <ProductDocs onBack={handleBackFromDocs} />
      </div>
    );
  }

  return (
    <AppShell>
      <TopNavBar
        title={currentView === 'welcome' ? 'دستیار خرید' : chatTitle}
        showBack={currentView === 'chat'}
        onBack={handleBack}
        showMenu={true}
        onMenuToggle={() => setShowMenu(!showMenu)}
        menuOpen={showMenu}
        onNewConversation={handleNewConversation}
        onStartVendorDemo={handleStartVendorDemo}
        onViewProductDocs={handleViewProductDocs}
      />

      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {currentView === 'welcome' ? (
            <WelcomeScreen
              key="welcome"
              onStartFlow={handleStartFlow}
              onStartCameraFlow={handleStartCameraFlow}
              onVoiceSubmit={handleVoiceFromWelcome}
            />
          ) : (
            <ChatInterface
              key="chat"
              messages={chat.messages}
              isTyping={chat.isTyping}
              currentChips={chat.currentChips}
              onSendChip={chat.sendChip}
              onSendText={chat.sendText}
              onVendorSelect={chat.sendVendorSelect}
              onCheckout={chat.sendCheckout}
              onAddToCart={chat.sendAddToCart}
              onCameraProductSelect={chat.startCameraFlow}
              onVoiceSubmit={() => chat.startFlowWithVoice(FLOW_TYPES.REORDER, 'می‌خوام برای صبحانه فردا خرید کنم. شیر، نان تست، پنیر، کره، مربا، تخم مرغ')}
            />
          )}
        </AnimatePresence>
      </div>

      <BottomTabBar activeTab={activeTab} onTabChange={handleTabChange} />
    </AppShell>
  );
}

export default App;
