export const staticResults = [
  { id: 1, title: "سلام پیتزا", subtitle: "بلوار معلم (محله دانشجو)" },
  { id: 2, title: "دانشگاه فردوسی", subtitle: "مشهد، وکیل آباد" },
  { id: 3, title: "پارک ملت", subtitle: "مشهد، آزادی" },
];
export const TIME_MODES = [
  { value: "now", label: "همین الان" },
  { value: "arrival", label: "زمان رسیدن" },
  { value: "departure", label: "زمان حرکت" },
];
export const TRANSPORT_OPTIONS= [
  { id: "motor", icon: "motorcycle", label: "موتور" },
  { id: "bike", icon: "bicycle", label: "دوچرخه" },
  { id: "walk", icon: "walking", label: "پیاده" },
  { id: "bus", icon: "bus", label: "همگانی" },
  { id: "car", icon: "car", label: "خودرو" },
];
export const SAVED_LOCATIONS = [
  {
    id: "home",
    label: "خانه",
    icon: "home",
    withDivider: true,
  },
  {
    id: "work",
    label: "محل کار",
    icon: "work",
    withDivider: true,
  },
  {
    id: "others",
    label: "سایر ذخیره‌ها",
    icon: "etc",
    isRounded: true,
  },
];