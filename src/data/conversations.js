import { products, lastOrder, formatPrice } from './products';
import { vendors, vendorProducts } from './vendors';
import { recipes, stews } from './recipes';
import { userLists } from './lists';

export const FLOW_TYPES = {
  REORDER: 'reorder',
  RECIPE: 'recipe',
  LISTS: 'lists',
  FREE: 'free',
  VENDOR_ASSIST: 'vendor_assist',
  CAMERA: 'camera',
};

const reorderProducts = lastOrder.items.map(item => ({
  id: item.id,
  name: item.name,
  brand: item.brand,
  price: item.price,
  emoji: item.emoji,
  quantity: item.quantity,
}));

const ingredientProducts = [
  { id: 'ing-1', name: 'گوشت قرمز', emoji: '🥩', price: 280000, amount: '۸۰۰ گرم', quantity: 1 },
  { id: 'ing-2', name: 'سبزی قرمه سبزی', emoji: '🌿', price: 35000, amount: '۵۰۰ گرم', quantity: 1 },
  { id: 'ing-3', name: 'لوبیا قرمز ۵۰۰ گرم', emoji: '🫘', price: 28000, amount: '۲۰۰ گرم', quantity: 1 },
  { id: 'ing-4', name: 'پیاز', emoji: '🧅', price: 15000, amount: '۲ عدد', quantity: 2 },
  { id: 'ing-5', name: 'لیمو عمانی', emoji: '🍋', price: 45000, amount: '۴ عدد', quantity: 1 },
  { id: 'ing-6', name: 'زردچوبه ۱۰۰ گرم', emoji: '🟡', price: 12000, amount: '۱ قاشق چایخوری', quantity: 1 },
  { id: 'ing-7', name: 'روغن مایع ۱.۵ لیتر', emoji: '🫙', price: 65000, amount: '۳ قاشق غذاخوری', quantity: 1 },
  { id: 'ing-8', name: 'شنبلیله خشک', emoji: '🌿', price: 18000, amount: '۲ قاشق غذاخوری', quantity: 1 },
  { id: 'ing-9', name: 'نمک و فلفل', emoji: '🧂', price: 8000, amount: 'به مقدار لازم', quantity: 1 },
];

const weeklyListProducts = [
  { id: 'wl-1', name: 'شیر کاله ۱ لیتر', emoji: '🥛', price: 28500, quantity: 2, brand: 'کاله' },
  { id: 'wl-2', name: 'نان تست', emoji: '🍞', price: 22000, quantity: 1, brand: 'سحر' },
  { id: 'wl-3', name: 'پنیر پگاه ۴۰۰ گرم', emoji: '🧀', price: 42000, quantity: 1, brand: 'پگاه' },
  { id: 'wl-4', name: 'تخم مرغ ۱۵ عددی', emoji: '🥚', price: 45000, quantity: 1, brand: 'تازه', checked: true, checkedBy: 'علی' },
  { id: 'wl-5', name: 'گوجه فرنگی', emoji: '🍅', price: 25000, quantity: 1, brand: 'تازه' },
  { id: 'wl-6', name: 'خیار', emoji: '🥒', price: 18000, quantity: 1, brand: 'تازه' },
  { id: 'wl-7', name: 'سیب زمینی', emoji: '🥔', price: 20000, quantity: 1, brand: 'تازه' },
  { id: 'wl-8', name: 'پیاز', emoji: '🧅', price: 15000, quantity: 1, brand: 'تازه' },
  { id: 'wl-9', name: 'ماست کاله ۹۰۰ گرم', emoji: '🥛', price: 35000, quantity: 1, brand: 'کاله' },
  { id: 'wl-10', name: 'کره رامک ۱۰۰ گرم', emoji: '🧈', price: 18000, quantity: 1, brand: 'رامک' },
  { id: 'wl-11', name: 'آب پرتقال سن‌ایچ', emoji: '🥤', price: 38000, quantity: 1, brand: 'سن‌ایچ' },
  { id: 'wl-12', name: 'شکلات تلخ لینت ۸۵٪', emoji: '🍫', price: 95000, quantity: 1, brand: 'لینت' },
];

const breakfastProducts = [
  products[0],
  products[26],
  products[4],
  products[6],
  products[7],
  products[19],
].map(p => ({ ...p, quantity: 1 }));

