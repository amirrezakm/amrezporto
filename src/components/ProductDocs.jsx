import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  ShoppingCart, 
  List, 
  Camera, 
  Mic, 
  Image, 
  Users, 
  Calendar, 
  TrendingUp,
  CheckCircle2,
  Sparkles,
  Store,
  Package,
  Clock,
  Zap,
  Heart,
  BookOpen,
  Bell,
  Settings,
  ArrowLeft,
  ChevronRight
} from 'lucide-react';

export default function ProductDocs({ onBack }) {
  return (
    <div className="h-full overflow-y-auto bg-gradient-to-br from-slate-50 via-white to-blue-50" dir="ltr" style={{ fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', fontVariantNumeric: 'lining-nums' }}>
      {/* Desktop Navigation Bar */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200" dir="ltr">
        <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors px-3 py-2 rounded-lg hover:bg-slate-100"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back to App</span>
            </button>
            <div className="h-6 w-px bg-slate-300" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                <Sparkles size={20} className="text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-slate-900">SnappMarket AI Shopping Assistant</h1>
                <p className="text-xs text-slate-500">Product Specification Document v1.0</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-full font-medium">
              February 2026
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-12" dir="ltr">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-600 mb-6 shadow-xl">
            <Sparkles size={40} className="text-white" />
          </div>
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            SnappMarket AI Shopping Assistant
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Your intelligent shopping companion that transforms grocery shopping from a tedious chore into an effortless, delightful experience
          </p>
          <div className="mt-6 flex items-center justify-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Product Specification v1.0
            </span>
            <span>•</span>
            <span>Last Updated: February 2026</span>
          </div>
        </motion.div>

        {/* Executive Summary */}
        <Section title="Executive Summary" icon={BookOpen}>
          <Card>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">The Problem</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Current grocery shopping flows are fragmented and tedious. Users must manually search for products, add each item individually to their cart, wait for AI to find vendors, choose from multiple vendors, and finally checkout. This creates friction, decision fatigue, and wastes valuable time.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge color="red">15+ minutes per order</Badge>
                  <Badge color="orange">Decision fatigue</Badge>
                  <Badge color="yellow">Manual product search</Badge>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Our Solution</h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  AI acts as your personal "Baghali Sare Kooche" - understanding your needs through natural conversation, building orders intelligently, and handling all complexity behind the scenes. Shop in under 5 minutes using voice, text, photos, or lists.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <Badge color="green">Under 5 minutes</Badge>
                  <Badge color="blue">Conversational AI</Badge>
                  <Badge color="purple">Multi-modal input</Badge>
                </div>
              </div>
            </div>
          </Card>
        </Section>

        {/* Key Metrics */}
        <Section title="Success Metrics" icon={TrendingUp}>
          <div className="grid md:grid-cols-4 gap-4">
            <MetricCard
              value="<5 min"
              label="Order Completion Time"
              change="67% faster"
              trend="down"
            />
            <MetricCard
              value="3.2x"
              label="Items Per Order"
              change="Through smart suggestions"
              trend="up"
            />
            <MetricCard
              value="85%"
              label="Single-Vendor Orders"
              change="Minimized split orders"
              trend="up"
            />
            <MetricCard
              value="4.5x"
              label="Repeat Usage Rate"
              change="Weekly active users"
              trend="up"
            />
          </div>
        </Section>

        {/* Module 1: AI Shopping Assistant */}
        <Section title="Module 1: AI Shopping Assistant" icon={MessageSquare}>
          <FeatureCard
            title="Initial Experience"
            description="Warm, contextual welcome that adapts to time, occasions, and user patterns"
          >
            <AppScreen title="Welcome Screen - Main Entry Point">
              <div className="space-y-4">
                {/* Greeting Section */}
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                    <Sparkles size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">صبح بخیر علی 👋</p>
                    <p className="text-base font-bold text-slate-900">چطور می‌تونم کمکت کنم؟</p>
                  </div>
                </div>
                
                {/* Quick Actions */}
                <div className="space-y-2">
                  <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                      <MessageSquare size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">شروع آزاد</p>
                      <p className="text-xs text-slate-500">بگو چی می‌خوای</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow-sm border border-slate-200 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                      <Package size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">سفارش همیشگی</p>
                      <p className="text-xs text-slate-500">خریدهای هفتگی رو تکرار کن</p>
                    </div>
                  </div>
                </div>

                {/* Smart Suggestions */}
                <div>
                  <p className="text-xs font-semibold text-slate-600 mb-2 flex items-center gap-1">
                    <Sparkles size={12} className="text-blue-500" />
                    پیشنهادهای هوشمند
                  </p>
                  <div className="space-y-2">
                    <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-2">
                      <span className="text-lg">🥛</span>
                      <p className="text-xs text-slate-700">شیر تموم شده؟ معمولا هر ۵ روز می‌خری</p>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-3 flex items-center gap-2">
                      <span className="text-lg">🎉</span>
                      <p className="text-xs text-slate-700">نوروز ۳ روز دیگه‌ست. سبزی پلو و ماهی؟</p>
                    </div>
                  </div>
                </div>
              </div>
            </AppScreen>
          </FeatureCard>

          <FeatureCard
            title="Multi-Modal Input"
            description="Communicate with AI in whatever way feels natural"
          >
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200 shadow-lg">
                <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                  <MessageSquare size={28} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Text Chat</h3>
                <p className="text-sm text-slate-600 mb-4">Natural language requests in Persian or English</p>
                <div className="bg-white rounded-xl p-3 border border-blue-200">
                  <p className="text-xs text-slate-700 italic">
                    "برای ۸ نفر قرمه سبزی می‌خوام درست کنم"
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-2xl p-6 border-2 border-green-200 shadow-lg">
                <div className="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                  <Mic size={28} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Voice Input</h3>
                <p className="text-sm text-slate-600 mb-4">Hands-free shopping while multitasking</p>
                <div className="bg-white rounded-xl p-3 border border-green-200 flex items-center gap-2">
                  <div className="flex gap-1">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="w-1 bg-green-500 rounded-full" style={{ height: `${12 + (i % 3) * 8}px` }}></div>
                    ))}
                  </div>
                  <p className="text-xs text-slate-700">در حال ضبط...</p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200 shadow-lg">
                <div className="w-14 h-14 bg-purple-500 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
                  <Camera size={28} className="text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Photo Recognition</h3>
                <p className="text-sm text-slate-600 mb-4">Snap lists, recipes, or products</p>
                <div className="bg-white rounded-xl p-3 border border-purple-200">
                  <div className="flex items-center gap-2">
                    <Image size={16} className="text-purple-500" />
                    <p className="text-xs text-slate-700">📸 عکس لیست → ۱۵ محصول استخراج شد</p>
                  </div>
                </div>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Conversational Intelligence"
            description="AI understands context, learns preferences, and proactively suggests"
          >
            <AppScreen title="Chat Interface - Natural Conversation">
              <div className="space-y-3 bg-slate-50 p-3 rounded-lg" style={{ minHeight: '400px' }}>
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-md p-3 max-w-[75%] shadow-sm">
                    <p className="text-sm text-slate-900">مهمون دارم جمعه. برای ۸ نفر غذای ایرانی</p>
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <div className="bg-blue-500 rounded-2xl rounded-br-md p-3 max-w-[80%] shadow-sm">
                    <p className="text-sm text-white leading-relaxed">
                      عالی! یه منوی کامل برات آماده می‌کنم:
                    </p>
                    <div className="mt-2 space-y-1 text-sm text-white">
                      <p>• زرشک پلو با مرغ</p>
                      <p>• سالاد شیرازی</p>
                      <p>• ماست و خیار</p>
                      <p>• سبزی خوردن</p>
                    </div>
                    <p className="text-sm text-white mt-2">
                      همه مواد لازم رو اضافه کنم؟
                    </p>
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-md p-3 max-w-[75%] shadow-sm">
                    <p className="text-sm text-slate-900">آره، همه رو اضافه کن</p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="bg-blue-500 rounded-2xl rounded-br-md p-3 max-w-[80%] shadow-sm">
                    <p className="text-sm text-white">
                      ✓ ۲۴ محصول به سبد خرید اضافه شد
                    </p>
                    <p className="text-sm text-white mt-1">
                      الان بهترین فروشنده رو پیدا می‌کنم...
                    </p>
                  </div>
                </div>

                {/* Thinking Indicator */}
                <div className="flex justify-end">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl rounded-br-md p-3 shadow-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                      <span className="text-sm text-white">در حال تفکر...</span>
                    </div>
                  </div>
                </div>
              </div>
            </AppScreen>
          </FeatureCard>

          <FeatureCard
            title="Smart Order Building"
            description="Proactive suggestions based on patterns, seasons, weather, and promotions"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <SuggestionCard
                icon={Calendar}
                title="Seasonal Intelligence"
                example="Yalda is in 3 days, want pomegranates and watermelon?"
              />
              <SuggestionCard
                icon={Clock}
                title="Replenishment Reminders"
                example="You buy milk every 5 days, it's been 6 days"
              />
              <SuggestionCard
                icon={Zap}
                title="Weather-Aware"
                example="It's getting cold, how about some soup ingredients?"
              />
              <SuggestionCard
                icon={Sparkles}
                title="Promotion Highlights"
                example="Your favorite yogurt brand is 20% off today"
              />
            </div>
          </FeatureCard>

          <FeatureCard
            title="Intelligent Vendor Matching"
            description="AI finds the best single vendor with maximum coverage"
          >
            <AppScreen title="Vendor Selection - Single Vendor Optimization">
              <div className="space-y-3 p-2">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-3 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow">
                        <Store size={20} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">میوه فروشی رضوان</p>
                        <p className="text-xs text-slate-600">⭐ 4.8 • 2.3 km</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">22/24</p>
                      <p className="text-xs text-slate-600">موجود</p>
                    </div>
                  </div>
                  <div className="w-full bg-green-200 rounded-full h-2 mb-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">ارسال: امروز ۳-۵ بعدازظهر</span>
                    <span className="bg-green-500 text-white px-2 py-1 rounded font-medium">بهترین گزینه</span>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-slate-300 rounded-lg flex items-center justify-center">
                        <Store size={20} className="text-slate-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">سوپرمارکت آفتاب</p>
                        <p className="text-xs text-slate-600">⭐ 4.5 • 3.8 km</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-slate-600">18/24</p>
                      <p className="text-xs text-slate-600">موجود</p>
                    </div>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div className="bg-slate-400 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                  <p className="text-xs font-semibold text-amber-900 mb-1">📦 موارد ناموجود:</p>
                  <p className="text-xs text-amber-800">• زعفران سرگل (جایگزین: زعفران نگین موجوده)</p>
                  <p className="text-xs text-amber-800">• خیار ارگانیک (جایگزین: خیار معمولی موجوده)</p>
                </div>

                <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-xl font-bold text-sm shadow-lg">
                  انتخاب و ادامه خرید
                </button>
              </div>
            </AppScreen>
          </FeatureCard>
        </Section>

        {/* Module 2: Cart Assistant */}
        <Section title="Module 2: Cart Assistant" icon={ShoppingCart}>
          <FeatureCard
            title="Two Shopping Modes"
            description="Context-aware assistance whether you're browsing a vendor or starting fresh"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-bg-secondary rounded-2xl p-6 border border-border/30">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Package size={24} className="text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-text-primary mb-2">Mode A: Complete My Cart</h4>
                <p className="text-sm text-text-secondary mb-4">
                  Already have items in cart? AI analyzes context and suggests complementary items from the same vendor.
                </p>
                <div className="bg-bg-primary rounded-xl p-3 text-sm">
                  <p className="text-text-secondary mb-2">Your cart:</p>
                  <p className="text-text-primary">• Eggs, Bread, Butter</p>
                  <div className="mt-3 pt-3 border-t border-border/30">
                    <p className="text-primary font-medium">💡 Add cheese & jam?</p>
                  </div>
                </div>
              </div>
              <div className="bg-bg-secondary rounded-2xl p-6 border border-border/30">
                <div className="w-12 h-12 bg-snapp-green/10 rounded-xl flex items-center justify-center mb-4">
                  <Sparkles size={24} className="text-snapp-green" />
                </div>
                <h4 className="text-lg font-semibold text-text-primary mb-2">Mode B: Fresh Start with AI</h4>
                <p className="text-sm text-text-secondary mb-4">
                  Start shopping with AI guidance filtered to your chosen vendor's catalog.
                </p>
                <div className="bg-bg-primary rounded-xl p-3 text-sm">
                  <button className="w-full bg-gradient-to-r from-primary to-snapp-green text-white py-3 rounded-lg font-medium">
                    Start Shopping with AI 🤖
                  </button>
                  <p className="text-text-tertiary text-center mt-3">
                    Browse all items from this vendor with AI assistance
                  </p>
                </div>
              </div>
            </div>
          </FeatureCard>
        </Section>

        {/* Module 3: Shopping List Agent */}
        <Section title="Module 3: Shopping List Agent" icon={List}>
          <FeatureCard
            title="Smart Collaborative Lists"
            description="Create, share, and manage multiple shopping lists with AI-powered intelligence"
          >
            <AppScreen title="My Shopping Lists - List Management">
              <div className="space-y-3 p-2">
                <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <List size={20} className="text-purple-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-900">خرید هفتگی</p>
                      <Users size={12} className="text-slate-400" />
                    </div>
                    <p className="text-xs text-slate-500">۱۲ محصول • اشتراکی با ۳ نفر</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-400" />
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Calendar size={20} className="text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-900">مهمونی جمعه</p>
                      <Users size={12} className="text-slate-400" />
                    </div>
                    <p className="text-xs text-slate-500">۲۴ محصول • برای ۸ نفر</p>
                  </div>
                  <ChevronRight size={18} className="text-slate-400" />
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-3 shadow-sm flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Clock size={20} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-slate-900">خرید ماهانه</p>
                      <span className="text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">تکراری</span>
                    </div>
                    <p className="text-xs text-slate-600">۸ محصول • هر ۲ هفته یکبار</p>
                  </div>
                  <ChevronRight size={18} className="text-blue-500" />
                </div>

                <button className="w-full bg-slate-100 text-slate-700 py-3 rounded-xl font-semibold text-sm border-2 border-dashed border-slate-300 hover:bg-slate-200 transition-colors">
                  + ایجاد لیست جدید
                </button>
              </div>
            </AppScreen>
          </FeatureCard>

          <FeatureCard
            title="Natural Item Entry"
            description="Multiple ways to add items with AI-powered product matching"
          >
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-5 border-2 border-slate-200 shadow-md hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
                  <MessageSquare size={24} className="text-blue-600" />
                </div>
                <p className="text-base font-bold text-slate-900 mb-3">Type Items</p>
                <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                  <p className="text-xs text-slate-600">Type: <span className="font-semibold">"شیر"</span></p>
                  <div className="border-t border-slate-200 pt-2">
                    <p className="text-xs text-blue-600 font-medium mb-1">کدوم شیر؟</p>
                    <p className="text-xs text-slate-600">• شیر پگاه ۱ لیتری</p>
                    <p className="text-xs text-slate-600">• شیر کاله کم چرب</p>
                    <p className="text-xs text-slate-600">• شیر رامک ۲ لیتری</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-slate-200 shadow-md hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                  <Mic size={24} className="text-green-600" />
                </div>
                <p className="text-base font-bold text-slate-900 mb-3">Voice Input</p>
                <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <p className="text-xs text-slate-600 italic">"ماست و نون به لیستم اضافه کن"</p>
                  </div>
                  <div className="border-t border-slate-200 pt-2">
                    <p className="text-xs text-green-600 font-semibold">✓ ۲ محصول اضافه شد</p>
                    <p className="text-xs text-slate-500 mt-1">• ماست کم چرب پاک</p>
                    <p className="text-xs text-slate-500">• نان تازه بربری</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-5 border-2 border-slate-200 shadow-md hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-3">
                  <Camera size={24} className="text-amber-600" />
                </div>
                <p className="text-base font-bold text-slate-900 mb-3">Photo Scan</p>
                <div className="bg-slate-50 rounded-lg p-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <Image size={16} className="text-amber-600" />
                    <p className="text-xs text-slate-600">عکس لیست خرید</p>
                  </div>
                  <div className="border-t border-slate-200 pt-2">
                    <p className="text-xs text-amber-600 font-semibold">📸 ۱۵ محصول استخراج شد</p>
                    <p className="text-xs text-slate-500 mt-1">• شیر، نان، پنیر</p>
                    <p className="text-xs text-slate-500">• گوجه، خیار، سیب زمینی</p>
                    <p className="text-xs text-slate-400">... و ۹ مورد دیگر</p>
                  </div>
                </div>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Collaborative Sharing"
            description="Real-time shared lists for family and roommates"
          >
            <AppScreen title="Shared List - Real-time Collaboration">
              <div className="space-y-3 p-2">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-blue-600" />
                    <span className="text-xs text-blue-900 font-medium">اشتراکی با ۳ نفر</span>
                  </div>
                  <button className="text-xs text-blue-600 font-semibold">مدیریت</button>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-slate-200">
                    <input type="checkbox" className="w-5 h-5 rounded border-2 border-slate-300" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-900">شیر کم چرب ۲ لیتری</p>
                      <p className="text-xs text-slate-500">اضافه شده توسط مامان</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-lg border border-slate-200">
                    <input type="checkbox" checked readOnly className="w-5 h-5 rounded border-2 border-green-500 bg-green-500" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-400 line-through">نان تازه بربری</p>
                      <p className="text-xs text-slate-500">خریداری شده توسط بابا</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-slate-200">
                    <input type="checkbox" className="w-5 h-5 rounded border-2 border-slate-300" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-900">تنقلات بچه‌ها</p>
                      <p className="text-xs text-slate-500">اضافه شده توسط مینا</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-slate-200">
                    <input type="checkbox" className="w-5 h-5 rounded border-2 border-slate-300" />
                    <div className="flex-1">
                      <p className="text-sm text-slate-900">پنیر پیتزا موزارلا</p>
                      <p className="text-xs text-slate-500">اضافه شده توسط شما</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2 bg-green-50 rounded-lg border border-green-200">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-green-800">بابا الان داره این لیست رو می‌بینه</span>
                </div>

                <button className="w-full bg-blue-500 text-white py-3 rounded-xl font-bold text-sm shadow-lg">
                  تکمیل لیست و سفارش
                </button>
              </div>
            </AppScreen>
          </FeatureCard>

          <FeatureCard
            title="List to Order Conversion"
            description="One-tap conversion from list to complete order with vendor matching"
          >
            <AppScreen title="Complete List - One-Tap Ordering">
              <div className="space-y-3 p-2">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={20} className="text-green-600" />
                    <p className="text-sm font-bold text-green-900">
                      ✓ همه ۱۲ مورد با محصولات تطبیق داده شد
                    </p>
                  </div>
                  <p className="text-xs text-green-800">
                    آماده برای پیدا کردن فروشنده و تکمیل سفارش
                  </p>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-3">
                  <p className="text-xs font-semibold text-slate-700 mb-2">محصولات انتخاب شده:</p>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">• شیر کم چرب ۲ لیتری</span>
                      <span className="text-slate-400">۱۸,۰۰۰ تومان</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">• نان تازه بربری</span>
                      <span className="text-slate-400">۵,۰۰۰ تومان</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-600">• پنیر پیتزا موزارلا</span>
                      <span className="text-slate-400">۳۵,۰۰۰ تومان</span>
                    </div>
                    <div className="text-center text-xs text-slate-400 py-1">
                      ... و ۹ مورد دیگر
                    </div>
                  </div>
                  <div className="border-t border-slate-200 mt-2 pt-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">جمع کل:</span>
                    <span className="text-sm font-bold text-slate-900">۲۴۵,۰۰۰ تومان</span>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-bold text-base shadow-lg flex items-center justify-center gap-2">
                  <Sparkles size={20} />
                  تکمیل لیست - آماده سفارش
                </button>
              </div>
            </AppScreen>
          </FeatureCard>
        </Section>

        {/* Additional Features */}
        <Section title="Additional Cross-Module Features" icon={Sparkles}>
          <div className="grid md:grid-cols-2 gap-6">
            <CrossModuleFeature
              icon={BookOpen}
              title="Recipe Integration"
              description="Convert any recipe into a shopping list"
              features={[
                "Photo of recipe → ingredient extraction",
                "Voice: 'Walk me through making Tahdig'",
                "Auto-adjust quantities for serving size",
                "7-day meal plan generation"
              ]}
            />
            <CrossModuleFeature
              icon={Clock}
              title="Recurring Orders"
              description="Automated replenishment based on patterns"
              features={[
                "Template-based weekly orders",
                "AI learns consumption patterns",
                "Smart auto-replenishment suggestions",
                "One-tap reorder with modifications"
              ]}
            />
            <CrossModuleFeature
              icon={Calendar}
              title="Occasion-Based Shopping"
              description="Pre-built templates for cultural events"
              features={[
                "Nowruz shopping essentials",
                "Yalda night celebration items",
                "Ramadan Iftar planning",
                "Kids birthday party packages"
              ]}
            />
            <CrossModuleFeature
              icon={Bell}
              title="Smart Notifications"
              description="Contextual, non-spammy engagement"
              features={[
                "Replenishment reminders based on usage",
                "Personalized promotion alerts",
                "Weather-triggered suggestions",
                "Stock availability notifications"
              ]}
            />
          </div>
        </Section>

        {/* User Journey */}
        <Section title="User Journey Transformation" icon={TrendingUp}>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                  <span className="text-xl">😓</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900">Before: Tedious Flow</h3>
              </div>
              <ol className="space-y-2 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">1.</span>
                  <span>Open AI Assistant & choose location</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">2.</span>
                  <span>Type each product name individually</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">3.</span>
                  <span>AI finds each product one by one</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">4.</span>
                  <span>Manually add each to cart</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">5.</span>
                  <span>Wait for AI to search vendors</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">6.</span>
                  <span>Review multiple vendor options</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">7.</span>
                  <span>Choose vendor & handle out-of-stock</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-red-600 font-bold">8.</span>
                  <span>Finally checkout</span>
                </li>
              </ol>
              <div className="mt-4 pt-4 border-t border-red-200">
                <p className="text-red-600 font-bold">⏱️ Average: 15+ minutes</p>
              </div>
            </div>
            <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6 shadow-md">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <span className="text-xl">🎉</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-900">After: Streamlined</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 border border-green-200">
                  <p className="text-sm font-semibold text-slate-900 mb-2">Scenario 1: Quick Reorder</p>
                  <ol className="space-y-1 text-sm text-slate-700">
                    <li className="flex gap-2">
                      <span className="text-green-600 font-bold">1.</span>
                      <span>Open assistant → "Reorder last week?"</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-600 font-bold">2.</span>
                      <span>One tap → Done ✓</span>
                    </li>
                  </ol>
                </div>
                <div className="bg-white rounded-xl p-4 border border-green-200">
                  <p className="text-sm font-semibold text-slate-900 mb-2">Scenario 2: New Order</p>
                  <ol className="space-y-1 text-sm text-slate-700">
                    <li className="flex gap-2">
                      <span className="text-green-600 font-bold">1.</span>
                      <span>Voice: "Ingredients for Ash-e Reshteh for 6"</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-600 font-bold">2.</span>
                      <span>AI builds complete list</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-600 font-bold">3.</span>
                      <span>Shows best vendor</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-600 font-bold">4.</span>
                      <span>One tap checkout ✓</span>
                    </li>
                  </ol>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-green-200">
                <p className="text-green-600 font-bold">⚡ Average: Under 5 minutes</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Competitive Differentiation */}
        <Section title="Competitive Differentiation" icon={Zap}>
          <div className="grid md:grid-cols-3 gap-4">
            <DifferentiatorCard
              icon={Sparkles}
              title="Cultural Intelligence"
              description="Deep understanding of Persian cuisine, occasions, and local preferences"
            />
            <DifferentiatorCard
              icon={Store}
              title="Single-Vendor Optimization"
              description="Unique focus on minimizing split orders and maximizing coverage"
            />
            <DifferentiatorCard
              icon={Users}
              title="True Collaboration"
              description="Real-time shared lists for families with sync and chat"
            />
            <DifferentiatorCard
              icon={Clock}
              title="Pattern Learning"
              description="Learns household consumption and proactively suggests"
            />
            <DifferentiatorCard
              icon={MessageSquare}
              title="Multi-Modal Input"
              description="Voice, photo, text seamlessly integrated"
            />
            <DifferentiatorCard
              icon={Heart}
              title="Experience-First"
              description="Focuses on convenience and delight, not price obsession"
            />
          </div>
        </Section>

        {/* Key Metrics to Track */}
        <Section title="Key Metrics to Track Success" icon={TrendingUp}>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            <MetricDefinition
              metric="Order Completion Time"
              target="Reduce from 15 min to <5 min"
              importance="Primary KPI"
            />
            <MetricDefinition
              metric="Items Per Order"
              target="Increase through smart suggestions"
              importance="Revenue impact"
            />
            <MetricDefinition
              metric="Single-Vendor Order Rate"
              target="Increase % fulfilled by one vendor"
              importance="Efficiency"
            />
            <MetricDefinition
              metric="Repeat Usage"
              target="% returning to AI vs manual browse"
              importance="Engagement"
            />
            <MetricDefinition
              metric="Voice/Photo Adoption"
              target="% sessions using advanced input"
              importance="Innovation"
            />
            <MetricDefinition
              metric="Shared List Engagement"
              target="# collaborative lists created"
              importance="Viral growth"
            />
          </div>
        </Section>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-8 border-t border-slate-200 text-center text-sm text-slate-500"
        >
          <p>SnappMarket AI Shopping Assistant • Product Specification Document</p>
          <p className="mt-2">Confidential & Proprietary • February 2026</p>
        </motion.div>
      </div>
    </div>
  );
}

