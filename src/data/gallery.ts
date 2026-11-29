import type { LocalizedText } from "./menu";

export interface GalleryPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: LocalizedText;
  caption: LocalizedText;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "ig-1",
    src: "/images/tomo/storefront.jpg",
    width: 1200,
    height: 1045,
    alt: {
      fr: "Façade blanche et bois de Tomo Coffee Brunch Bakery à Hydra",
      ar: "واجهة مقهى Tomo في حيدرة باللون الأبيض والخشب الدافئ",
      en: "TOMO Coffee Brunch & Bakery storefront in Hydra, Algiers",
    },
    caption: {
      fr: "Bienvenue au 18 Rue de Savoie, Hydra.",
      ar: "مرحباً بكم في 18 شارع سافوا، حيدرة.",
      en: "Welcome to 18 Rue de Savoie, Hydra.",
    },
  },
  {
    id: "ig-2",
    src: "/images/tomo/tiramisu-toast.jpg",
    width: 1200,
    height: 1594,
    alt: {
      fr: "Pain perdu façon tiramisu avec crème fouettée et cacao",
      ar: "توست فرنسي تيراميسو بالكريمة والكاكاو",
      en: "Tiramisu French toast with whipped mascarpone and cocoa",
    },
    caption: {
      fr: "Pain perdu tiramisu servi tiède dans sa sauce café.",
      ar: "توست التيراميسو يقدم دافئاً في صلصة القهوة.",
      en: "Tiramisu French toast served warm in espresso cream.",
    },
  },
  {
    id: "ig-3",
    src: "/images/tomo/espresso-bar.jpg",
    width: 1200,
    height: 1600,
    alt: {
      fr: "Comptoir café Tomo avec machine Conti et tasses en céramique",
      ar: "ركن القهوة في Tomo مع آلة الإسبريسو والأكواب الخزفية",
      en: "Tomo coffee bar with Conti espresso machine and striped ceramics",
    },
    caption: {
      fr: "Derrière le comptoir : céramiques et extractions du matin.",
      ar: "خلف البار: خزف يدوي وقهوة الصباح.",
      en: "Behind the bar: morning extractions and striped ceramics.",
    },
  },
  {
    id: "ig-4",
    src: "/images/tomo/assorted-toasts.jpg",
    width: 1200,
    height: 1600,
    alt: {
      fr: "Assiette de tartines salées saumon, champignons, figues et avocat",
      ar: "تشكيلة بروسكيتا بالسلمون والفطر والتين والأفوكادو",
      en: "Assorted open-faced tartines with salmon, mushrooms, figs, and avocado",
    },
    caption: {
      fr: "Le quatuor de tartines à partager pour le brunch.",
      ar: "رباعية التوست للمشاركة وقت البرانش.",
      en: "Four artisan tartines made to share at brunch.",
    },
  },
  {
    id: "ig-5",
    src: "/images/tomo/latte-art-checkered.jpg",
    width: 1200,
    height: 1600,
    alt: {
      fr: "Cappuccino latte art dans une tasse en céramique à carreaux",
      ar: "كابتشينو برسمة لاتيه في كوب خزفي بمربعات بنية",
      en: "Cappuccino latte art in brown checkered ceramic cup",
    },
    caption: {
      fr: "Pause café en céramique.",
      ar: "استراحة قهوة دافئة.",
      en: "Slow coffee moments.",
    },
  },
  {
    id: "ig-6",
    src: "/images/tomo/window-seating.jpg",
    width: 1200,
    height: 1600,
    alt: {
      fr: "Banquette cosy près de la vitrine de Tomo Hydra",
      ar: "جلسة مريحة بجانب نافذة مقهى Tomo في حيدرة",
      en: "Cozy curved banquette seating by the window at Tomo",
    },
    caption: {
      fr: "Coffee and friends, the perfect blend.",
      ar: "القهوة والأصدقاء، المزيج المثالي.",
      en: "Coffee and friends, the perfect blend.",
    },
  },
  {
    id: "ig-7",
    src: "/images/tomo/brunch-menu-cup.jpg",
    width: 1200,
    height: 1600,
    alt: {
      fr: "Carte du brunch Tomo et tasse rayée sur table terrazzo",
      ar: "قائمة برانش Tomo مع فنجان قهوة على الطاولة",
      en: "Printed TOMO brunch menu beside a striped coffee cup",
    },
    caption: {
      fr: "Le menu du brunch servi toute la matinée.",
      ar: "قائمة البرانش متوفرة طوال الصباح.",
      en: "Our brunch menu, ready for slow mornings.",
    },
  },
  {
    id: "ig-8",
    src: "/images/tomo/modern-interior.jpg",
    width: 1200,
    height: 1600,
    alt: {
      fr: "Intérieur lumineux de Tomo avec miroir organique rétroéclairé",
      ar: "التصميم الداخلي لمقهى Tomo مع المرآة العضوية المضيئة",
      en: "Warm minimalist interior with backlit organic mirror at Tomo",
    },
    caption: {
      fr: "Lignes organiques, bois chaleureux et lumière douce.",
      ar: "تصميم هادئ، خشب دافئ وإضاءة ناعمة.",
      en: "Organic curves, warm oak, and soft light.",
    },
  },
];
