"use client";

import { IconCheck, IconNetwork, IconX, ICONS } from "./icons";
import type { CrnContent } from "./content";
import type { Lang, T } from "./types";

type Band2Props = {
  lang: Lang;
  t: T;
  content: CrnContent;
};

export function Band2({ lang, t, content }: Band2Props) {
  const isAr = lang === "ar";
  const b2 = content.band2;

  return (
    <section
      id="about"
      data-screen-label="Band 2 — About CRN"
      className="bg-white border-b border-ink-300/60"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        {/* Positioning */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <div className="text-[12px] uppercase tracking-[0.16em] text-blue-700 font-medium">
              {t(b2.eyebrow)}
            </div>
            <div className="mt-4 inline-flex items-center gap-2 text-ink-500 text-[13px]">
              <IconNetwork size={16} className="text-blue-700" />
              <span>{t({ en: "A coordination layer, not an authority.", ar: "طبقة تنسيق، لا سلطة." })}</span>
            </div>
          </div>
          <div className="md:col-span-8">
            <p
              className={"text-[24px] sm:text-[30px] md:text-[34px] leading-[1.25] text-ink-900 font-light " + (isAr ? "ar text-right" : "")}
              dir={isAr ? "rtl" : "ltr"}
            >
              {t(b2.one_line)}
            </p>
            <p
              className={"mt-5 text-[14px] text-ink-600 max-w-[60ch] " + (isAr ? "ar text-right" : "")}
              dir={isAr ? "rtl" : "ltr"}
            >
              {t(b2.parentLine)}
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mt-20 md:mt-28">
          <div className={"flex items-baseline justify-between gap-4 " + (isAr ? "flex-row-reverse" : "")}>
            <div>
              <div className="text-[12px] uppercase tracking-[0.16em] text-blue-700 font-medium">
                {t(b2.valuesEyebrow)}
              </div>
              <h3 className={"mt-3 text-[28px] sm:text-[34px] font-light text-ink-900 " + (isAr ? "ar" : "")}>
                {t({ en: "Five operating commitments.", ar: "خمسة التزامات تشغيليّة." })}
              </h3>
            </div>
          </div>

          <ol className="mt-10 grid md:grid-cols-2 gap-px bg-ink-300/60 border border-ink-300/60 rounded-btn overflow-hidden">
            {b2.values.map((v, i) => {
              const accentBar = v.accent === "green" ? "bg-green-700" : "bg-blue-700";
              const last = i === b2.values.length - 1 && b2.values.length % 2 !== 0;
              return (
                <li key={v.id} className={"bg-white p-6 sm:p-8 relative " + (last ? "md:col-span-2" : "")}>
                  <div className={"absolute top-0 bottom-0 w-[3px] " + accentBar + (isAr ? " end-0" : " start-0")} />
                  <div className={"flex items-baseline gap-4 " + (isAr ? "flex-row-reverse text-right" : "")}>
                    <div className="text-[13px] tabular-nums font-medium text-ink-500">{v.n}</div>
                    <div className="flex-1">
                      <div dir="rtl" lang="ar" className="ar text-[20px] font-bold text-ink-900">{v.ar.t}</div>
                      <div className="text-[13px] uppercase tracking-[0.1em] text-ink-500 mt-0.5">{v.en.t}</div>
                      <p className={"mt-3 text-[15px] leading-relaxed text-ink-800 " + (isAr ? "ar" : "")}>
                        {isAr ? v.ar.body : v.en.body}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Is / Isn't */}
        <div className="mt-20 md:mt-28">
          <div className={"max-w-[60ch] " + (isAr ? "text-right ms-auto" : "")}>
            <div className="text-[12px] uppercase tracking-[0.16em] text-blue-700 font-medium">
              {t({ en: "Scope", ar: "النطاق" })}
            </div>
            <h3 className={"mt-3 text-[28px] sm:text-[34px] font-light text-ink-900 " + (isAr ? "ar" : "")}>
              {t(b2.isnt.title)}
            </h3>
            <p className={"mt-2 text-[15px] text-ink-600 " + (isAr ? "ar" : "")}>
              {t(b2.isnt.sub)}
            </p>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-4">
            {/* IS */}
            <div className="rounded-btn border border-green-200 bg-white p-6 sm:p-7">
              <div className={"flex items-center gap-2 " + (isAr ? "flex-row-reverse" : "")}>
                <span className="w-8 h-8 rounded-btn bg-green-700 text-white inline-flex items-center justify-center">
                  <IconCheck size={18} />
                </span>
                <span className={"text-[15px] font-medium text-green-900 " + (isAr ? "ar" : "")}>
                  {t({ en: "CRN is", ar: "الشبكة هي" })}
                </span>
              </div>
              <ul className="mt-5 space-y-3">
                {b2.isnt.is.map((it, i) => (
                  <li key={i} className={"flex items-start gap-3 " + (isAr ? "flex-row-reverse text-right" : "")}>
                    <span className="flex-none mt-1.5 w-1.5 h-1.5 rounded-full bg-green-700" />
                    <span className={"text-[15px] text-ink-800 " + (isAr ? "ar" : "")}>{isAr ? it.ar : it.en}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* IS NOT */}
            <div className="rounded-btn border border-ink-300 bg-ink-50 p-6 sm:p-7">
              <div className={"flex items-center gap-2 " + (isAr ? "flex-row-reverse" : "")}>
                <span className="w-8 h-8 rounded-btn bg-ink-800 text-white inline-flex items-center justify-center">
                  <IconX size={18} />
                </span>
                <span className={"text-[15px] font-medium text-ink-900 " + (isAr ? "ar" : "")}>
                  {t({ en: "CRN is not", ar: "الشبكة ليست" })}
                </span>
              </div>
              <ul className="mt-5 space-y-3">
                {b2.isnt.isnt.map((it, i) => (
                  <li key={i} className={"flex items-start gap-3 " + (isAr ? "flex-row-reverse text-right" : "")}>
                    <span className="flex-none mt-1.5 w-3 h-px bg-ink-500" />
                    <span className={"text-[15px] text-ink-800 " + (isAr ? "ar" : "")}>{isAr ? it.ar : it.en}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Horizons */}
        <div className="mt-20 md:mt-28">
          <div className="text-[12px] uppercase tracking-[0.16em] text-blue-700 font-medium">
            {t({ en: "Roadmap", ar: "خريطة الطريق" })}
          </div>
          <h3 className={"mt-3 text-[28px] sm:text-[34px] font-light text-ink-900 " + (isAr ? "ar" : "")}>
            {t(b2.horizons.title)}
          </h3>

          <div className="mt-10 relative">
            <div aria-hidden="true" className="absolute top-5 start-0 end-0 h-px bg-ink-300 hidden md:block" />
            <ol className="grid md:grid-cols-3 gap-8 md:gap-6">
              {b2.horizons.items.map((h, i) => (
                <li key={i} className="relative">
                  <div className="hidden md:block absolute top-3.5 start-0 w-4 h-4 rounded-full bg-white border-2 border-blue-700" />
                  <div className="md:ps-7">
                    <div className={"inline-flex items-center gap-2 px-2.5 py-1 rounded-btn bg-blue-200/40 text-blue-900 text-[12px] font-medium " + (isAr ? "ar" : "")}>
                      <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      <span>{t(h.tag)}</span>
                    </div>
                    <p className={"mt-4 text-[16px] leading-relaxed text-ink-800 " + (isAr ? "ar text-right" : "")}>
                      {isAr ? h.ar : h.en}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* How it works */}
        <div className="mt-20 md:mt-28">
          <div className="text-[12px] uppercase tracking-[0.16em] text-blue-700 font-medium">
            {t({ en: "Architecture", ar: "البنية" })}
          </div>
          <h3 className={"mt-3 text-[28px] sm:text-[34px] font-light text-ink-900 " + (isAr ? "ar" : "")}>
            {t(b2.how.title)}
          </h3>
          <p className={"mt-2 text-[15px] text-ink-600 max-w-[60ch] " + (isAr ? "ar" : "")}>
            {t(b2.how.sub)}
          </p>

          <div className="mt-10 grid md:grid-cols-3 gap-px bg-ink-300/60 rounded-btn overflow-hidden border border-ink-300/60">
            {b2.how.steps.map((s, i) => {
              const Ico = ICONS[s.icon];
              return (
                <div key={i} className="bg-white p-6 sm:p-7">
                  <div className={"flex items-baseline gap-3 " + (isAr ? "flex-row-reverse" : "")}>
                    <span className="text-[12px] tabular-nums font-medium text-ink-500">{s.n}</span>
                    <span className="flex-none w-9 h-9 rounded-btn bg-blue-200/40 text-blue-900 inline-flex items-center justify-center">
                      <Ico size={18} />
                    </span>
                  </div>
                  <div dir="rtl" lang="ar" className="ar mt-4 text-[19px] font-bold text-ink-900">{s.ar.t}</div>
                  <div className="text-[12px] uppercase tracking-[0.1em] text-ink-500 mt-0.5">{s.en.t}</div>
                  <p className={"mt-3 text-[14.5px] leading-relaxed text-ink-700 " + (isAr ? "ar" : "")}>
                    {isAr ? s.ar.body : s.en.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