const cartItems = [
  { id: 'cart-1', name: 'شیر کاله ۱ لیتر', emoji: '🥛', price: 28500, quantity: 2, brand: 'کاله' },
  { id: 'cart-2', name: 'نان تست', emoji: '🍞', price: 22000, quantity: 1, brand: 'سحر' },
  { id: 'cart-3', name: 'پنیر پگاه ۴۰۰ گرم', emoji: '🧀', price: 42000, quantity: 1, brand: 'پگاه' },
];

const buildReorderFlow = () => [
  {
    id: 'reorder-1',
    type: 'ai',
    delay: 800,
    content: 'سلام! آخرین خریدت رو ببینم...',
  },
  {
    id: 'reorder-2',
    type: 'ai',
    delay: 1500,
    content: 'هفته پیش اینا رو خریدی:',
    richContent: {
      type: 'product-list',
      title: 'لیست خرید قبلی',
      items: reorderProducts,
      showAddToCart: false,
    },
    followUp: 'همه رو دوباره اضافه کنم؟',
    chips: ['بله، همه', 'بعضی‌هاشو', 'نه، یه چیز دیگه'],
  },
  {
    id: 'reorder-3',
    waitForChip: 'بله، همه',
    type: 'user',
    content: 'بله، همه',
  },
  {
    id: 'reorder-3b',
    type: 'ai',
    delay: 1200,
    content: 'عالی! لیستت آماده شد ✅',
    richContent: {
      type: 'product-list',
      title: 'سبد خرید شما',
      items: reorderProducts,
      showAddToCart: true,
    },
    chips: [],
  },
  {
    id: 'reorder-3c',
    waitForAddToCart: true,
    type: 'user',
    content: 'اضافه شد به سبد ✅',
  },
  {
    id: 'reorder-4',
    type: 'ai',
    delay: 1000,
    content: 'چیز دیگه‌ای می‌خوای اضافه کنی؟ شاید:',
    richContent: {
      type: 'product-suggestions',
      products: [
        { id: 37, name: 'میوه تازه', emoji: '🍎', subtitle: 'سیب، پرتقال، موز' },
        { id: 32, name: 'نوشیدنی', emoji: '🥤', subtitle: 'آب میوه، دوغ' },
        { id: 34, name: 'تنقلات', emoji: '🍫', subtitle: 'شکلات، آجیل' },
      ],
    },
    chips: ['نه همین کافیه'],
  },
  {
    id: 'reorder-5',
    waitForChip: 'نه همین کافیه',
    type: 'user',
    content: 'نه همین کافیه',
  },
  {
    id: 'reorder-6',
    type: 'ai',
    delay: 800,
    content: 'باشه! بذار بهترین فروشنده رو پیدا کنم...',
  },
  {
    id: 'reorder-7',
    type: 'ai',
    delay: 2500,
    content: '۳ تا فروشنده خوب پیدا کردم:',
    richContent: {
      type: 'vendor-list',
      vendors: vendors,
    },
    chips: [],
  },
  {
    id: 'reorder-8',
    waitForVendor: true,
    type: 'user',
    content: 'فروشگاه سبزستان رو انتخاب می‌کنم',
  },
  {
    id: 'reorder-9',
    type: 'ai',
    delay: 1200,
    content: null,
    richContent: {
      type: 'checkout',
      vendor: vendors[0],
      itemCount: lastOrder.items.length,
      items: reorderProducts,
      address: 'خیابان ولیعصر، پلاک ۲۵، واحد ۱۲\nتهران',
      payment: 'پرداخت در محل (کارت‌خوان)',
    },
    chips: [],
  },
  {
    id: 'reorder-10',
    waitForCheckout: true,
    type: 'user',
    content: 'تایید سفارش',
  },
  {
    id: 'reorder-11',
    type: 'ai',
    delay: 1500,
    content: null,
    richContent: {
      type: 'order-success',
      orderNumber: '#۴۵۲۱',
      delivery: 'امروز ۳-۵ بعدازظهر',
      address: 'خیابان ولیعصر، پلاک ۲۵',
    },
  },
];

