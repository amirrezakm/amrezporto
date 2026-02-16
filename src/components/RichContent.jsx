import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronDown, ChevronUp, Star, Truck, Copy, Share2, MapPin, CreditCard, Package, CheckCircle2 } from 'lucide-react';
import { formatPrice } from '../data/products';
import ProductListCard from './ProductListCard';

export default function RichContent({ data, onVendorSelect, onCheckout, onChipSelect, onAddToCart }) {
  switch (data.type) {
    case 'product-list':
      return (
        <ProductListCard
          title={data.title}
          items={data.items}
          showAddToCart={data.showAddToCart}
          onAddToCart={onAddToCart}
          totalPrice={data.totalPrice}
        />
      );
    case 'product-suggestions':
      return <ProductSuggestions data={data} onChipSelect={onChipSelect} />;
    case 'vendor-list':
      return <VendorList data={data} onSelect={onVendorSelect} />;
    case 'checkout':
      return <CheckoutCard data={data} onCheckout={onCheckout} />;
    case 'order-success':
      return <OrderSuccess data={data} />;
    case 'recipe-cards':
      return <RecipeCards data={data} onSelect={onChipSelect} />;
    case 'lists-overview':
      return <ListsOverview data={data} onListSelect={onChipSelect} />;
    case 'share-link':
      return <ShareLink data={data} />;
    case 'notification':
      return <NotificationCard data={data} />;
    default:
      return null;
  }
}

function ProductSuggestions({ data, onChipSelect }) {
  return (
    <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-1 px-1 mt-2">
      {data.products.map((product) => (
        <motion.button
          key={product.id}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChipSelect?.(product.name)}
          className="flex-shrink-0 w-[110px] bg-bg-primary rounded-xl p-3 shadow-sm border border-border/15 text-center"
        >
          <span className="text-3xl block mb-1.5">{product.emoji}</span>
          <p className="text-[12px] font-medium text-text-primary">{product.name}</p>
          <p className="text-[10px] text-text-secondary mt-0.5">{product.subtitle}</p>
        </motion.button>
      ))}
    </div>
  );
}

