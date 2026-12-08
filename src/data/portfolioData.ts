export interface NavItem {
  id: string;
  label: string;
}

export interface SkillItem {
  id: 'html5' | 'css3' | 'scss' | 'javascript' | 'php' | 'react';
  name: string;
  category: string;
  description: string;
}

export type ProjectCategory = 'all' | 'games' | 'services' | 'platforms';

export type ProjectVisualKey =
  | 'shaxmat'
  | 'my-search'
  | 'azimov-gaming'
  | 'sartaroshxona'
  | 'uzbek-soccer'
  | 'uz-chess'
  | 'uz-minecraft'
  | 'uz-battle'
  | 'uz-racing'
  | 'shifo-xona'
  | 'azimov-poyga'
  | 'parfume-aroma'
  | 'parfume-london'
  | 'erkak-platforma';

export interface ProjectItem {
  number: string;
  name: string;
  url: string;
  description: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  visualKey: ProjectVisualKey;
}

export const DEVELOPER_INFO = {
  brand: 'MUHAMMADALI.DEV',
  name: 'AZIMOV MUHAMMADALI',
  title: 'FULL-STACK DEVELOPER',
  heroDescription:
    'Men g‘oyalarni zamonaviy, kreativ va funksional raqamli mahsulotlarga aylantiraman.',
  aboutTitle: 'Men haqimda',
  aboutLead:
    'Men Full-Stack Developer sifatida zamonaviy va funksional veb-loyihalar yarataman. Dizayn, dasturlash va foydalanuvchi tajribasini birlashtirib, sifatli raqamli mahsulotlar ishlab chiqishga intilaman.',
  aboutSecondary:
    'Men zamonaviy veb-saytlar yaratishga qiziqadigan dasturchiman. Frontend va backend yo‘nalishlarida ishlayman. Foydalanuvchilar uchun chiroyli, qulay va funksional raqamli mahsulotlar yaratishga intilaman.',
  stats: [
    { value: '06+', label: 'Texnologiyalar' },
    { value: '14+', label: 'Portfolio loyihalari' },
    { value: '100%', label: 'Dasturlashga qiziqish' },
  ],
  footerQuote: 'Har bir satr kod — yangi imkoniyat.',
  copyright: '© 2026 Azimov Muhammadali. Barcha huquqlar himoyalangan.',
} as const;

export const NAV_LINKS: NavItem[] = [
  { id: 'bosh-sahifa', label: 'Bosh sahifa' },
  { id: 'men-haqimda', label: 'Men haqimda' },
  { id: 'konikmalar', label: 'Ko‘nikmalar' },
  { id: 'loyihalar', label: 'Loyihalar' },
  { id: 'boglanish', label: 'Bog‘lanish' },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Tuzilma',
    description: 'Semantik, SEO talablariga mos va qulay veb-sahifa arxitekturasini qurish.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Uslub va maket',
    description: 'Zamonaviy Grid, Flexbox va moslashuvchan interfeys animatsiyalarini yaratish.',
  },
  {
    id: 'scss',
    name: 'SCSS',
    category: 'Preprotsessor',
    description: 'Modulli, tartibli va kengaytiriladigan uslublar tizimini tashkil etish.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Interaktiv mantiq',
    description: 'Dinamik foydalanuvchi interfeyslari, murakkab mantiq va tezkor veb-ilovalar.',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Server tomoni',
    description: 'Backend mantiqi, ma’lumotlar bilan ishlash va ishonchli server yechimlari.',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend freymvork',
    description: 'Komponentlarga asoslangan tezkor, zamonaviy va interaktiv veb-tizimlar.',
  },
];