const buildRecipeFlow = () => [
  {
    id: 'recipe-1',
    type: 'ai',
    delay: 800,
    content: 'چه غذایی می‌خوای درست کنی؟ 👨‍🍳\n\nچند تا خورشت خوشمزه برات:',
    richContent: {
      type: 'recipe-cards',
      recipes: stews,
    },
    chips: ['قرمه سبزی', 'فسنجان', 'قیمه'],
  },
  {
    id: 'recipe-2',
    waitForChip: 'قرمه سبزی',
    type: 'user',
    content: 'قرمه سبزی',
  },
  {
    id: 'recipe-3',
    type: 'ai',
    delay: 800,
    content: 'چه عالی! قرمه سبزی 😋\nبرای چند نفر؟',
    chips: ['۴ نفر', '۶ نفر', '۸ نفر'],
  },
  {
    id: 'recipe-4',
    waitForChip: '۶ نفر',
    type: 'user',
    content: '۶ نفر',
  },
  {
    id: 'recipe-5',
    type: 'ai',
    delay: 1500,
    content: 'برای قرمه سبزی ۶ نفره به اینا نیاز داری:',
    richContent: {
      type: 'product-list',
      title: '📖 مواد لازم - قرمه سبزی',
      items: ingredientProducts,
      showAddToCart: false,
    },
    followUp: 'برنج و روغن خونه داری؟',
    chips: ['بله دارم', 'نه، اینم بذار'],
  },
  {
    id: 'recipe-6',
    waitForChip: 'نه، اینم بذار',
    type: 'user',
    content: 'نه، اینم بذار',
  },
  {
    id: 'recipe-7',
    type: 'ai',
    delay: 1200,
    content: 'باشه! برنج و روغن هم اضافه شد.\nلیست نهایی مواد:',
    richContent: {
      type: 'product-list',
      title: 'سبد خرید - قرمه سبزی ۶ نفره',
      items: [
        ...ingredientProducts,
        { id: 'ing-10', name: 'برنج هاشمی ۵ کیلو', emoji: '🍚', price: 350000, quantity: 1 },
      ],
      showAddToCart: true,
    },
    followUp: '💡 نکته: سبزی قرمه رو تازه بخری بهتره، نه منجمد.',
    chips: [],
  },
  {
    id: 'recipe-7b',
    waitForAddToCart: true,
    type: 'user',
    content: 'اضافه شد به سبد ✅',
  },
  {
    id: 'recipe-8',
    type: 'ai',
    delay: 800,
    content: 'عالی! بذار بهترین فروشنده رو پیدا کنم...',
  },
  {
    id: 'recipe-10',
    type: 'ai',
    delay: 2500,
    content: '۳ تا فروشنده خوب پیدا کردم:',
    richContent: {
      type: 'vendor-list',
      vendors: vendors,
    },
    chips: [],
  },
  {
    id: 'recipe-11',
    waitForVendor: true,
    type: 'user',
    content: 'فروشگاه سبزستان رو انتخاب می‌کنم',
  },
  {
    id: 'recipe-12',
    type: 'ai',
    delay: 1200,
    content: null,
    richContent: {
      type: 'checkout',
      vendor: vendors[0],
      itemCount: 10,
      items: [...ingredientProducts, { id: 'ing-10', name: 'برنج هاشمی ۵ کیلو', emoji: '🍚', price: 350000, quantity: 1 }],
      address: 'خیابان ولیعصر، پلاک ۲۵، واحد ۱۲\nتهران',
      payment: 'پرداخت در محل (کارت‌خوان)',
    },
    chips: [],
  },
  {
    id: 'recipe-13',
    waitForCheckout: true,
    type: 'user',
    content: 'تایید سفارش',
  },
  {
    id: 'recipe-14',
    type: 'ai',
    delay: 1500,
    content: null,
    richContent: {
      type: 'order-success',
      orderNumber: '#۴۵۲۲',
      delivery: 'امروز ۳-۵ بعدازظهر',
      address: 'خیابان ولیعصر، پلاک ۲۵',
    },
  },
];

