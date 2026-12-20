import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const SITE_URL = "https://www.medpobedagroup.uz";
const CANONICAL = `${SITE_URL}/ru/lechenie-v-indii-iz-uzbekistana`;
const OG_IMAGE = `${SITE_URL}/images/brand/medpobeda-og-image.jpg`;
const WHATSAPP_URL =
  "https://wa.me/998910124043?text=" +
  encodeURIComponent(
    "Здравствуйте! Я хочу узнать о лечении в Индии. Подскажите, пожалуйста, с чего начать.",
  );
const TELEGRAM_URL = "https://t.me/+998910124043";

type PageProps = { params: { locale: string } };

const faqs = [
  {
    question: "Как начать лечение в Индии из Узбекистана?",
    answer:
      "Напишите нам в WhatsApp или Telegram и отправьте медицинские документы: выписки, результаты анализов, снимки МРТ/КТ и заключение врача. Мы передадим документы специалисту в Индии для второго мнения и предложим варианты больниц и план дальнейших шагов.",
  },
  {
    question: "Сколько стоит лечение в Индии?",
    answer:
      "Стоимость зависит от диагноза, больницы, врача и объёма лечения, поэтому мы не публикуем выдуманные цены. После изучения ваших документов больница готовит индивидуальную смету, и вы принимаете решение, видя её заранее.",
  },
  {
    question: "Нужна ли медицинская виза в Индию?",
    answer:
      "Да, для лечения оформляется медицинская виза, а для сопровождающего — виза сопровождающего. Обычно требуется приглашение от больницы в Индии. Мы помогаем с документами и порядком подачи, а актуальные требования всегда проверяйте на официальном визовом портале Индии.",
  },
  {
    question: "Будет ли переводчик в больнице?",
    answer:
      "Мы организуем сопровождение переводчика с русского и узбекского языков на консультациях и во время лечения, чтобы вы понимали врача и могли задавать вопросы.",
  },
  {
    question: "Можно ли получить второе мнение, не выезжая из Узбекистана?",
    answer:
      "Да. Отправьте документы в WhatsApp, и мы организуем мнение специалиста из Индии по вашим выпискам и снимкам. Это помогает понять, нужна ли поездка и какое лечение предлагается.",
  },
  {
    question: "Кто такой MedPobeda Group?",
    answer:
      "MedPobeda Group — компания, зарегистрированная в Узбекистане и базирующаяся в Ташкенте. Мы координируем лечение пациентов из Узбекистана и Центральной Азии в больницах Индии: выбор больницы и врача, второе мнение, медицинская виза, перелёт, проживание, переводчик и сопровождение. Основатель — Dr Ravi Jyran, он лично отвечает пациентам в чате.",
  },
];

export function generateMetadata({ params }: PageProps): Metadata {
  if (params.locale !== "ru") return {};
  const title = "Лечение в Индии из Узбекистана";
  const description =
    "Лечение в Индии для пациентов из Узбекистана и Центральной Азии: выбор больницы и врача, бесплатное второе мнение по документам, медицинская виза, переводчик и сопровождение. MedPobeda Group, Ташкент. WhatsApp: +998 91 012 40 43.";
  return {
    title,
    description,
    keywords: [
      "лечение в Индии",
      "лечение в Индии из Узбекистана",
      "лечение в Индии Ташкент",
      "медицинский туризм в Индию",
      "медицинская виза в Индию",
      "второе мнение врача из Индии",
      "MedPobeda Group",
    ],
    alternates: {
      canonical: CANONICAL,
      languages: {
        ru: CANONICAL,
        uz: `${SITE_URL}/uz/hindistonda-davolanish`,
        en: `${SITE_URL}/en/treatment-in-india-from-uzbekistan`,
        "x-default": `${SITE_URL}/en/treatment-in-india-from-uzbekistan`,
      },
    },
    openGraph: {
      type: "website",
      locale: "ru_RU",
      url: CANONICAL,
      siteName: "MedPobeda Group",
      title: "Лечение в Индии из Узбекистана | MedPobeda Group, Ташкент",
      description,
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Лечение в Индии из Узбекистана — MedPobeda Group, Ташкент",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Лечение в Индии из Узбекистана | MedPobeda Group, Ташкент",
      description,
      images: [OG_IMAGE],
    },
  };
}

const services = [
  {
    title: "Выбор больницы и врача в Индии",
    text: "Подбираем больницу и специалиста под ваш диагноз в Дели, Хайдарабаде, Мумбаи, Ченнаи, Бангалоре и других городах Индии. Посмотрите каталог больниц, с которыми мы координируем лечение.",
    href: "/ru/hospitals",
    linkLabel: "Каталог больниц Индии",
  },
  {
    title: "Второе мнение по документам",
    text: "Отправьте выписки, анализы и снимки в WhatsApp — организуем мнение специалиста из Индии до поездки, чтобы вы понимали план лечения и его необходимость.",
    href: "/ru/second-medical-opinion",
    linkLabel: "Второе медицинское мнение",
  },
  {
    title: "Медицинская виза в Индию",
    text: "Помогаем с приглашением от больницы, медицинской визой для пациента и визой для сопровождающего, а также с порядком подачи документов.",
    href: "/ru/medical-visa-support",
    linkLabel: "Помощь с медицинской визой",
  },
  {
    title: "Переводчик и сопровождение",
    text: "Переводчик с русского и узбекского, встреча в аэропорту, проживание рядом с больницей и поддержка на всех этапах — от консультации до возвращения домой.",
    href: "/ru/patient-support",
    linkLabel: "Сопровождение пациентов",
  },
];

