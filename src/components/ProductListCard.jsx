import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, Pencil, ShoppingCart } from 'lucide-react';
import { formatPrice } from '../data/products';

export default function ProductListCard({
  title,
  items,
  collapsible = true,
  initialExpanded = true,
  maxVisible = 5,
  showAddToCart = false,
  onAddToCart,
  totalPrice,
}) {
  const [expanded, setExpanded] = useState(initialExpanded);
  const [showAll, setShowAll] = useState(false);
  const [quantities, setQuantities] = useState(() => {
    const q = {};
    items.forEach((item, i) => {
      q[i] = item.quantity || 1;
    });
    return q;
  });
  const [cartAdded, setCartAdded] = useState(false);

  const visibleItems = showAll ? items : items.slice(0, maxVisible);
  const hiddenCount = items.length - maxVisible;

  const handleQuantityChange = (index, delta) => {
    setQuantities(prev => ({
      ...prev,
      [index]: Math.max(1, (prev[index] || 1) + delta),
    }));
  };

  const handleAddToCart = () => {
    setCartAdded(true);
    if (onAddToCart) onAddToCart();
  };

  const computedTotal = totalPrice || items.reduce((sum, item, i) => {
    return sum + (item.price || 0) * (quantities[i] || 1);
  }, 0);

  return (
    <div className="bg-bg-primary rounded-2xl shadow-sm border border-border/15 overflow-hidden mt-1">
      {/* Header */}
      {title && (
        <button
          onClick={() => collapsible && setExpanded(!expanded)}
          className="w-full flex items-center justify-between px-4 py-3.5 border-b border-border/10"
        >
          <h4 className="text-[15px] font-bold text-text-primary">{title}</h4>
          {collapsible && (
            <motion.div
              animate={{ rotate: expanded ? 0 : 180 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronUp size={20} className="text-text-secondary" />
            </motion.div>
          )}
        </button>
      )}

      {/* Product Rows */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <div className="divide-y divide-border/8">
              {visibleItems.map((item, index) => (
                <motion.div
                  key={item.id || index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.04 }}
                  className="flex items-center gap-3 px-4 py-3"
                >
                  {/* Product Image / Emoji */}
                  <div className="w-14 h-14 bg-bg-secondary rounded-xl flex items-center justify-center shrink-0 overflow-hidden">
                    <span className="text-3xl">{item.emoji || '📦'}</span>
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    {item.price > 0 && (
                      <p className="text-[14px] font-bold text-text-primary leading-tight">
                        {formatPrice(item.price)} <span className="text-[11px] font-normal text-text-secondary">تومان</span>
                      </p>
                    )}
                    <p className="text-[13px] text-text-primary leading-snug mt-0.5 line-clamp-2">
                      {item.name}
                    </p>
                    {item.amount && !item.price && (
                      <p className="text-[12px] text-text-secondary mt-0.5">{item.amount}</p>
                    )}
                    {item.brand && (
                      <p className="text-[11px] text-text-tertiary mt-0.5">{item.brand}</p>
                    )}
                  </div>

                  {/* Quantity Badge */}
                  <div className="flex items-center gap-2 shrink-0">
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      onClick={() => handleQuantityChange(index, 0)}
                      className="w-8 h-8 rounded-full bg-bg-secondary flex items-center justify-center text-[14px] font-semibold text-text-primary border border-border/20"
                    >
                      {quantities[index] || item.quantity || 1}
                    </motion.button>

                    {/* Edit Button */}
                    <motion.button
                      whileTap={{ scale: 0.85 }}
                      className="w-8 h-8 rounded-full bg-bg-secondary flex items-center justify-center border border-border/20"
                    >
                      <Pencil size={14} className="text-text-tertiary" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Show More */}
            {!showAll && hiddenCount > 0 && (
              <button
                onClick={() => setShowAll(true)}
                className="w-full py-3 text-center text-[13px] text-user-bubble font-medium border-t border-border/10 flex items-center justify-center gap-1"
              >
                مشاهده {hiddenCount} محصول دیگه
                <ChevronDown size={16} />
              </button>
            )}
            {showAll && hiddenCount > 0 && (
              <button
                onClick={() => setShowAll(false)}
                className="w-full py-3 text-center text-[13px] text-user-bubble font-medium border-t border-border/10 flex items-center justify-center gap-1"
              >
                بستن
                <ChevronUp size={16} />
              </button>
            )}

            {/* Total Price */}
            {computedTotal > 0 && (
              <div className="flex items-center justify-between px-4 py-3 border-t border-border/10 bg-bg-secondary/50">
                <span className="text-[13px] text-text-secondary">جمع کل:</span>
                <span className="text-[15px] font-bold text-text-primary">{formatPrice(computedTotal)} تومان</span>
              </div>
            )}

            {/* Add to Cart Button */}
            {showAddToCart && (
              <div className="px-4 pb-4 pt-2">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAddToCart}
                  className={`w-full py-3.5 rounded-xl text-[15px] font-semibold flex items-center justify-center gap-2 transition-all ${
                    cartAdded
                      ? 'bg-primary/10 text-primary'
                      : 'bg-primary text-white shadow-sm shadow-primary/20'
                  }`}
                >
                  {cartAdded ? (
                    <>
                      ✓ به سبد اضافه شد
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={18} />
                      افزودن به سبد خرید
                    </>
                  )}
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