const buildListsFlow = () => [
  {
    id: 'lists-1',
    type: 'ai',
    delay: 800,
    content: 'لیست‌های فعالت:',
    richContent: {
      type: 'lists-overview',
      lists: userLists,
    },
    chips: ['لیست جدید بساز', 'خرید هفتگی رو باز کن'],
  },
  {
    id: 'lists-2',
    waitForChip: 'خرید هفتگی رو باز کن',
    type: 'user',
    content: 'خرید هفتگی رو باز کن',
  },
  {
    id: 'lists-3',
    type: 'ai',
    delay: 1000,
    content: null,
    richContent: {
      type: 'product-list',
      title: 'خرید هفتگی',
      items: weeklyListProducts,
      showAddToCart: false,
    },
    followUp: 'می‌خوای:',
    chips: ['محصولات رو پیدا کن', 'چیزی اضافه کنم', 'با خانواده شریکش کنم'],
  },
  {
    id: 'lists-4',
    waitForChip: 'با خانواده شریکش کنم',
    type: 'user',
    content: 'با خانواده شریکش کنم',
  },
  {
    id: 'lists-5',
    type: 'ai',
    delay: 1200,
    content: 'باشه! لینک اشتراک ساختم:',
    richContent: {
      type: 'share-link',
      link: 'snapp.market/list/xyz123',
    },
    followUp: 'همه می‌تونن این لیست رو ویرایش کنن.\nلینک رو کپی کن و برای اونا بفرست 📤',
    chips: [],
  },
  {
    id: 'lists-5b',
    type: 'ai',
    delay: 4000,
    content: null,
    richContent: {
      type: 'notification',
      icon: '👥',
      text: 'مریم به لیست «خرید هفتگی» پیوست.',
    },
    chips: [],
  },
  {
    id: 'lists-5c',
    type: 'ai',
    delay: 6000,
    content: null,
    richContent: {
      type: 'notification',
      icon: '📝',
      text: 'مریم «ماست کم چرب» رو به لیست اضافه کرد.',
    },
    chips: ['نشونم بده', 'محصولات رو پیدا کن'],
  },
  {
    id: 'lists-6',
    waitForChip: 'محصولات رو پیدا کن',
    type: 'user',
    content: 'محصولات رو پیدا کن',
  },
  {
    id: 'lists-7',
    type: 'ai',
    delay: 800,
    content: 'عالی! دارم محصولات رو می‌گردم...',
  },
  {
    id: 'lists-8',
    type: 'ai',
    delay: 2000,
    content: '۱۱ تا از ۱۲ محصول رو پیدا کردم ✅\nفقط «شکلات تلخ لینت» موجود نبود.\n\nمی‌خوای جایگزین پیشنهاد بدم؟',
    chips: ['آره', 'نه بی‌خیال'],
  },
  {
    id: 'lists-9',
    waitForChip: 'آره',
    type: 'user',
    content: 'آره',
  },
  {
    id: 'lists-10',
    type: 'ai',
    delay: 1200,
    content: 'پیشنهاد جایگزین:\n\n🍫 شکلات تلخ لینت → شکلات تلخ ۷۰٪ پارمیدا\nقیمت: -۲۰,۰۰۰ تومان\nکیفیت خوب، تولید داخلی\n\nقبوله؟',
    chips: ['بله', 'نه حذفش کن'],
  },
  {
    id: 'lists-11',
    waitForChip: 'بله',
    type: 'user',
    content: 'بله',
  },
  {
    id: 'lists-12',
    type: 'ai',
    delay: 1200,
    content: 'عالی! لیست نهایی آماده‌ست:',
    richContent: {
      type: 'product-list',
      title: 'سبد خرید هفتگی',
      items: weeklyListProducts.map(p =>
        p.id === 'wl-12'
          ? { ...p, name: 'شکلات تلخ ۷۰٪ پارمیدا', price: 75000, brand: 'پارمیدا' }
          : p
      ),
      showAddToCart: true,
    },
    chips: [],
  },
  {
    id: 'lists-12b',
    waitForAddToCart: true,
    type: 'user',
    content: 'اضافه شد به سبد ✅',
  },
  {
    id: 'lists-13',
    type: 'ai',
    delay: 800,
    content: 'بذار بهترین فروشنده رو پیدا کنم...',
  },
  {
    id: 'lists-14',
    type: 'ai',
    delay: 2500,
    content: '۳ تا فروشنده خوب پیدا کردم:',
    richContent: {
      type: 'vendor-list',
      vendors: vendors,
    },
    chips: [],
  },
];