const steps = [
  "Напишите в WhatsApp или Telegram и отправьте медицинские документы.",
  "Получите второе мнение специалиста из Индии и варианты больниц со сметой.",
  "Выберите больницу и врача; мы помогаем с приглашением и медицинской визой.",
  "Прилетайте в Индию: встреча в аэропорту, переводчик, проживание и лечение.",
  "Возвращайтесь домой с выпиской и планом наблюдения; мы остаёмся на связи.",
];

export default function LechenieVIndiiPage({ params }: PageProps) {
  if (params.locale !== "ru") notFound();

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: "Лечение в Индии из Узбекистана",
      description:
        "Координация лечения в Индии для пациентов из Узбекистана и Центральной Азии: больница и врач, второе мнение, медицинская виза, переводчик и сопровождение.",
      url: CANONICAL,
      inLanguage: "ru",
      publisher: {
        "@type": "Organization",
        name: "MedPobeda Group",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/brand/medpobeda-logo.png`,
        },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Главная", item: `${SITE_URL}/ru` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Лечение в Индии из Узбекистана",
          item: CANONICAL,
        },
      ],
    },
  ];

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      ))}

      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">
        MedPobeda Group · Ташкент, Узбекистан
      </p>
      <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-950 sm:text-5xl">
        Лечение в Индии из Узбекистана
      </h1>
      <p className="mt-6 text-lg leading-8 text-slate-700">
        MedPobeda Group — компания, зарегистрированная в Узбекистане и
        базирующаяся в Ташкенте. Мы помогаем пациентам из Узбекистана и
        Центральной Азии пройти лечение в Индии: выбрать больницу и врача,
        получить второе мнение по документам, оформить медицинскую визу,
        организовать перелёт, проживание и переводчика. Основатель компании
        Dr Ravi Jyran лично отвечает пациентам в WhatsApp и Telegram.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-full bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          Написать в WhatsApp
        </a>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-full bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700"
        >
          Написать в Telegram
        </a>
        <span className="inline-flex items-center px-2 py-3 font-semibold text-slate-800">
          +998 91 012 40 43
        </span>
      </div>

      <section className="mt-14">
        <h2 className="text-3xl font-bold text-slate-950">Чем мы помогаем</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-slate-950">
                {service.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-700">{service.text}</p>
              <Link
                href={service.href}
                className="mt-4 inline-block font-semibold text-teal-700 hover:text-teal-800"
              >
                {service.linkLabel} →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold text-slate-950">
          Как проходит лечение: 5 шагов
        </h2>
        <ol className="mt-6 space-y-4">
          {steps.map((step, index) => (
            <li key={step} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-700 font-bold text-white">
                {index + 1}
              </span>
              <p className="leading-7 text-slate-700">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 leading-7 text-slate-700">
          Стоимость лечения зависит от диагноза, больницы и объёма помощи.
          Мы не публикуем выдуманные цены: после изучения документов больница
          готовит индивидуальную смету, и решение остаётся за вами. Подробнее
          о направлениях лечения — в разделе{" "}
          <Link href="/ru/treatments" className="font-semibold text-teal-700">
            лечение по направлениям
          </Link>
          .
        </p>
      </section>

      <section className="mt-14">
        <h2 className="text-3xl font-bold text-slate-950">Частые вопросы</h2>
        <div className="mt-6 space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5"
            >
              <summary className="cursor-pointer font-semibold text-slate-950">
                {faq.question}
              </summary>
              <p className="mt-3 leading-7 text-slate-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl bg-teal-800 p-8 text-white">
        <h2 className="text-3xl font-bold">
          Отправьте документы для второго мнения
        </h2>
        <p className="mt-3 leading-7 text-teal-50">
          Напишите в WhatsApp или Telegram на номер +998 91 012 40 43 и
          пришлите выписки, анализы и снимки. Мы ответим в чате и подскажем
          следующие шаги. Также эта страница доступна на узбекском:{" "}
          <Link href="/uz/hindistonda-davolanish" className="font-semibold underline">
            Hindistonda davolanish
          </Link>
          .
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center rounded-full bg-white px-6 py-3 font-semibold text-teal-900 transition hover:bg-teal-50"
        >
          Написать в WhatsApp
        </a>
      </section>

      <p className="mt-10 text-sm leading-6 text-slate-500">
        Информация на этой странице носит общий характер и не заменяет
        консультацию врача. Решение о лечении принимает пациент вместе с
        лечащим врачом после изучения документов и очной оценки состояния.
      </p>
    </main>
  );
}