export const PROJECT_FILTERS: { key: ProjectCategory; label: string }[] = [
  { key: 'all', label: 'Barchasi (14)' },
  { key: 'games', label: 'O‘yinlar' },
  { key: 'services', label: 'Xizmat va do‘konlar' },
  { key: 'platforms', label: 'Platformalar' },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Shaxmat',
    url: 'https://shaxmat-zor.netlify.app/',
    description:
      'Klassik shaxmat o‘yinini zamonaviy va qulay veb-interfeysda o‘ynash imkonini beruvchi interaktiv loyiha.',
    category: 'games',
    categoryLabel: 'Veb-o‘yin · Strategiya',
    visualKey: 'shaxmat',
  },
  {
    number: '02',
    name: 'My Search',
    url: 'https://my-search-zor.netlify.app/',
    description:
      'Tezkor qidiruv jarayoni uchun yaratilgan minimalist, toza va foydalanuvchi uchun qulay qidiruv tizimi interfeysi.',
    category: 'platforms',
    categoryLabel: 'Veb-xizmat · Qidiruv',
    visualKey: 'my-search',
  },
  {
    number: '03',
    name: 'Azimov Gaming',
    url: 'https://azimovgaming-wb8f.netlify.app/',
    description:
      'Geymerlar va o‘yin ixlosmandlari uchun zamonaviy dizayn va dinamik taqdimotga ega o‘yin portali.',
    category: 'platforms',
    categoryLabel: 'Portal · Gaming',
    visualKey: 'azimov-gaming',
  },
  {
    number: '04',
    name: 'Sartaroshxona',
    url: 'https://musical-moxie-f8879f.netlify.app/',
    description:
      'Sartaroshxona xizmatlari, uslublar va mijozlarga qulay ma’lumot beruvchi zamonaviy veb-sahifa.',
    category: 'services',
    categoryLabel: 'Biznes · Xizmat ko‘rsatish',
    visualKey: 'sartaroshxona',
  },
  {
    number: '05',
    name: 'Uzbek Soccer',
    url: 'https://uzbek-soccer.netlify.app/',
    description:
      'Futbol muxlislari uchun mo‘ljallangan sport ruhidagi interaktiv veb-loyiha va o‘yin muhiti.',
    category: 'games',
    categoryLabel: 'Sport · Veb-loyiha',
    visualKey: 'uzbek-soccer',
  },
  {
    number: '06',
    name: 'UZ Chess',
    url: 'https://uz-chess.netlify.app/',
    description:
      'Milliy uslub va zamonaviy boshqaruv elementlarini birlashtirgan interaktiv shaxmat platformasi.',
    category: 'games',
    categoryLabel: 'Veb-o‘yin · Shaxmat',
    visualKey: 'uz-chess',
  },
  {
    number: '07',
    name: 'UZ Minecraft',
    url: 'https://uz-minecraft.netlify.app/',
    description:
      'Kubik dunyo va ijodkorlik muxlislari uchun tayyorlangan tematik veb-platforma va ma’lumot sahifasi.',
    category: 'platforms',
    categoryLabel: 'Jamiyat · O‘yin portali',
    visualKey: 'uz-minecraft',
  },
  {
    number: '08',
    name: 'UZ Battle',
    url: 'https://uz-battle.netlify.app/',
    description:
      'Bellashuv va dinamik o‘yin jarayoniga asoslangan tezkor va ta’sirchan veb-loyiha.',
    category: 'games',
    categoryLabel: 'Veb-o‘yin · Bellashuv',
    visualKey: 'uz-battle',
  },
  {
    number: '09',
    name: 'UZ Racing',
    url: 'https://uz-racing.netlify.app/',
    description:
      'Tezlik va poyga muhitini veb-brauzerda taqdim etuvchi dinamik poyga o‘yini loyihasi.',
    category: 'games',
    categoryLabel: 'Veb-o‘yin · Poyga',
    visualKey: 'uz-racing',
  },
  {
    number: '10',
    name: 'Shifo xona',
    url: 'https://yaxshi.netlify.app/',
    description:
      'Tibbiyot markazi va shifoxona xizmatlarini tushunarli hamda tartibli ko‘rsatuvchi veb-sayt.',
    category: 'services',
    categoryLabel: 'Tibbiyot · Xizmatlar',
    visualKey: 'shifo-xona',
  },
  {
    number: '11',
    name: 'Azimov Poyga',
    url: 'https://azimov-poyga.netlify.app/',
    description:
      'Avtopoyga ishqibozlari uchun zamonaviy boshqaruv va tezkor grafikaga ega interaktiv poyga o‘yini.',
    category: 'games',
    categoryLabel: 'Veb-o‘yin · Avtopoyga',
    visualKey: 'azimov-poyga',
  },
  {
    number: '12',
    name: 'Parfume',
    url: 'https://aromaluxali.netlify.app/',
    description:
      'Nafis atirlar kolleksiyasi va hashamatli mahsulotlarni namoyish etuvchi zamonaviy vitrina sayti.',
    category: 'services',
    categoryLabel: 'E-tijorat · Parfyumeriya',
    visualKey: 'parfume-aroma',
  },
  {
    number: '13',
    name: 'Parfume',
    url: 'https://londonzor.app/',
    description:
      'Premium parfyumeriya brendi uchun minimalist estetika va nafis mahsulot taqdimoti platformasi.',
    category: 'services',
    categoryLabel: 'Brend · Parfyumeriya',
    visualKey: 'parfume-london',
  },
  {
    number: '14',
    name: 'Erkak platforma',
    url: 'https://erkaylarolam.netlify.app/',
    description:
      'Erkaklar uslubi, shaxsiy rivojlanish va zamonaviy xizmatlarni bir joyga jamlagan maxsus platforma.',
    category: 'platforms',
    categoryLabel: 'Platforma · Turmush tarzi',
    visualKey: 'erkak-platforma',
  },
];