function VendorList({ data, onSelect }) {
  return (
    <div className="space-y-3 mt-2">
      {data.vendors.map((vendor, index) => (
        <motion.div
          key={vendor.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.12 }}
          className="bg-bg-primary rounded-2xl shadow-sm border border-border/15 overflow-hidden"
        >
          {vendor.recommended && (
            <div className="bg-gradient-to-l from-snapp-green to-primary px-4 py-1.5">
              <span className="text-white text-[11px] font-medium">⭐ پیشنهادی</span>
            </div>
          )}
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">{vendor.emoji}</span>
                <div>
                  <h4 className="text-[14px] font-semibold text-text-primary">{vendor.name}</h4>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star size={12} className="text-yellow-500 fill-yellow-500" />
                    <span className="text-[11px] text-text-secondary">{vendor.rating} ({vendor.reviews} نظر)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2">
                <div className={`text-[12px] font-medium ${vendor.coverage === vendor.total ? 'text-primary' : 'text-warning'}`}>
                  {vendor.coverage === vendor.total ? '✅' : '⚠️'} {vendor.coverage}/{vendor.total} محصول موجود
                </div>
              </div>
              <div className="w-full h-1.5 bg-bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${vendor.coverage === vendor.total ? 'bg-primary' : 'bg-warning'}`}
                  style={{ width: `${(vendor.coverage / vendor.total) * 100}%` }}
                />
              </div>
              {vendor.missingItems && (
                <button className="text-[11px] text-user-bubble flex items-center gap-0.5">
                  {vendor.missingItems.length} محصول ناموجود 🔍
                </button>
              )}
              <div className="flex items-center gap-1.5 text-[12px] text-text-secondary">
                <Truck size={14} />
                <span>ارسال: {vendor.delivery}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold text-text-primary">{formatPrice(vendor.totalPrice)} تومان</span>
                <span className="text-[11px] text-primary font-medium">هزینه ارسال: {vendor.deliveryFee}</span>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={onSelect}
              className={`w-full py-3 rounded-xl text-[14px] font-semibold transition-colors ${
                vendor.recommended
                  ? 'bg-primary text-white shadow-sm shadow-primary/20'
                  : 'bg-bg-secondary text-text-primary'
              }`}
            >
              {vendor.recommended ? 'انتخاب و تکمیل سفارش' : 'انتخاب'}
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function CheckoutCard({ data, onCheckout }) {
  const [showItems, setShowItems] = useState(false);

  return (
    <div className="bg-bg-primary rounded-2xl shadow-sm border border-border/10 overflow-hidden mt-1">
      <div className="bg-gradient-to-l from-snapp-green/10 to-primary/10 px-4 py-3">
        <h4 className="text-[15px] font-bold text-text-primary">📋 خلاصه سفارش</h4>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center gap-2 text-[13px]">
          <Package size={16} className="text-text-secondary" />
          <span className="text-text-primary">{data.itemCount} محصول</span>
          {data.items && (
            <button
              onClick={() => setShowItems(!showItems)}
              className="text-[11px] text-user-bubble mr-auto flex items-center gap-0.5"
            >
              {showItems ? 'بستن' : 'مشاهده'}
              {showItems ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          )}
        </div>

        {/* Inline Product List */}
        <AnimatePresence>
          {showItems && data.items && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="border border-border/10 rounded-xl overflow-hidden mb-2">
                {data.items.slice(0, 5).map((item, i) => (
                  <div key={item.id || i} className="flex items-center gap-2.5 px-3 py-2 border-b border-border/5 last:border-b-0">
                    <div className="w-10 h-10 bg-bg-secondary rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-xl">{item.emoji || '📦'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[12px] text-text-primary truncate">{item.name}</p>
                      {item.price > 0 && (
                        <p className="text-[11px] font-semibold text-text-primary">{formatPrice(item.price)} تومان</p>
                      )}
                    </div>
                    <span className="text-[11px] text-text-secondary bg-bg-secondary rounded-full w-6 h-6 flex items-center justify-center">
                      {item.quantity || 1}
                    </span>
                  </div>
                ))}
                {data.items.length > 5 && (
                  <div className="px-3 py-2 text-center text-[11px] text-text-secondary">
                    و {data.items.length - 5} محصول دیگه...
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2 text-[13px]">
          <span className="text-lg">{data.vendor.emoji}</span>
          <span className="text-text-primary">{data.vendor.name}</span>
          <div className="flex items-center gap-0.5 mr-auto">
            <Star size={11} className="text-yellow-500 fill-yellow-500" />
            <span className="text-[11px] text-text-secondary">{data.vendor.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[13px]">
          <Truck size={16} className="text-text-secondary" />
          <span className="text-text-primary">ارسال: {data.vendor.delivery}</span>
        </div>
        <div className="flex items-center gap-2 text-[13px] font-bold">
          <span className="text-primary">💰</span>
          <span className="text-text-primary">جمع کل: {formatPrice(data.vendor.totalPrice)} تومان</span>
        </div>

        <div className="h-px bg-border/30 my-1" />

        <div className="flex items-start gap-2 text-[13px]">
          <MapPin size={16} className="text-text-secondary shrink-0 mt-0.5" />
          <div>
            <p className="text-text-secondary text-[11px] mb-0.5">📍 آدرس ارسال:</p>
            <p className="text-text-primary whitespace-pre-line">{data.address}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[13px]">
          <CreditCard size={16} className="text-text-secondary" />
          <div>
            <p className="text-text-secondary text-[11px] mb-0.5">💳 روش پرداخت:</p>
            <p className="text-text-primary">{data.payment}</p>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={onCheckout}
          className="w-full py-3.5 bg-primary text-white rounded-xl text-[15px] font-semibold shadow-sm shadow-primary/20 mt-2"
        >
          تایید و ثبت سفارش 💚
        </motion.button>
        <button className="w-full py-2.5 text-text-secondary text-[13px]">
          برگردم عقب
        </button>
      </div>
    </div>
  );
}

function OrderSuccess({ data }) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-bg-primary rounded-2xl shadow-lg border border-primary/20 overflow-hidden"
    >
      <div className="bg-gradient-to-l from-snapp-green to-primary py-8 flex flex-col items-center relative overflow-hidden">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
          className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-3"
        >
          <CheckCircle2 size={40} className="text-primary" />
        </motion.div>
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-white text-xl font-bold"
        >
          🎉 سفارش ثبت شد!
        </motion.h3>
      </div>
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-text-secondary">📝 شماره سفارش:</span>
          <span className="font-bold text-text-primary">{data.orderNumber}</span>
        </div>
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-text-secondary">🚚 ارسال:</span>
          <span className="text-text-primary">{data.delivery}</span>
        </div>
        <div className="flex items-center justify-between text-[13px]">
          <span className="text-text-secondary">📍 آدرس:</span>
          <span className="text-text-primary">{data.address}</span>
        </div>

        <p className="text-[12px] text-text-secondary text-center pt-2">
          پیامک هم برات فرستادیم!
        </p>

        <div className="pt-2 space-y-2">
          <button className="w-full py-2.5 bg-bg-secondary text-text-primary rounded-xl text-[13px] font-medium">
            مشاهده جزئیات سفارش
          </button>
        </div>

        <div className="pt-3 text-center">
          <p className="text-[13px] text-text-secondary mb-2">نظرت درباره خریدت چیه؟</p>
          <div className="flex justify-center gap-1">
            {[1,2,3,4,5].map(n => (
              <motion.button
                key={n}
                whileTap={{ scale: 0.8 }}
                className="text-2xl"
              >
                ⭐
              </motion.button>
            ))}
          </div>
          <p className="text-[10px] text-text-tertiary mt-1">(اختیاری)</p>
        </div>
      </div>
    </motion.div>
  );
}

function RecipeCards({ data, onSelect }) {
  return (
    <div className="flex gap-2.5 overflow-x-auto pb-2 -mx-1 px-1 mt-2">
      {data.recipes.map((recipe) => (
        <motion.button
          key={recipe.id}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect?.(recipe.name)}
          className="flex-shrink-0 w-[150px] bg-bg-primary rounded-xl overflow-hidden shadow-sm border border-border/15 text-right"
        >
          <div className="h-24 bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center">
            <span className="text-5xl">{recipe.emoji}</span>
          </div>
          <div className="p-3">
            <h4 className="text-[13px] font-semibold text-text-primary mb-1">📖 {recipe.name}</h4>
            <div className="flex items-center gap-2 text-[10px] text-text-secondary">
              <span>⏱ {recipe.time}</span>
              <span>👥 {recipe.servings} نفر</span>
            </div>
            <div className="flex items-center gap-0.5 mt-1">
              <Star size={10} className="text-yellow-500 fill-yellow-500" />
              <span className="text-[10px] text-text-secondary">{recipe.rating}</span>
            </div>
            <div className="mt-2 text-[11px] text-user-bubble font-medium text-center py-1.5 bg-user-bubble/5 rounded-lg">
              انتخاب
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}

function ListsOverview({ data, onListSelect }) {
  return (
    <div className="space-y-2.5 mt-1">
      {data.lists.map((list, index) => {
        const chipText = `${list.name} رو باز کن`;
        const isClickable = list.name === 'خرید هفتگی';
        return (
          <motion.button
            key={list.id}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileTap={isClickable ? { scale: 0.98 } : undefined}
            onClick={isClickable ? () => onListSelect?.(chipText) : undefined}
            className={`w-full text-right bg-bg-primary rounded-xl p-3.5 shadow-sm border border-border/15 ${
              isClickable ? 'cursor-pointer active:bg-bg-secondary/50' : 'cursor-default'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{list.recurring ? '🔁' : list.emoji}</span>
              <div className="flex-1 min-w-0">
                <h4 className="text-[14px] font-semibold text-text-primary">{list.name}</h4>
                <p className="text-[11px] text-text-secondary mt-0.5">
                  {list.itemCount} محصول
                  {list.shared && ` | اشتراکی با ${list.sharedWith} نفر`}
                  {list.recurring && ` | موعد بعدی: ${list.nextDate}`}
                  {!list.shared && !list.recurring && ` | آخرین تغییر: ${list.lastModified}`}
                </p>
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}

function ShareLink({ data }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-bg-primary rounded-2xl shadow-sm border border-border/10 overflow-hidden mt-1">
      <div className="p-4">
        <div className="flex items-center gap-3 bg-bg-secondary rounded-xl p-3 mb-3">
          <span className="text-lg">🔗</span>
          <span className="text-[13px] text-text-primary flex-1 font-mono" dir="ltr">{data.link}</span>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleCopy}
          className="w-full py-3 bg-user-bubble text-white rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2 mb-2"
        >
          {copied ? (
            <>
              <Check size={18} />
              کپی شد!
            </>
          ) : (
            <>
              <Copy size={18} />
              کپی لینک
            </>
          )}
        </motion.button>

        <div className="flex gap-2">
          <button className="flex-1 py-2.5 bg-[#25D366]/10 text-[#25D366] rounded-xl text-[12px] font-medium flex items-center justify-center gap-1.5">
            واتساپ
          </button>
          <button className="flex-1 py-2.5 bg-[#0088CC]/10 text-[#0088CC] rounded-xl text-[12px] font-medium flex items-center justify-center gap-1.5">
            تلگرام
          </button>
          <button className="flex-1 py-2.5 bg-bg-secondary text-text-secondary rounded-xl text-[12px] font-medium flex items-center justify-center gap-1.5">
            <Share2 size={14} />
            بیشتر
          </button>
        </div>
      </div>
    </div>
  );
}

function NotificationCard({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-l from-blue-50 to-purple-50 rounded-2xl rounded-tl-lg px-4 py-3 border border-blue-100/50"
    >
      <div className="flex items-center gap-2">
        <span className="text-xl">{data.icon}</span>
        <p className="text-[13px] text-text-primary">{data.text}</p>
      </div>
    </motion.div>
  );
}