const buildFreeFlow = () => [
  {
    id: 'free-1',
    type: 'ai',
    delay: 600,
    content: 'بگو چی می‌خوای بخری! می‌تونی اسم محصول بگی، یه لیست بگی، یا بگی برای چی می‌خوای خرید کنی 😊',
    chips: ['صبحانه می‌خوام', 'میوه تازه', 'برای مهمونی'],
  },
  {
    id: 'free-2',
    waitForChip: 'صبحانه می‌خوام',
    type: 'user',
    content: 'صبحانه می‌خوام',
  },
  {
    id: 'free-3',
    type: 'ai',
    delay: 1200,
    content: 'لیست صبحانه خوشمزه ساختم! 🥐',
    richContent: {
      type: 'product-list',
      title: 'صبحانه خوشمزه',
      items: breakfastProducts,
      showAddToCart: true,
    },
    chips: [],
  },
  {
    id: 'free-3b',
    waitForAddToCart: true,
    type: 'user',
    content: 'اضافه شد به سبد ✅',
  },
  {
    id: 'free-5',
    type: 'ai',
    delay: 1000,
    content: 'چیز دیگه‌ای می‌خوای؟',
    chips: ['نه، فروشنده پیدا کن', 'آب پرتقال هم بده'],
  },
  {
    id: 'free-6',
    waitForChip: 'نه، فروشنده پیدا کن',
    type: 'user',
    content: 'نه، فروشنده پیدا کن',
  },
  {
    id: 'free-7',
    type: 'ai',
    delay: 800,
    content: 'باشه! بذار بهترین فروشنده رو پیدا کنم...',
  },
  {
    id: 'free-8',
    type: 'ai',
    delay: 2500,
    content: '۳ تا فروشنده خوب پیدا کردم:',
    richContent: {
      type: 'vendor-list',
      vendors: vendors,
    },
    chips: [],
  },
];

const vendorSuggestProducts = vendorProducts.sabzestan.map(p => ({
  ...p,
  quantity: 1,
}));

const buildVendorAssistFlow = () => [
  {
    id: 'vendor-1',
    type: 'ai',
    delay: 600,
    content: 'سلام! الان از فروشگاه سبزستان خرید می‌کنی 🏪\n\nسبدت ۳ تا محصول داره:',
    richContent: {
      type: 'product-list',
      title: 'سبد خرید فعلی',
      items: cartItems,
      showAddToCart: false,
    },
    followUp: 'می‌خوای سبدت رو کامل کنم؟',
    chips: ['آره کامل کن', 'یه چیز دیگه می‌خوام'],
  },
  {
    id: 'vendor-2',
    waitForChip: 'آره کامل کن',
    type: 'user',
    content: 'آره کامل کن',
  },
  {
    id: 'vendor-3',
    type: 'ai',
    delay: 1500,
    content: 'بذار ببینم چی کم داری... 🤔\n\nبه نظر می‌رسه برای صبحانه خرید می‌کنی.\nاینا رو هم پیشنهاد می‌دم:',
    richContent: {
      type: 'product-list',
      title: 'پیشنهاد برای سبد شما',
      items: vendorSuggestProducts,
      showAddToCart: true,
    },
    chips: [],
  },
  {
    id: 'vendor-3b',
    waitForAddToCart: true,
    type: 'user',
    content: 'اضافه شد ✅',
  },
  {
    id: 'vendor-5',
    type: 'ai',
    delay: 800,
    content: 'عالی! حالا ۷ محصول تو سبدته.\nنوشیدنی هم می‌خوای؟',
    chips: ['آره', 'نه کافیه'],
  },
  {
    id: 'vendor-6',
    waitForChip: 'آره',
    type: 'user',
    content: 'آره',
  },
  {
    id: 'vendor-7',
    type: 'ai',
    delay: 1000,
    content: 'نوشیدنی‌های خوب از سبزستان:',
    richContent: {
      type: 'product-list',
      title: 'نوشیدنی‌ها',
      items: [
        { id: 201, name: 'آب پرتقال سن‌ایچ', price: 38000, emoji: '🥤', quantity: 1 },
        { id: 202, name: 'دوغ موسیر پاک', price: 12000, emoji: '🥤', quantity: 1 },
        { id: 203, name: 'آب انار تازه', price: 28000, emoji: '🧃', quantity: 1 },
      ],
      showAddToCart: true,
    },
    chips: [],
  },
];

