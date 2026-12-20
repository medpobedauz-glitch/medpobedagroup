"use client";

import { useMemo, useState } from "react";
import { MapPin, RotateCcw, Search, Stethoscope } from "lucide-react";

import { HospitalCard } from "@/components/hospitals/hospital-card";
import { Input } from "@/components/ui/input";
import type { Hospital } from "@/lib/data/hospitals";
import { useLocale } from "@/lib/i18n/provider";

const ALL = "All";

const labels = {
  en: {
    heading: "Filter hospitals by state & department",
    subheading: "Choose a state in India and the department you need — we will show only the hospitals that match.",
    search: "Search hospital, treatment, disease, department, city, or state",
    state: "State",
    allStates: "All states",
    department: "Department / Specialty",
    allDepartments: "All departments",
    city: "City",
    allCities: "All cities",
    treatment: "Treatment",
    allTreatments: "All treatments",
    group: "Hospital Group",
    allGroups: "All groups",
    international: "International Patients",
    clear: "Clear all filters",
    found: (count: number) => `${count} hospital${count === 1 ? "" : "s"} found`,
    empty: "No hospitals match these filters. Try another state or department, or clear the filters.",
  },
  ru: {
    heading: "Фильтр больниц по штату и отделению",
    subheading: "Выберите штат в Индии и нужное отделение — мы покажем только подходящие больницы.",
    search: "Поиск больницы, лечения, заболевания, отделения, города или штата",
    state: "Штат",
    allStates: "Все штаты",
    department: "Отделение / Специальность",
    allDepartments: "Все отделения",
    city: "Город",
    allCities: "Все города",
    treatment: "Лечение",
    allTreatments: "Все виды лечения",
    group: "Группа больниц",
    allGroups: "Все группы",
    international: "Иностранные пациенты",
    clear: "Сбросить все фильтры",
    found: (count: number) => `Найдено больниц: ${count}`,
    empty: "По этим фильтрам больниц не найдено. Попробуйте другой штат или отделение, либо сбросьте фильтры.",
  },
  uz: {
    heading: "Shifoxonalarni shtat va bo'lim bo'yicha saralash",
    subheading: "Hindistondagi shtatni va kerakli bo'limni tanlang — faqat mos shifoxonalarni ko'rsatamiz.",
    search: "Shifoxona, davolash, kasallik, bo'lim, shahar yoki shtat bo'yicha qidirish",
    state: "Shtat",
    allStates: "Barcha shtatlar",
    department: "Bo'lim / Mutaxassislik",
    allDepartments: "Barcha bo'limlar",
    city: "Shahar",
    allCities: "Barcha shaharlar",
    treatment: "Davolash",
    allTreatments: "Barcha davolashlar",
    group: "Shifoxonalar guruhi",
    allGroups: "Barcha guruhlar",
    international: "Xalqaro bemorlar",
    clear: "Barcha filtrlarni tozalash",
    found: (count: number) => `${count} ta shifoxona topildi`,
    empty: "Bu filtrlar bo'yicha shifoxona topilmadi. Boshqa shtat yoki bo'limni tanlang, yoki filtrlarni tozalang.",
  },
} as const;

type LabelLocale = keyof typeof labels;

