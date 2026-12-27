/*
  هون بتعدّل كل إشي بالمحل: الأرقام، الأسعار، والمنتجات.
  - price: السعر الحالي. إذا خليته null بيظهر "اسأل عن السعر".
  - was: السعر قبل العرض (اختياري).
  - sizes: إذا المنتج إله أكثر من حجم، كل حجم بسعره.
  - group: screens / laundry / cooling / kitchen / cleaning
*/
window.NAZA = {
  whatsapp: "962789303434",

  groups: [
    { id: "all", name: "كل العروض" },
    { id: "screens", name: "شاشات وصوت" },
    { id: "laundry", name: "غسالات" },
    { id: "cooling", name: "تبريد وتكييف" },
    { id: "kitchen", name: "مطبخ" },
    { id: "cleaning", name: "تنظيف" },
  ],

  products: [
    {
      id: "tv", group: "screens", layout: "tv",
      name: "شاشة سامسونج 85 بوصة U8000H",
      specs: ["4K UHD", "معالج Crystal", "HDR", "نظام Tizen"],
      note: "معها بروجكتر سامسونج هدية بقيمة 700 دينار",
      price: 999,
      img: "assets/tv-screen.webp", w: 1200, h: 675,
    },
    {
      id: "soundbar", group: "screens", layout: "sound",
      name: "ساوند بار سامسونج B450F",
      specs: ["2.1 قناة", "صب ووفر لاسلكي", "Bluetooth", "صناعة فيتنام"],
      note: "كفالة سنة",
      price: 79.99, was: 110,
      img: "assets/soundbar.webp", w: 857, h: 666,
    },
    {
      id: "washer", group: "laundry", layout: "washer",
      name: "غسالة جنرال تيتانيوم",
      specs: ["محرك Inverter", "باب دبل", "غسيل بخار", "A+++\u200e"],
      note: "كفالة 10 سنوات",
      sizes: [
        { label: "8 كيلو", price: 135 },
        { label: "10 كيلو", price: 170 },
        { label: "12 كيلو", price: 210 },
      ],
      img: "assets/washer-general.webp", w: 520, h: 383,
    },
    {
      id: "lg", group: "laundry", layout: "lg",
      name: "غسالة LG مع بخار",
      specs: ["باب دبل", "ThinQ"],
      note: "كفالة 10 سنوات",
      price: null,
      img: "assets/washer-lg.webp", w: 793, h: 982,
    },
    {
      id: "freezer", group: "cooling", layout: "freezer",
      name: "فريزر ناشونال سونيك جامبو",
      specs: ["206 لتر", "6 أدراج", "No Frost", "Inverter"],
      note: "كفالة 10 سنوات",
      price: 199, was: 300,
      img: "assets/freezer.webp", w: 384, h: 927,
    },
    {
      id: "ac", group: "cooling", layout: "ac",
      name: "مكيف سامسونج 2026",
      specs: ["Full Inverter", "توفير طاقة A++\u200e"],
      note: "التركيب 40 دينار إضافية من خلال شركة سامسونج",
      sizes: [
        { label: "1 طن", price: 275, was: 400, extra: "تحكم بالموبايل عن طريق Wi-Fi" },
        { label: "1.5 طن", price: 375, was: 500, extra: "هذا الحجم بدون Wi-Fi" },
      ],
      img: "assets/ac.webp", w: 1000, h: 323,
    },
    {
      id: "microwave", group: "kitchen", layout: "micro",
      name: "مايكرويف سامسونج مع شواية",
      specs: ["40 لتر", "شواية Grill"],
      note: "كفالة 10 سنوات",
      price: 125, was: 169,
      img: "assets/microwave.webp", w: 810, h: 450,
    },
    {
      id: "vacuum", group: "cleaning", layout: "vacuum",
      name: "مكنسة أكسز برو ستيم، 6 وظائف بالبخار",
      specs: ["غسيل السجاد", "غسيل الكنب", "مسح البلاط", "شفط الغبار", "مسح الزجاج", "الزوايا الصعبة"],
      note: "2200 واط، كفالة 18 شهر، عبوة شامبو هدية، توصيل مجاني والدفع عند الاستلام",
      price: 189, was: 219,
      img: "assets/vacuum.webp", w: 279, h: 893,
    },
  ],
};
