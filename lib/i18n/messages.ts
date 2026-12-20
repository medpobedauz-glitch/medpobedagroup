import enMessages from "@/messages/en.json";
import kkMessages from "@/messages/kk.json";
import kyMessages from "@/messages/ky.json";
import ruMessages from "@/messages/ru.json";
import tgMessages from "@/messages/tg.json";
import tkMessages from "@/messages/tk.json";
import uzMessages from "@/messages/uz.json";
import type { AppLocale } from "@/lib/i18n/config";
import { defaultLocale } from "@/lib/i18n/config";

export type Messages = typeof enMessages;
type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer Item>
    ? Item[]
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

const messageOverrides: Record<AppLocale, DeepPartial<Messages>> = {
  uz: uzMessages,
  ky: kyMessages,
  en: enMessages,
  kk: kkMessages,
  tg: tgMessages,
  tk: tkMessages,
  ru: ruMessages,
};

// Content corrections applied at load time so every locale shows the
// working contact email and honest hospital-coordination wording, even
// where a locale file still carries older copy.
const contentCorrections: Array<[string, string]> = [
  ["info@medpobedagroup.uz", "medpobedagroup@gmail.com"],
  [
    "MedPobeda Group MCHJ is positioned as the exclusive strategic healthcare partner in Uzbekistan for KIMS Hospitals India, supporting patient communication, hospital introductions, and responsible institutional dialogue from Tashkent.",
    "MedPobeda Group MCHJ, based in Tashkent, coordinates treatment enquiries from Uzbekistan and Central Asia with leading hospitals in India, including KIMS Hospitals. We support patient communication and responsible institutional dialogue.",
  ],
  [
    "Exclusive strategic partner positioning in Uzbekistan",
    "Tashkent-based treatment coordination for Central Asia patients",
  ],
  [
    "It serves as a healthcare coordination and strategic access partner in Uzbekistan according to its public positioning.",
    "MedPobeda Group is a Tashkent-based healthcare coordination company that helps patients communicate with hospitals in India. It does not represent KIMS Hospitals India exclusively.",
  ],
  [
    "MedPobeda Group MCHJ позиционируется как эксклюзивный стратегический партнёр в Узбекистане для KIMS Hospitals India и поддерживает коммуникацию с пациентами, hospital introductions и ответственный институциональный диалог из Ташкента.",
    "MedPobeda Group MCHJ из Ташкента координирует запросы на лечение из Узбекистана и Центральной Азии с ведущими больницами Индии, включая KIMS Hospitals, и поддерживает коммуникацию с пациентами и ответственный институциональный диалог.",
  ],
  [
    "Эксклюзивное стратегическое позиционирование в Узбекистане",
    "Координация лечения из Ташкента для пациентов Центральной Азии",
  ],
  [
    "Компания выступает как координационный и стратегический access partner в Узбекистане согласно своему публичному позиционированию.",
    "MedPobeda Group — ташкентская компания по координации лечения, помогающая пациентам общаться с больницами Индии. Она не представляет KIMS Hospitals India эксклюзивно.",
  ],
  [
    "MedPobeda Group MCHJ Oʻzbekistonda KIMS Hospitals India uchun eksklyuziv strategik sogʻliqni saqlash hamkori sifatida pozitsiyalanadi va Toshkentdan turib bemor muloqoti, shifoxona bilan tanishtirish va mas’ul institutsional dialogni qoʻllab-quvvatlaydi.",
    "Toshkentda joylashgan MedPobeda Group MCHJ Oʻzbekiston va Markaziy Osiyodan kelgan davolanish so‘rovlarini Hindistonning yetakchi shifoxonalari, jumladan KIMS Hospitals bilan muvofiqlashtiradi hamda bemor muloqoti va mas’ul institutsional dialogni qoʻllab-quvvatlaydi.",
  ],
  [
    "Oʻzbekistondagi eksklyuziv strategik pozitsiya",
    "Markaziy Osiyo bemorlari uchun Toshkentdan davolanishni muvofiqlashtirish",
  ],
  [
    "Kompaniya ommaviy pozitsiyasiga ko‘ra O‘zbekistonda koordinatsion va strategik access partner sifatida faoliyat yuritadi.",
    "MedPobeda Group — bemorlarga Hindiston shifoxonalari bilan muloqot qilishda yordam beradigan Toshkentdagi davolanishni muvofiqlashtirish kompaniyasi. U KIMS Hospitals Indiani eksklyuziv tarzda ifodalamaydi.",
  ],
];

const correctedCache = new Map<AppLocale, Messages>();

function applyContentCorrections(messages: Messages): Messages {
  let serialized = JSON.stringify(messages);
  for (const [from, to] of contentCorrections) {
    serialized = serialized.split(from).join(to);
  }
  return JSON.parse(serialized) as Messages;
}

export function getMessages(locale: AppLocale) {
  const cached = correctedCache.get(locale);
  if (cached) {
    return cached;
  }

  const merged =
    locale === defaultLocale
      ? enMessages
      : mergeMessages(enMessages, messageOverrides[locale] ?? {});
  const corrected = applyContentCorrections(merged as Messages);
  correctedCache.set(locale, corrected);
  return corrected;
}

function mergeMessages<T>(base: T, override: DeepPartial<T>): T {
  if (Array.isArray(base)) {
    return ((override as T | undefined) ?? base) as T;
  }

  if (!isPlainObject(base) || !isPlainObject(override)) {
    return ((override as T | undefined) ?? base) as T;
  }

  const merged = { ...base } as Record<string, unknown>;

  for (const [key, value] of Object.entries(override)) {
    if (value === undefined) {
      continue;
    }

    const baseValue = merged[key];
    merged[key] = isPlainObject(baseValue) && isPlainObject(value)
      ? mergeMessages(baseValue, value)
      : value;
  }

  return merged as T;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