export function HospitalDirectory({ hospitals }: { hospitals: Hospital[] }) {
  const locale = useLocale();
  const t = labels[(locale === "ru" || locale === "kk" || locale === "ky" || locale === "tg" || locale === "tk"
    ? "ru"
    : locale === "uz"
      ? "uz"
      : "en") as LabelLocale];

  const [query, setQuery] = useState("");
  const [city, setCity] = useState(ALL);
  const [state, setState] = useState(ALL);
  const [department, setDepartment] = useState(ALL);
  const [treatment, setTreatment] = useState(ALL);
  const [group, setGroup] = useState(ALL);
  const [international, setInternational] = useState(false);

  const options = useMemo(() => {
    const countBy = (values: string[]) =>
      values.reduce<Record<string, number>>((acc, value) => {
        acc[value] = (acc[value] ?? 0) + 1;
        return acc;
      }, {});
    return {
      states: [...new Set(hospitals.map((item) => item.state))].sort(),
      stateCounts: countBy(hospitals.map((item) => item.state)),
      departments: [...new Set(hospitals.flatMap((item) => item.specialties))].sort(),
      departmentCounts: countBy(hospitals.flatMap((item) => item.specialties)),
      treatments: [...new Set(hospitals.flatMap((item) => item.treatments))].sort(),
      groups: [...new Set(hospitals.map((item) => item.hospitalGroup))].sort(),
    };
  }, [hospitals]);

  // City options follow the selected state, so patients never pick an impossible pair.
  const cities = useMemo(
    () =>
      [
        ...new Set(
          hospitals
            .filter((item) => state === ALL || item.state === state)
            .map((item) => item.city),
        ),
      ].sort(),
    [hospitals, state],
  );

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return hospitals.filter((hospital) => {
      const searchable = [
        hospital.name,
        hospital.city,
        hospital.state,
        hospital.hospitalGroup,
        ...hospital.specialties,
        ...hospital.treatments,
        ...hospital.diseases,
      ].join(" ").toLowerCase();
      return (
        (!normalizedQuery || searchable.includes(normalizedQuery)) &&
        (city === ALL || hospital.city === city) &&
        (state === ALL || hospital.state === state) &&
        (department === ALL || hospital.specialties.includes(department as never)) &&
        (treatment === ALL || hospital.treatments.includes(treatment as never)) &&
        (group === ALL || hospital.hospitalGroup === group) &&
        (!international || hospital.internationalPatients)
      );
    });
  }, [city, department, group, hospitals, international, query, state, treatment]);

  const hasActiveFilters =
    query.trim() !== "" ||
    city !== ALL ||
    state !== ALL ||
    department !== ALL ||
    treatment !== ALL ||
    group !== ALL ||
    international;

  const clearFilters = () => {
    setQuery("");
    setCity(ALL);
    setState(ALL);
    setDepartment(ALL);
    setTreatment(ALL);
    setGroup(ALL);
    setInternational(false);
  };

  const selectState = (value: string) => {
    setState(value);
    setCity(ALL);
  };

  return (
    <div>
      <div className="section-frame-soft p-5 sm:p-6">
        <h2 className="text-xl font-semibold text-slate-950 sm:text-2xl">{t.heading}</h2>
        <p className="mt-1 text-sm text-slate-600">{t.subheading}</p>

        <label htmlFor="hospital-search" className="sr-only">{t.search}</label>
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <Input
            id="hospital-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.search}
            className="h-14 pl-12"
          />
        </div>

        <div className="mt-5">
          <p className="flex items-center gap-1.5 text-sm font-medium text-slate-800">
            <MapPin className="h-4 w-4 text-emerald-600" aria-hidden="true" />
            {t.state}
          </p>
          <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={t.state}>
            <StateChip
              label={`${t.allStates} (${hospitals.length})`}
              active={state === ALL}
              onClick={() => selectState(ALL)}
            />
            {options.states.map((option) => (
              <StateChip
                key={option}
                label={`${option} (${options.stateCounts[option] ?? 0})`}
                active={state === option}
                onClick={() => selectState(option)}
              />
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <Filter
            label={t.department}
            icon={<Stethoscope className="h-4 w-4 text-emerald-600" aria-hidden="true" />}
            value={department}
            allLabel={t.allDepartments}
            options={options.departments.map((option) => ({
              value: option,
              label: `${option} (${options.departmentCounts[option] ?? 0})`,
            }))}
            onChange={setDepartment}
          />
          <Filter
            label={t.city}
            value={city}
            allLabel={t.allCities}
            options={cities.map((option) => ({ value: option, label: option }))}
            onChange={setCity}
          />
          <Filter
            label={t.treatment}
            value={treatment}
            allLabel={t.allTreatments}
            options={options.treatments.map((option) => ({ value: option, label: option }))}
            onChange={setTreatment}
          />
          <Filter
            label={t.group}
            value={group}
            allLabel={t.allGroups}
            options={options.groups.map((option) => ({ value: option, label: option }))}
            onChange={setGroup}
          />
          <div>
            <span className="mb-1.5 block text-sm font-medium text-slate-800" aria-hidden="true">
              &nbsp;
            </span>
            <label className="flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700">
              <input type="checkbox" checked={international} onChange={(event) => setInternational(event.target.checked)} />
              {t.international}
            </label>
          </div>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 transition hover:border-emerald-600 hover:text-emerald-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t.clear}
          </button>
        )}
      </div>

      <p className="mt-6 text-sm text-slate-600" aria-live="polite">{t.found(results.length)}</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((hospital) => <HospitalCard key={hospital.id} hospital={hospital} />)}
      </div>
      {results.length === 0 && (
        <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-white p-8 text-center text-slate-600">
          <p>{t.empty}</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-sm font-medium text-slate-800 transition hover:border-emerald-600 hover:text-emerald-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t.clear}
          </button>
        </div>
      )}
    </div>
  );
}

function StateChip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        active
          ? "min-h-11 rounded-full border border-emerald-700 bg-emerald-700 px-4 text-sm font-medium text-white transition"
          : "min-h-11 rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700"
      }
    >
      {label}
    </button>
  );
}

function Filter({
  label,
  icon,
  value,
  allLabel,
  options,
  onChange,
}: {
  label: string;
  icon?: React.ReactNode;
  value: string;
  allLabel: string;
  options: Array<{ value: string; label: string }>;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-slate-800">
        {icon}
        {label}
      </span>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700"
      >
        <option value={ALL}>{allLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}