const buildCameraFlow = () => [
  {
    id: 'camera-1',
    type: 'ai',
    delay: 800,
    content: 'اوکی، لیست خریده. دارم به لیست جدید اضافه می‌کنم.',
    richContent: {
      type: 'product-list',
      title: 'لیست از عکس',
      items: cartItems,
      showAddToCart: false,
    },
    followUp: 'محصولاتی که ازشون عکس فرستادی به لیست خریدت اضافه شدن.',
    chips: ['همینا رو می‌خرم', 'محصول جدید اضافه می‌کنم'],
  },
  {
    id: 'camera-2',
    waitForChip: 'همینا رو می‌خرم',
    type: 'user',
    content: 'همینا رو می‌خرم',
  },
  {
    id: 'camera-2b',
    waitForChip: 'محصول جدید اضافه می‌کنم',
    type: 'user',
    content: 'محصول جدید اضافه می‌کنم',
  },
  {
    id: 'camera-3',
    type: 'ai',
    delay: 1200,
    content: 'عالی! لیستت آماده شد ✅',
    richContent: {
      type: 'product-list',
      title: 'سبد خرید شما',
      items: cartItems,
      showAddToCart: true,
    },
    chips: [],
  },
  {
    id: 'camera-4',
    waitForAddToCart: true,
    type: 'user',
    content: 'اضافه شد به سبد ✅',
  },
  {
    id: 'camera-5',
    type: 'ai',
    delay: 1000,
    content: 'چیز دیگه‌ای می‌خوای اضافه کنی؟ شاید:',
    richContent: {
      type: 'product-suggestions',
      products: [
        { id: 37, name: 'میوه تازه', emoji: '🍎', subtitle: 'سیب، پرتقال، موز' },
        { id: 32, name: 'نوشیدنی', emoji: '🥤', subtitle: 'آب میوه، دوغ' },
        { id: 34, name: 'تنقلات', emoji: '🍫', subtitle: 'شکلات، آجیل' },
      ],
    },
    chips: ['نه همین کافیه'],
  },
  {
    id: 'camera-6',
    waitForChip: 'نه همین کافیه',
    type: 'user',
    content: 'نه همین کافیه',
  },
  {
    id: 'camera-7',
    type: 'ai',
    delay: 800,
    content: 'باشه! بذار بهترین فروشنده رو پیدا کنم...',
  },
  {
    id: 'camera-8',
    type: 'ai',
    delay: 2500,
    content: '۳ تا فروشنده خوب پیدا کردم:',
    richContent: {
      type: 'vendor-list',
      vendors: vendors,
    },
    chips: [],
  },
  {
    id: 'camera-9',
    waitForVendor: true,
    type: 'user',
    content: 'فروشگاه سبزستان رو انتخاب می‌کنم',
  },
  {
    id: 'camera-10',
    type: 'ai',
    delay: 1200,
    content: null,
    richContent: {
      type: 'checkout',
      vendor: vendors[0],
      itemCount: cartItems.length,
      items: cartItems,
      address: 'خیابان ولیعصر، پلاک ۲۵، واحد ۱۲\nتهران',
      payment: 'پرداخت در محل (کارت‌خوان)',
    },
    chips: [],
  },
  {
    id: 'camera-11',
    waitForCheckout: true,
    type: 'user',
    content: 'تایید سفارش',
  },
  {
    id: 'camera-12',
    type: 'ai',
    delay: 1500,
    content: null,
    richContent: {
      type: 'order-success',
      orderNumber: '#۴۵۲۲',
      delivery: 'امروز ۳-۵ بعدازظهر',
      address: 'خیابان ولیعصر، پلاک ۲۵',
    },
  },
];

export const getConversation = (flowType) => {
  if (flowType === FLOW_TYPES.CAMERA) {
    return buildCameraFlow();
  }
  switch (flowType) {
    case FLOW_TYPES.REORDER: return buildReorderFlow();
    case FLOW_TYPES.RECIPE: return buildRecipeFlow();
    case FLOW_TYPES.LISTS: return buildListsFlow();
    case FLOW_TYPES.FREE: return buildFreeFlow();
    case FLOW_TYPES.VENDOR_ASSIST: return buildVendorAssistFlow();
    default: return buildFreeFlow();
  }
};
