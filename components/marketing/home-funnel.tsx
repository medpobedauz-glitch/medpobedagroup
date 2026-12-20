"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  HeartPulse,
  Languages,
  MapPin,
  MessageCircle,
  Plane,
  Send,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

import { submitContactInquiryAction } from "@/app/actions/inquiries";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { costGuideData } from "@/lib/data/cost-guide";
import { useLocale } from "@/lib/i18n";
import { localizePath } from "@/lib/i18n/config";
import { getTelegramUrl, getWhatsAppUrl } from "@/lib/site";

type HomeFunnelProps = {
  honeypotField: string;
  submittedType?: string;
  hasError?: boolean;
};

const copy = {
  en: {
    eyebrow: "Free second opinion",
    title: "Send your reports. We reply within 24 hours.",
    description:
      "Tell us about the diagnosis and we will coordinate a specialist opinion and an indicative estimate from hospitals in India — in your language, from our Tashkent team led by Dr Ravi Jyran.",
    replyNote: "First reply within 24 hours on working days. No payment needed for the first opinion.",
    orChat: "Prefer to chat? Message us directly:",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    formTitle: "Request a free opinion",
    name: "Your name",
    namePlaceholder: "Full name",
    country: "Country",
    countryPlaceholder: "Uzbekistan",
    phone: "Phone / WhatsApp",
    phonePlaceholder: "+998 ...",
    treatment: "Treatment / diagnosis",
    treatmentPlaceholder: "e.g. Heart surgery, brain tumour, knee replacement",
    message: "Your message",
    messagePlaceholder: "Patient age, diagnosis, what reports you have...",
    consent: "I agree that MedPobeda Group may contact me about this request.",
    submit: "Send request",
    success: "Thank you! Your request is received. We will reply within 24 hours on working days. For urgent cases, message us on WhatsApp or Telegram.",
    error: "Please check the form and try again, or message us on WhatsApp / Telegram.",
    trust: [
      { title: "Registered in Uzbekistan", text: "MedPobeda Group MCHJ, based in Tashkent" },
      { title: "7 languages", text: "Russian, Uzbek, Kazakh, Kyrgyz, Tajik, Turkmen, English" },
      { title: "Interpreter support", text: "Russian / Uzbek / English / Hindi during treatment" },
      { title: "Hospitals we coordinate with", text: "Leading hospitals across India, chosen case by case" },
    ],
    journeyEyebrow: "How it works",
    journeyTitle: "From first message to follow-up — 5 clear steps",
    journey: [
      { title: "Send reports", text: "Share diagnosis and reports on WhatsApp, Telegram or the form above." },
      { title: "Specialist opinion", text: "Indian specialists review your case and confirm if treatment is possible." },
      { title: "Estimate & hospital choice", text: "You receive an indicative estimate and hospital options to compare." },
      { title: "Visa & travel", text: "Medical visa invitation, tickets, airport pickup and accommodation support." },
      { title: "Treatment & follow-up", text: "Interpreter at the hospital and follow-up after you return home." },
    ],
    specialtiesEyebrow: "Specialties",
    specialtiesTitle: "Find hospitals by department",
    specialties: ["Cardiology", "Neurosurgery", "Oncology", "Orthopaedics", "Neurology", "Gastroenterology", "Pediatrics", "Urology"],
    viewHospitals: "View all hospitals with filters",
    countriesEyebrow: "Your country",
    countriesTitle: "Treatment in India from Central Asia",
    countries: [
      { name: "Uzbekistan", path: "/treatment-in-india-from-uzbekistan" },
      { name: "Kazakhstan", path: "/treatment-in-india-from-kazakhstan" },
      { name: "Kyrgyzstan", path: "/treatment-in-india-from-kyrgyzstan" },
      { name: "Tajikistan", path: "/treatment-in-india-from-tajikistan" },
    ],
    costEyebrow: "Treatment costs",
    costTitle: "Indicative cost ranges in India",
    costNote:
      "Indicative ranges only. The final estimate depends on the patient's condition and is confirmed after the hospital reviews the reports. No price is guaranteed before that review.",
    costCta: "Open full cost guide",
  },
  ru: {
    eyebrow: "Бесплатное второе мнение",
    title: "Отправьте документы — ответим в течение 24 часов.",
    description:
      "Расскажите о диагнозе, и мы организуем мнение специалиста и предварительную оценку стоимости в больницах Индии — на вашем языке, из нашей команды в Ташкенте под руководством доктора Рави Джирана.",
    replyNote: "Первый ответ в течение 24 часов в рабочие дни. Первое мнение — бесплатно.",
    orChat: "Удобнее в чате? Напишите нам напрямую:",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    formTitle: "Запросить бесплатное мнение",
    name: "Ваше имя",
    namePlaceholder: "Полное имя",
    country: "Страна",
    countryPlaceholder: "Узбекистан",
    phone: "Телефон / WhatsApp",
    phonePlaceholder: "+998 ...",
    treatment: "Лечение / диагноз",
    treatmentPlaceholder: "Например: операция на сердце, опухоль мозга, замена сустава",
    message: "Ваше сообщение",
    messagePlaceholder: "Возраст пациента, диагноз, какие документы есть...",
    consent: "Я согласен, что MedPobeda Group свяжется со мной по этому запросу.",
    submit: "Отправить запрос",
    success: "Спасибо! Запрос получен. Ответим в течение 24 часов в рабочие дни. В срочных случаях напишите нам в WhatsApp или Telegram.",
    error: "Проверьте форму и попробуйте ещё раз или напишите нам в WhatsApp / Telegram.",
    trust: [
      { title: "Зарегистрированы в Узбекистане", text: "MedPobeda Group MCHJ, офис в Ташкенте" },
      { title: "7 языков", text: "Русский, узбекский, казахский, кыргызский, таджикский, туркменский, английский" },
      { title: "Переводчик", text: "Русский / узбекский / английский / хинди во время лечения" },
      { title: "Больницы, с которыми координируем", text: "Ведущие больницы Индии, подбор под каждый случай" },
    ],
    journeyEyebrow: "Как это работает",
    journeyTitle: "От первого сообщения до наблюдения после лечения — 5 шагов",
    journey: [
      { title: "Отправьте документы", text: "Диагноз и выписки — в WhatsApp, Telegram или через форму выше." },
      { title: "Мнение специалиста", text: "Индийские специалисты изучают случай и подтверждают возможность лечения." },
      { title: "Оценка и выбор больницы", text: "Вы получаете предварительную стоимость и варианты больниц для сравнения." },
      { title: "Виза и поездка", text: "Приглашение на медицинскую визу, билеты, встреча в аэропорту, проживание." },
      { title: "Лечение и наблюдение", text: "Переводчик в больнице и сопровождение после возвращения домой." },
    ],
    specialtiesEyebrow: "Специальности",
    specialtiesTitle: "Найдите больницу по отделению",
    specialties: ["Кардиология", "Нейрохирургия", "Онкология", "Ортопедия", "Неврология", "Гастроэнтерология", "Педиатрия", "Урология"],
    viewHospitals: "Все больницы с фильтрами",
    countriesEyebrow: "Ваша страна",
    countriesTitle: "Лечение в Индии из Центральной Азии",
    countries: [
      { name: "Узбекистан", path: "/treatment-in-india-from-uzbekistan" },
      { name: "Казахстан", path: "/treatment-in-india-from-kazakhstan" },
      { name: "Кыргызстан", path: "/treatment-in-india-from-kyrgyzstan" },
      { name: "Таджикистан", path: "/treatment-in-india-from-tajikistan" },
    ],
    costEyebrow: "Стоимость лечения",
    costTitle: "Ориентировочные цены в Индии",
    costNote:
      "Только ориентировочные диапазоны. Итоговая оценка зависит от состояния пациента и подтверждается после изучения документов больницей. Цена до этого не гарантируется.",
    costCta: "Открыть полный гид по ценам",
  },
  uz: {
    eyebrow: "Bepul ikkinchi fikr",
    title: "Hujjatlaringizni yuboring — 24 soat ichida javob beramiz.",
    description:
      "Tashxis haqida yozing, biz Hindiston shifoxonalaridan mutaxassis fikri va taxminiy narxni tashkil qilamiz — sizning tilingizda, Toshkentdagi jamoamizdan, doktor Ravi Jyran rahbarligida.",
    replyNote: "Ish kunlari birinchi javob 24 soat ichida. Birinchi fikr bepul.",
    orChat: "Chat qulayroqmi? Bizga to'g'ridan-to'g'ri yozing:",
    whatsapp: "WhatsApp",
    telegram: "Telegram",
    formTitle: "Bepul fikr so'rash",
    name: "Ismingiz",
    namePlaceholder: "To'liq ism",
    country: "Mamlakat",
    countryPlaceholder: "O'zbekiston",
    phone: "Telefon / WhatsApp",
    phonePlaceholder: "+998 ...",
    treatment: "Davolanish / tashxis",
    treatmentPlaceholder: "Masalan: yurak operatsiyasi, miya o'smasi, bo'g'im almashtirish",
    message: "Xabaringiz",
    messagePlaceholder: "Bemor yoshi, tashxis, qanday hujjatlar bor...",
    consent: "MedPobeda Group ushbu so'rov bo'yicha men bilan bog'lanishiga roziman.",
    submit: "So'rov yuborish",
    success: "Rahmat! So'rovingiz qabul qilindi. Ish kunlari 24 soat ichida javob beramiz. Shoshilinch holatda WhatsApp yoki Telegramda yozing.",
    error: "Formani tekshirib qayta urinib ko'ring yoki WhatsApp / Telegramda yozing.",
    trust: [
      { title: "O'zbekistonda ro'yxatdan o'tgan", text: "MedPobeda Group MCHJ, Toshkentda joylashgan" },
      { title: "7 til", text: "Rus, o'zbek, qozoq, qirg'iz, tojik, turkman, ingliz" },
      { title: "Tarjimon yordami", text: "Davolanish paytida rus / o'zbek / ingliz / hindi" },
      { title: "Hamkorlik qiladigan shifoxonalar", text: "Hindistonning yetakchi shifoxonalari, har bir holatga qarab tanlanadi" },
    ],
    journeyEyebrow: "Qanday ishlaydi",
    journeyTitle: "Birinchi xabardan keyingi kuzatuvgacha — 5 aniq qadam",
    journey: [
      { title: "Hujjatlarni yuboring", text: "Tashxis va xulosalarni WhatsApp, Telegram yoki yuqoridagi forma orqali yuboring." },
      { title: "Mutaxassis fikri", text: "Hindiston mutaxassislari holatni o'rganib, davolanish mumkinligini tasdiqlaydi." },
      { title: "Narx va shifoxona tanlovi", text: "Taxminiy narx va solishtirish uchun shifoxona variantlarini olasiz." },
      { title: "Viza va safar", text: "Tibbiy viza taklifnomasi, chiptalar, aeroportda kutib olish, turar joy." },
      { title: "Davolanish va kuzatuv", text: "Shifoxonada tarjimon va uyga qaytgandan keyin kuzatuv." },
    ],
    specialtiesEyebrow: "Mutaxassisliklar",
    specialtiesTitle: "Bo'lim bo'yicha shifoxona toping",
    specialties: ["Kardiologiya", "Neyroxirurgiya", "Onkologiya", "Ortopediya", "Nevrologiya", "Gastroenterologiya", "Pediatriya", "Urologiya"],
    viewHospitals: "Filtrlar bilan barcha shifoxonalar",
    countriesEyebrow: "Sizning mamlakatingiz",
    countriesTitle: "Markaziy Osiyodan Hindistonda davolanish",
    countries: [
      { name: "O'zbekiston", path: "/treatment-in-india-from-uzbekistan" },
      { name: "Qozog'iston", path: "/treatment-in-india-from-kazakhstan" },
      { name: "Qirg'iziston", path: "/treatment-in-india-from-kyrgyzstan" },
      { name: "Tojikiston", path: "/treatment-in-india-from-tajikistan" },
    ],
    costEyebrow: "Davolanish narxi",
    costTitle: "Hindistonda taxminiy narxlar",
    costNote:
      "Faqat taxminiy diapazonlar. Yakuniy narx bemor holatiga bog'liq va shifoxona hujjatlarni o'rganganidan keyin tasdiqlanadi. Ungacha narx kafolatlanmaydi.",
    costCta: "To'liq narx qo'llanmasini ochish",
  },
} as const;

