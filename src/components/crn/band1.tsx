"use client";

import { useState } from "react";
import {
  IconAlert,
  IconChevron,
  IconClock,
  IconExternal,
  IconMapPin,
  IconPhone,
  IconSearch,
  IconShield,
  ICONS,
} from "./icons";
import type { CrnContent } from "./content";
import type { Lang, T } from "./types";

const minutesAgo = (iso: string) => {
  try {
    return Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  } catch {
    return 12;
  }
};

type Band1Props = {
  lang: Lang;
  t: T;
  content: CrnContent;
  prelaunch: boolean;
};

export function Band1({ lang, t, content, prelaunch }: Band1Props) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string | null>(null);
  const isAr = lang === "ar";
  const b1 = content.band1;
  const live = content.ui.liveness;
  const meta = content.meta;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[CRN search]", { query, lang });
    alert(t({ en: "Search backend not connected yet.", ar: "لم يتمّ ربط محرّك البحث بعد." }));
  };

  const pickCategory = (id: string) => {
    setActive(id);
    console.log("[CRN category]", { id, lang });
  };

  const updated = minutesAgo(meta.lastUpdatedISO);

  return (
    <section
      id="help"
      data-screen-label="Band 1 — Find help"
      className="relative bg-ink-50 border-b border-ink-300/60"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06]">
        <svg className="absolute -top-20 -end-20 w-[520px] h-[520px]" viewBox="0 0 520 520" fill="none" stroke="#2d4369" strokeWidth="1">
          {Array.from({ length: 7 }).map((_, i) => (
            <circle key={i} cx="260" cy="260" r={40 + i * 36} />
          ))}
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            const x = 260 + Math.cos(a) * 240;
            const y = 260 + Math.sin(a) * 240;
            return <line key={`l${i}`} x1="260" y1="260" x2={x} y2={y} />;
          })}
        </svg>
      </div>

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 md:pt-16 md:pb-20">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-ink-600">
          <span className="inline-flex items-center gap-2">
            <span className={"inline-block w-2 h-2 rounded-full crn-pulse " + (prelaunch ? "bg-ink-500" : "bg-green-700")} />
            <span className="font-medium text-ink-800">
              {prelaunch ? t(live.prelaunch) : t(live.live)}
            </span>
          </span>
          <span className="hidden sm:inline text-ink-300">·</span>
          <span><span className="font-medium text-ink-800 tabular-nums">{meta.serviceCount}</span> {t(live.services)}</span>
          <span className="text-ink-300">·</span>
          <span><span className="font-medium text-ink-800 tabular-nums">{meta.organizationCount}</span> {t(live.orgs)}</span>
          <span className="text-ink-300">·</span>
          <span><span className="font-medium text-ink-800 tabular-nums">{meta.governorates}</span> {t(live.govs)}</span>
          <span className="hidden sm:inline text-ink-300">·</span>
          <span className="inline-flex items-center gap-1.5">
            <IconClock size={14} className="text-ink-500" />
            {t(live.updated)} <span className="font-medium text-ink-800 tabular-nums">{updated}</span> {t(live.minutesAgo)}
          </span>
        </div>

        <div className="mt-7 md:mt-10">
          <div className="text-[13px] uppercase tracking-[0.14em] text-blue-700 font-medium">
            {t(b1.eyebrow)}
          </div>

          <h1 dir="rtl" lang="ar" className="ar mt-3 text-[40px] sm:text-[56px] md:text-[68px] leading-[1.05] font-bold text-ink-900">
            {b1.headline.ar}
          </h1>
          <h2 lang="en" className="mt-2 text-[20px] sm:text-[24px] md:text-[28px] font-light text-ink-600">
            {b1.headline.en}
          </h2>

          <p
            className={"mt-5 max-w-[62ch] text-[16px] sm:text-[17px] text-ink-800 " + (isAr ? "ar" : "")}
            dir={isAr ? "rtl" : "ltr"}
          >
            {t(b1.subhead)}
          </p>
        </div>

        <form onSubmit={submit} className="mt-7 md:mt-9" role="search" aria-label={t({ en: "Find help", ar: "اطلب مساعدة" })}>
          <div className={"flex flex-col sm:flex-row gap-2.5 sm:gap-3 " + (isAr ? "sm:flex-row-reverse" : "")}>
            <label className="sr-only" htmlFor="crn-search">{t(b1.searchPlaceholder)}</label>
            <div className="relative flex-1">
              <span className={"absolute top-1/2 -translate-y-1/2 text-ink-500 " + (isAr ? "right-4" : "left-4")}>
                <IconSearch size={20} />
              </span>
              <input
                id="crn-search"
                type="search"
                inputMode="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(b1.searchPlaceholder)}
                dir={isAr ? "rtl" : "ltr"}
                className={
                  "w-full h-14 sm:h-16 rounded-btn bg-white border border-ink-300 hover:border-blue-200 focus:border-blue-700 text-[17px] sm:text-[18px] " +
                  (isAr ? "pr-12 pl-4 text-right ar" : "pl-12 pr-4")
                }
              />
            </div>
            <div className="flex gap-2.5 sm:gap-3">
              <button
                type="submit"
                className={"h-14 sm:h-16 px-6 sm:px-7 rounded-btn bg-blue-900 text-white font-medium text-[16px] hover:bg-blue-700 transition-colors min-w-[120px] " + (isAr ? "ar" : "")}
              >
                {t(b1.searchSubmit)}
              </button>
              <button
                type="button"
                onClick={() => alert(t({ en: "Geolocation not connected yet.", ar: "تحديد الموقع غير مفعّل بعد." }))}
                className={"h-14 sm:h-16 px-4 sm:px-5 rounded-btn bg-white border border-ink-300 hover:border-blue-200 text-ink-800 font-medium text-[15px] inline-flex items-center gap-2 " + (isAr ? "ar" : "")}
              >
                <IconMapPin size={18} className="text-blue-700" />
                {t(b1.nearMe)}
              </button>
            </div>
          </div>
        </form>

        <div className="mt-8 md:mt-10">
          <div className={"text-[13px] uppercase tracking-[0.12em] text-ink-500 mb-4 " + (isAr ? "ar text-right" : "")}>
            {t(b1.categoriesLabel)}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-2.5 sm:gap-3">
            {b1.categories.map((c) => {
              const Ico = ICONS[c.Icon];
              const isActive = active === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => pickCategory(c.id)}
                  className={
                    "crn-card group text-start p-4 sm:p-5 bg-white border rounded-btn flex items-center gap-3 sm:gap-4 min-h-[72px] sm:min-h-[88px] " +
                    (isActive ? "border-blue-700 ring-2 ring-blue-200" : "border-ink-300")
                  }
                  aria-pressed={isActive}
                >
                  <span className="flex-none w-11 h-11 sm:w-12 sm:h-12 rounded-btn bg-blue-200/40 text-blue-900 inline-flex items-center justify-center group-hover:bg-blue-200/70 transition-colors">
                    <Ico size={22} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span dir="rtl" lang="ar" className="ar block text-[18px] sm:text-[19px] font-medium text-ink-900 leading-tight">{c.ar}</span>
                    <span className="block text-[13px] text-ink-600 mt-0.5">{c.en}</span>
                  </span>
                  <IconChevron size={16} className={"flex-none text-ink-500 group-hover:text-blue-700 " + (isAr ? "rtl-flip" : "")} />
                </button>
              );
            })}
          </div>
        </div>

        <div className={"mt-8 md:mt-10 rounded-btn border border-red-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-5 " + (isAr ? "sm:flex-row-reverse" : "")}>
          <div className="flex-none w-10 h-10 rounded-btn bg-red-900 text-white inline-flex items-center justify-center">
            <IconAlert size={20} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] uppercase tracking-[0.12em] text-red-900 font-medium">
              {t(b1.emergency.label)}
            </div>
            <div className={"text-[15px] text-ink-800 mt-0.5 " + (isAr ? "ar" : "")}>
              {t({ en: "For life-threatening emergencies always call first.", ar: "للحالات اللي بتهدّد الحياة، اتصل أوّلاً." })}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href="tel:140" className={"h-11 px-4 rounded-btn bg-red-900 text-white text-[14px] font-medium inline-flex items-center gap-2 hover:bg-red-700 " + (isAr ? "ar" : "")}>
              <IconPhone size={16} /> {t(b1.emergency.cta)}
            </a>
            <a href="tel:125" className={"h-11 px-4 rounded-btn bg-white border border-red-200 text-red-900 text-[14px] font-medium inline-flex items-center gap-2 " + (isAr ? "ar" : "")}>
              <IconPhone size={16} /> {t(b1.emergency.civil)}
            </a>
          </div>
        </div>

        {prelaunch && (
          <div className="mt-7 rounded-btn bg-blue-200/30 border border-blue-200/80 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex-none mt-0.5 w-9 h-9 rounded-btn bg-blue-900 text-white inline-flex items-center justify-center">
                <IconShield size={18} />
              </div>
              <div className="flex-1">
                <div className={"text-[16px] sm:text-[17px] font-medium text-ink-900 " + (isAr ? "ar" : "")}>
                  {t(b1.prelaunch.title)}
                </div>
                <div className={"text-[14px] text-ink-600 mt-1 " + (isAr ? "ar" : "")}>
                  {t(b1.prelaunch.sub)}
                </div>
                <ul className="mt-4 grid sm:grid-cols-2 gap-2">
                  {meta.fallbackResources.map((r, i) => (
                    <li key={i}>
                      <a
                        href={r.href}
                        target={r.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className={"flex items-center justify-between gap-3 px-3.5 py-3 bg-white rounded-btn border border-ink-300 hover:border-blue-700 " + (isAr ? "flex-row-reverse text-right" : "")}
                      >
                        <span className="flex-1 min-w-0">
                          <span className={isAr ? "ar block text-[15px] text-ink-900" : "block text-[15px] text-ink-900"}>
                            {isAr ? r.ar : r.en}
                          </span>
                        </span>
                        <span className="flex-none text-ink-500"><IconExternal size={16} /></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-6">
        <a
          href="#about"
          className={"inline-flex items-center gap-2 text-[13px] text-ink-500 hover:text-blue-700 " + (isAr ? "flex-row-reverse" : "")}
        >
          <span className={isAr ? "ar" : ""}>{t({ en: "About this platform", ar: "عن هذه المنصّة" })}</span>
          <IconChevron size={14} className={"transition-transform rotate-90 " + (isAr ? "rtl-flip" : "")} />
        </a>
      </div>
    </section>
  );
}
