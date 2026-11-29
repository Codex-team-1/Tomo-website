import type { LocaleCode } from "@/i18n";

export type MenuCategory = "brunch" | "bakery" | "drinks";
export type MenuTag = "homemade" | "new" | "vegetarian";

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export interface MenuItem {
  id: string;
  slug: string;
  category: MenuCategory;
  name: LocalizedText;
  description: LocalizedText;
  ingredients: LocalizedText;
  /** Demo price in Algerian Dinars (DA). Indicative placeholder only. */
  priceDA: number;
  tags: MenuTag[];
  image: string;
  width: number;
  height: number;
  featured?: boolean;
}

export function getLocalizedText(text: LocalizedText, locale: LocaleCode): string {
  return text[locale] ?? text.fr;
}

/**
 * Menu items using real Tomo Hydra photography from Google Maps.
 * Prices remain illustrative demo placeholders unless verified on-site.
 */
export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: "tiramisu-french-toast",
    slug: "pain-perdu-tiramisu",
    category: "bakery",
    name: {
      fr: "Pain perdu Tiramisu",
      ar: "توست فرنسي تيراميسو",
      en: "Tiramisu French Toast",
    },
    description: {
      fr: "Brioche dorée baignée au café-caramel, chantilly mascarpone et cacao.",
      ar: "بريوش محمّر بصلصة القهوة والكراميل، كريمة ماسكاربوني ورشة كاكاو.",
      en: "Golden brioche in espresso-caramel sauce, mascarpone cream, and cocoa dust.",
    },
    ingredients: {
      fr: "Pain brioché maison, mascarpone fouetté, espresso, cacao amer.",
      ar: "بريوش منزلي، كريمة ماسكاربوني، إسبريسو، كاكاو خام.",
      en: "House brioche, whipped mascarpone, espresso, unsweetened cocoa.",
    },
    priceDA: 950,
    tags: ["homemade", "new"],
    image: "/images/tomo/tiramisu-toast.jpg",
    width: 1200,
    height: 1594,
    featured: true,
  },
  {
    id: "assorted-bruschetta",
    slug: "bruschetta",
    category: "brunch",
    name: {
      fr: "Assiette de Tartines",
      ar: "تشكيلة بروسكيتا منزلية",
      en: "Assorted Brunch Tartines",
    },
    description: {
      fr: "Quatre tartines gourmandes : saumon fumé, champignons, figues et avocat.",
      ar: "أربع شرائح خبز محمص: سلمون مدخن، فطر، تين وجبن، وأفوكادو.",
      en: "Four artisan toasts: smoked salmon, sautéed mushrooms, figs & ricotta, and avocado.",
    },
    ingredients: {
      fr: "Pain complet, fromage frais aux herbes, saumon fumé, figues fraîches, avocat.",
      ar: "خبز كامل، جبن كريمي بالأعشاب، سلمون مدخن، تين طازج، أفوكادو.",
      en: "Wholegrain toast, herb cream cheese, smoked salmon, fresh figs, avocado.",
    },
    priceDA: 1850,
    tags: ["homemade", "new"],
    image: "/images/tomo/assorted-toasts.jpg",
    width: 1200,
    height: 1600,
    featured: true,
  },
  {
    id: "avocado-poached-toast",
    slug: "brunch-vege",
    category: "brunch",
    name: {
      fr: "Avocado Toast",
      ar: "توست الأفوكادو",
      en: "Avocado Poached Toast",
    },
    description: {
      fr: "Pain complet, crème fraîche assaisonnée, avocat frais et œuf poché.",
      ar: "خبز كامل، كريمة طازجة متبلة، شرائح أفوكادو وبيض مسلوق.",
      en: "Wholemeal bread, seasoned cream spread, fresh avocado, and poached egg.",
    },
    ingredients: {
      fr: "Pain complet, avocat mûr, œuf fermier poché, fromage frais, piment doux.",
      ar: "خبز كامل، أفوكادو طازج، بيض مسلوق، جبن كريمي، توابل.",
      en: "Wholemeal toast, ripe avocado, poached farm egg, cream cheese, chili flakes.",
    },
    priceDA: 1800,
    tags: ["vegetarian", "homemade"],
    image: "/images/tomo/avocado-toast.jpg",
    width: 1200,
    height: 1600,
    featured: true,
  },
  {
    id: "iced-caramel-latte",
    slug: "iced-caramel-latte",
    category: "drinks",
    name: {
      fr: "Iced Caramel Latte",
      ar: "آيسد كراميل لاتيه",
      en: "Iced Caramel Latte",
    },
    description: {
      fr: "Double espresso glacé, lait frais, mousse onctueuse et filet de caramel.",
      ar: "إسبريسو مثلج مزدوج، حليب بارد، رغوة كريمية وصلصة كراميل.",
      en: "Chilled double espresso, fresh milk, velvety foam, and caramel drizzle.",
    },
    ingredients: {
      fr: "Espresso 100% Arabica, lait frais, sirop et caramel maison, mousse de lait.",
      ar: "إسبريسو عربي، حليب طازج، كراميل منزلي، رغوة حليب.",
      en: "100% Arabica espresso, fresh milk, house caramel, cold milk foam.",
    },
    priceDA: 750,
    tags: ["homemade"],
    image: "/images/tomo/iced-caramel-latte.jpg",
    width: 1200,
    height: 1600,
    featured: true,
  },
  {
    id: "iced-chocolate-foam",
    slug: "iced-chocolate",
    category: "drinks",
    name: {
      fr: "Chocolat Glacé Chantilly",
      ar: "شوكولاتة مثلجة بالكريمة",
      en: "Iced Chocolate Foam",
    },
    description: {
      fr: "Cacao intense sur glace, couronné d'une mousse lactée saupoudrée de cacao.",
      ar: "كاكاو غني مثلج مغطى برغوة حليب ناعمة ورشة كاكاو.",
      en: "Rich cocoa over ice crowned with lightly dusted milk foam.",
    },
    ingredients: {
      fr: "Cacao pur, chocolat noir fondu, lait frais, mousse chantilly légère.",
      ar: "كاكاو نقي، شوكولاتة داكنة، حليب طازج، رغوة خفيفة.",
      en: "Pure cocoa, melted dark chocolate, fresh milk, light cream foam.",
    },
    priceDA: 800,
    tags: ["vegetarian", "new"],
    image: "/images/tomo/iced-chocolate.jpg",
    width: 1200,
    height: 1600,
    featured: true,
  },
  {
    id: "salmon-avocado-toast",
    slug: "salmon-toast",
    category: "brunch",
    name: {
      fr: "Toast Saumon & Avocat",
      ar: "توست السلمون والأفوكادو",
      en: "Smoked Salmon Toast",
    },
    description: {
      fr: "Saumon fumé, avocat crémeux, œuf poché et salade de jeunes pousses.",
      ar: "سلمون مدخن، أفوكادو، بيض مسلوق وسلطة خضراء طازجة.",
      en: "Smoked salmon, creamy avocado, poached egg, and dressed baby greens.",
    },
    ingredients: {
      fr: "Pain rustique, saumon fumé, avocat, œuf poché, roquette et citron.",
      ar: "خبز ريفي، سلمون مدخن، أفوكادو، بيض، جرجير وليمون.",
      en: "Rustic bread, smoked salmon, avocado, poached egg, arugula, lemon.",
    },
    priceDA: 1950,
    tags: ["homemade"],
    image: "/images/tomo/salmon-toast.jpg",
    width: 1200,
    height: 1600,
    featured: false,
  },
  {
    id: "crepe-chocolat",
    slug: "crepe-chocolat",
    category: "bakery",
    name: {
      fr: "Crêpe Chocolat Maison",
      ar: "كريب بالشوكولاتة",
      en: "Chocolate Drizzle Crepe",
    },
    description: {
      fr: "Crêpe fine pliée minute, généreusement nappée de chocolat fondu.",
      ar: "كريب رقيق محضّر طازجاً ومغطى بصلصة الشوكولاتة الداكنة.",
      en: "Delicate folded crepe finished with warm dark chocolate drizzle.",
    },
    ingredients: {
      fr: "Pâte à crêpes maison à la vanille, chocolat noir et lait.",
      ar: "عجينة كريب منزلية بالفانيليا، شوكولاتة فاخرة.",
      en: "Homemade vanilla crepe batter, dark & milk chocolate sauce.",
    },
    priceDA: 700,
    tags: ["homemade", "vegetarian"],
    image: "/images/tomo/chocolate-crepe.jpg",
    width: 1200,
    height: 1600,
    featured: false,
  },
  {
    id: "muffin-chocolat-latte",
    slug: "cinnamon-roll",
    category: "bakery",
    name: {
      fr: "Muffin Chocolat Fondant",
      ar: "مافن الشوكولاتة الداكنة",
      en: "Dark Chocolate Muffin",
    },
    description: {
      fr: "Gâteau moelleux tout chocolat cuit chaque matin, cœur fondant.",
      ar: "مافن شوكولاتة طري مخبوز كل صباح بقلب غني.",
      en: "Morning-baked double chocolate muffin with a tender cocoa crumb.",
    },
    ingredients: {
      fr: "Farine, cacao noir, pépites de chocolat, beurre fermier.",
      ar: "دقيق، كاكاو داكن، رقائق شوكولاتة، زبدة طبيعية.",
      en: "Flour, dark cocoa, chocolate chunks, cultured butter.",
    },
    priceDA: 550,
    tags: ["homemade", "vegetarian"],
    image: "/images/tomo/iced-latte-muffin.jpg",
    width: 1200,
    height: 1600,
    featured: false,
  },
  {
    id: "flat-white-checkered",
    slug: "flat-white",
    category: "drinks",
    name: {
      fr: "Cappuccino Artisanal",
      ar: "كابتشينو منزلي",
      en: "House Cappuccino",
    },
    description: {
      fr: "Latte art soigné servi dans nos tasses en céramique à carreaux.",
      ar: "قهوة كابتشينو برسمة لاتيه في أكوابنا الخزفية المميّزة.",
      en: "Silky microfoam latte art served in our signature checkered ceramics.",
    },
    ingredients: {
      fr: "Double ristretto sur machine Conti, lait micro-moussé.",
      ar: "إسبريسو مزدوج محضّر طازجاً، حليب مبخّر.",
      en: "Double espresso pulled on Conti, velvety steamed milk.",
    },
    priceDA: 500,
    tags: ["vegetarian"],
    image: "/images/tomo/latte-art-checkered.jpg",
    width: 1200,
    height: 1600,
    featured: false,
  },
  {
    id: "espresso-tomo",
    slug: "espresso-tomo",
    category: "drinks",
    name: {
      fr: "Espresso Tomo",
      ar: "إسبريسو Tomo",
      en: "Tomo Espresso",
    },
    description: {
      fr: "Extraction courte et crémeuse dans nos tasses rayées bleu et crème.",
      ar: "استخلاص غني وكريما ناعمة في فناجيننا المخططة.",
      en: "Balanced single-origin shot with rich crema in striped ceramic cups.",
    },
    ingredients: {
      fr: "Grain de spécialité fraîchement moulu.",
      ar: "بن مختص مطحون طازجاً عند الطلب.",
      en: "Freshly ground specialty espresso beans.",
    },
    priceDA: 350,
    tags: ["vegetarian"],
    image: "/images/tomo/espresso-cup.jpg",
    width: 1200,
    height: 1600,
    featured: false,
  },
];