const trustIcons = [ShieldCheck, Languages, MessageCircle, Building2] as const;
const journeyIcons = [FileSearch, Stethoscope, ClipboardList, Plane, CheckCircle2] as const;

export function HomeFunnel({ honeypotField, submittedType, hasError = false }: HomeFunnelProps) {
  const locale = useLocale();
  const pathname = usePathname() || localizePath("/", locale);
  const t = copy[locale as keyof typeof copy] ?? copy.ru;
  const submitted = submittedType === "international_patient";
  const costTeaser = costGuideData.filter((item) => item.popular).slice(0, 4);

  return (
    <>
      <section id="get-opinion" className="section-shell-compact scroll-mt-24 pt-2">
        <div className="container-wide">
          <div className="relative overflow-hidden rounded-[2.2rem] bg-[linear-gradient(135deg,#071B3A_0%,#0B2A5B_55%,#1D4ED8_130%)] px-4 py-8 text-white shadow-[0_32px_90px_rgba(7,27,58,0.28)] sm:px-8 sm:py-10 lg:px-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hospitals/medanta-gurugram.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/2 object-cover opacity-25 lg:block"
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,27,58,0.96)_0%,rgba(7,27,58,0.82)_55%,rgba(7,27,58,0.35)_100%)]" />
            <div className="relative grid items-start gap-10 lg:grid-cols-[1fr_0.9fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-sky-200">
                  <HeartPulse className="h-4 w-4" />
                  {t.eyebrow}
                </span>
                <h2 className="mt-6 max-w-xl text-balance font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[2.9rem]">
                  {t.title}
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-sky-100/90">{t.description}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-4 py-2 text-sm font-semibold text-emerald-200">
                  <CheckCircle2 className="h-4 w-4" />
                  {t.replyNote}
                </p>
                <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">{t.orChat}</p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#22C55E] px-7 text-base font-bold text-white shadow-[0_18px_40px_rgba(34,197,94,0.35)] transition hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-5 w-5" />
                    {t.whatsapp} · +998 91 012 40 43
                  </a>
                  <a
                    href={getTelegramUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#229ED9] px-7 text-base font-bold text-white shadow-[0_18px_40px_rgba(34,158,217,0.35)] transition hover:-translate-y-0.5"
                  >
                    <Send className="h-5 w-5" />
                    {t.telegram}
                  </a>
                </div>
              </div>

              <div className="rounded-[1.8rem] bg-white p-5 text-slate-900 shadow-[0_28px_70px_rgba(0,0,0,0.28)] sm:p-7">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-[#0B1F4D]">{t.formTitle}</h3>
                {submitted ? (
                  <p className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm font-medium leading-7 text-emerald-900">
                    {t.success}
                  </p>
                ) : null}
                {hasError ? (
                  <p className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-4 text-sm font-medium leading-7 text-red-900">
                    {t.error}
                  </p>
                ) : null}
                <form action={submitContactInquiryAction} className="mt-5 grid gap-4">
                  <input type="hidden" name={honeypotField} tabIndex={-1} autoComplete="off" />
                  <input type="hidden" name="redirectPath" value={pathname} />
                  <input type="hidden" name="inquiryType" value="INTERNATIONAL_PATIENT" />
                  <input type="hidden" name="preferredCountry" value="India" />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="field-shell">
                      <span>{t.name}</span>
                      <Input name="name" placeholder={t.namePlaceholder} required autoComplete="name" />
                    </label>
                    <label className="field-shell">
                      <span>{t.country}</span>
                      <Input name="country" placeholder={t.countryPlaceholder} required autoComplete="country-name" />
                    </label>
                    <label className="field-shell">
                      <span>{t.phone}</span>
                      <Input name="phone" type="tel" placeholder={t.phonePlaceholder} required autoComplete="tel" />
                    </label>
                    <label className="field-shell">
                      <span>{t.treatment}</span>
                      <Input name="collaborationInterest" placeholder={t.treatmentPlaceholder} required />
                    </label>
                  </div>
                  <label className="field-shell">
                    <span>{t.message}</span>
                    <Textarea name="message" placeholder={t.messagePlaceholder} required rows={3} />
                  </label>
                  <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                    <input
                      type="checkbox"
                      name="consentAccepted"
                      value="true"
                      required
                      className="mt-1 h-4 w-4 shrink-0 accent-[#1D4ED8]"
                    />
                    <span>{t.consent}</span>
                  </label>
                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#0B1F4D,#1D4ED8)] px-7 text-base font-bold text-white shadow-[0_18px_40px_rgba(29,78,216,0.3)] transition hover:-translate-y-0.5"
                  >
                    {t.submit}
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {t.trust.map((item, index) => {
              const Icon = trustIcons[index];
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-[1.5rem] border border-[#D6E8FF] bg-white p-5 shadow-[0_16px_44px_rgba(7,27,58,0.06)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0B1F4D,#1D4ED8,#38BDF8)] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-[#0B1F4D]">{item.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-[#475569]">{item.text}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell-compact pt-4">
        <div className="container-wide">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-[#1D4ED8]">{t.journeyEyebrow}</p>
          <h2 className="mx-auto mt-3 max-w-3xl text-center font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B1F4D] sm:text-4xl">
            {t.journeyTitle}
          </h2>
          <div className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.journey.map((step, index) => {
              const Icon = journeyIcons[index];
              return (
                <div
                  key={step.title}
                  className="relative rounded-[1.6rem] border border-[#D6E8FF] bg-white p-5 shadow-[0_16px_44px_rgba(7,27,58,0.06)]"
                >
                  <span className="absolute right-4 top-4 font-display text-4xl font-bold text-sky-100">{index + 1}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#0B1F4D,#1D4ED8,#38BDF8)] text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#0B1F4D]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-shell-compact pt-4">
        <div className="container-wide grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-[#D6E8FF] bg-white p-6 shadow-[0_20px_60px_rgba(7,27,58,0.07)] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#1D4ED8]">{t.specialtiesEyebrow}</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-[#0B1F4D] sm:text-3xl">
              {t.specialtiesTitle}
            </h2>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {t.specialties.map((name) => (
                <Link
                  key={name}
                  href={localizePath("/hospitals", locale)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sky-100 bg-sky-50 px-4 py-2 text-sm font-semibold text-[#0B1F4D] transition hover:border-sky-300 hover:bg-sky-100"
                >
                  <Stethoscope className="h-4 w-4 text-[#1D4ED8]" />
                  {name}
                </Link>
              ))}
            </div>
            <Link
              href={localizePath("/hospitals", locale)}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#1D4ED8] transition hover:gap-3"
            >
              {t.viewHospitals}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-[2rem] border border-[#D6E8FF] bg-white p-6 shadow-[0_20px_60px_rgba(7,27,58,0.07)] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#1D4ED8]">{t.countriesEyebrow}</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-[#0B1F4D] sm:text-3xl">
              {t.countriesTitle}
            </h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {t.countries.map((country) => (
                <Link
                  key={country.path}
                  href={localizePath(country.path, locale)}
                  className="flex min-h-[56px] items-center justify-between gap-3 rounded-2xl border border-sky-100 bg-[linear-gradient(135deg,#F8FBFF,#EFF6FF)] px-4 py-3 text-base font-bold text-[#0B1F4D] transition hover:border-sky-300"
                >
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#1D4ED8]" />
                    {country.name}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#1D4ED8]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell-compact pt-4">
        <div className="container-wide">
          <div className="rounded-[2rem] border border-[#D6E8FF] bg-[linear-gradient(180deg,#F8FBFF,#FFFFFF)] p-6 shadow-[0_20px_60px_rgba(7,27,58,0.07)] sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#1D4ED8]">{t.costEyebrow}</p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-[#0B1F4D] sm:text-3xl">
                  {t.costTitle}
                </h2>
              </div>
              <Link
                href={localizePath("/cost-guide", locale)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0B1F4D] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
              >
                {t.costCta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {costTeaser.map((item) => (
                <div key={item.treatment} className="rounded-[1.4rem] border border-sky-100 bg-white p-5">
                  <BadgeCheck className="h-5 w-5 text-[#1D4ED8]" />
                  <h3 className="mt-3 text-base font-bold text-[#0B1F4D]">{item.treatment}</h3>
                  <p className="mt-2 font-display text-xl font-bold text-[#1D4ED8]">{item.costRangeUSD}</p>
                  <p className="mt-1 text-sm text-[#475569]">{item.duration}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-[#475569]">{t.costNote}</p>
          </div>
        </div>
      </section>
    </>
  );
}