// Supporting Components

function Section({ title, icon: Icon, children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-16"
      dir="ltr"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
          <Icon size={22} className="text-blue-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
      </div>
      <div className="space-y-8">
        {children}
      </div>
    </motion.section>
  );
}

function Card({ children }) {
  return (
    <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200" dir="ltr">
      {children}
    </div>
  );
}

function FeatureCard({ title, description, children }) {
  return (
    <Card>
      <h3 className="text-2xl font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 mb-6">{description}</p>
      {children}
    </Card>
  );
}

function AppScreen({ title, children, screenshot }) {
  return (
    <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <span className="text-sm font-semibold text-slate-700">{title}</span>
        <div className="w-16" />
      </div>
      {/* Mobile Frame */}
      <div className="relative mx-auto" style={{ width: '320px' }}>
        <div className="bg-slate-100 rounded-3xl p-3 border-4 border-slate-800 shadow-2xl">
          {/* Status Bar */}
          <div className="flex items-center justify-between px-4 py-2 bg-white rounded-t-2xl" style={{ fontVariantNumeric: 'lining-nums' }}>
            <span className="text-xs font-semibold text-slate-800" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-3 rounded-sm border border-slate-800 relative">
                <div className="absolute inset-0.5 bg-slate-800 rounded-sm" />
              </div>
            </div>
          </div>
          {/* Screen Content */}
          <div className="bg-white rounded-b-2xl overflow-hidden" style={{ minHeight: '500px' }} dir="rtl">
            {screenshot ? (
              <img src={screenshot} alt={title} className="w-full h-auto" />
            ) : (
              <div className="p-4">
                {children}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ type, avatar, children }) {
  const isUser = type === 'user';
  return (
    <div className={`flex gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && <span className="text-2xl">{avatar}</span>}
      <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
        isUser 
          ? 'bg-blue-500 text-white rounded-br-md' 
          : 'bg-slate-100 text-slate-900 rounded-bl-md'
      }`}>
        {children}
      </div>
      {isUser && <span className="text-2xl">{avatar}</span>}
    </div>
  );
}

function Chip({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-full border border-slate-200 whitespace-nowrap shadow-sm">
      {Icon && <Icon size={14} className="text-blue-600" />}
      <span className="text-xs text-slate-900">{children}</span>
    </div>
  );
}

function Badge({ color, children }) {
  const colors = {
    red: 'bg-red-100 text-red-700 border-red-200',
    orange: 'bg-orange-100 text-orange-700 border-orange-200',
    yellow: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    green: 'bg-green-100 text-green-700 border-green-200',
    blue: 'bg-blue-100 text-blue-700 border-blue-200',
    purple: 'bg-purple-100 text-purple-700 border-purple-200'
  };
  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${colors[color]}`} dir="ltr" style={{ fontVariantNumeric: 'lining-nums' }}>
      {children}
    </span>
  );
}

function MetricCard({ value, label, change, trend }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-md" dir="ltr">
      <div className="text-3xl font-bold text-slate-900 mb-1" style={{ fontVariantNumeric: 'lining-nums' }}>{value}</div>
      <div className="text-sm font-medium text-slate-700 mb-2">{label}</div>
      <div className={`text-xs flex items-center gap-1 ${
        trend === 'up' ? 'text-green-600' : 'text-blue-600'
      }`}>
        <span>{trend === 'up' ? '↑' : '↓'}</span>
        <span>{change}</span>
      </div>
    </div>
  );
}

function InputMethod({ icon: Icon, title, description, example }) {
  return (
    <div className="bg-bg-secondary rounded-xl p-4 border border-border/30">
      <Icon size={24} className="text-primary mb-3" />
      <h4 className="font-semibold text-text-primary mb-1">{title}</h4>
      <p className="text-xs text-text-secondary mb-3">{description}</p>
      <div className="bg-bg-primary rounded-lg p-2 text-xs text-text-tertiary italic">
        "{example}"
      </div>
    </div>
  );
}

function SuggestionCard({ icon: Icon, title, example }) {
  return (
    <div className="bg-slate-50 rounded-xl p-4 border border-slate-200" dir="ltr">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
          <Icon size={20} className="text-blue-600" />
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 mb-2">{title}</h4>
          <p className="text-sm text-slate-600 italic">"{example}"</p>
        </div>
      </div>
    </div>
  );
}


function CrossModuleFeature({ icon: Icon, title, description, features }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md" dir="ltr">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center flex-shrink-0">
          <Icon size={24} className="text-blue-600" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 mb-1">{title}</h3>
          <p className="text-sm text-slate-600 mb-4">{description}</p>
          <ul className="space-y-2">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 size={16} className="text-green-600 flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function DifferentiatorCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-gradient-to-br from-white to-slate-50 rounded-xl p-5 border border-slate-200 shadow-md" dir="ltr">
      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4">
        <Icon size={24} className="text-white" />
      </div>
      <h4 className="font-semibold text-slate-900 mb-2">{title}</h4>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}

function MetricDefinition({ metric, target, importance }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm" dir="ltr">
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-semibold text-slate-900">{metric}</h4>
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
          {importance}
        </span>
      </div>
      <p className="text-sm text-slate-600">{target}</p>
    </div>
  );
}
