"use client";

import { useState } from "react";
import { IconX, ICONS } from "./icons";
import type { CrnContent } from "./content";
import type { Lang, T } from "./types";

type OrgsForm = {
  org: string;
  contact: string;
  email: string;
  sector: string;
  coverage: string;
  consent: boolean;
};

type HelpersForm = {
  name: string;
  contact: string;
  region: string;
  skills: string[];
};

function Field({
  label,
  isAr,
  children,
}: {
  label: string;
  isAr: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className={"block text-[12px] uppercase tracking-[0.1em] text-ink-500 mb-1.5 " + (isAr ? "ar text-right" : "")}>
        {label}
      </span>
      {children}
    </label>
  );
}

type OrgsTrackProps = {
  t: T;
  isAr: boolean;
  orgs: CrnContent["band3"]["orgs"];
};

function OrgsTrack({ t, isAr, orgs }: OrgsTrackProps) {
  const [form, setForm] = useState<OrgsForm>({ org: "", contact: "", email: "", sector: "", coverage: "", consent: false });
  const sectors = isAr ? orgs.formLabels.sectors_ar : orgs.formLabels.sectors;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent) return;
    console.log("[CRN partner]", form);
    alert(t({ en: "Thank you. A coordinator will be in touch.", ar: "شكراً. منسّق رح يتواصل معك." }));
  };

  return (
    <div data-screen-label="Track A — Organizations" className="rounded-btn bg-white border border-ink-300 overflow-hidden">
      <div className="px-6 sm:px-8 pt-7 pb-5 border-b border-ink-300/60 bg-blue-200/20">
        <div className={"flex items-center justify-between gap-3 " + (isAr ? "flex-row-reverse" : "")}>
          <div className={"text-[12px] uppercase tracking-[0.14em] text-blue-900 font-medium " + (isAr ? "ar" : "")}>
            {t(orgs.label)}
          </div>
          <div className={"text-[11px] uppercase tracking-[0.12em] text-ink-500 " + (isAr ? "ar" : "")}>
            {t(orgs.register)}
          </div>
        </div>
        <p className={"mt-3 text-[19px] sm:text-[21px] leading-snug text-ink-900 font-light " + (isAr ? "ar text-right" : "")}>
          {t(orgs.headline)}
        </p>
      </div>

      <div className="px-6 sm:px-8 py-7">
        <div className={"text-[12px] uppercase tracking-[0.12em] text-ink-500 mb-4 " + (isAr ? "ar text-right" : "")}>
          {t(orgs.bringsLabel)}
        </div>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
          {orgs.brings.map((b, i) => {
            const Ico = ICONS[b.icon];
            return (
              <li key={i} className={"flex gap-3 " + (isAr ? "flex-row-reverse text-right" : "")}>
                <span className="flex-none mt-0.5 w-9 h-9 rounded-btn bg-ink-50 border border-ink-300 text-blue-900 inline-flex items-center justify-center">
                  <Ico size={18} />
                </span>
                <div className="flex-1">
                  <div className={"text-[14.5px] font-medium text-ink-900 " + (isAr ? "ar" : "")}>{isAr ? b.ar.t : b.en.t}</div>
                  <p className={"mt-1 text-[13.5px] leading-relaxed text-ink-700 " + (isAr ? "ar" : "")}>{isAr ? b.ar.body : b.en.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="px-6 sm:px-8 py-6 border-t border-ink-300/60 bg-ink-50">
        <div className={"text-[12px] uppercase tracking-[0.12em] text-ink-500 mb-3 " + (isAr ? "ar text-right" : "")}>
          {t(orgs.expectsLabel)}
        </div>
        <ul className={"flex flex-wrap gap-x-5 gap-y-2 " + (isAr ? "flex-row-reverse" : "")}>
          {orgs.expects.map((it, i) => (
            <li key={i} className={"text-[13.5px] text-ink-800 inline-flex items-center gap-2 " + (isAr ? "flex-row-reverse" : "")}>
              <span className="w-1 h-1 rounded-full bg-ink-500" />
              <span className={isAr ? "ar" : ""}>{isAr ? it.ar : it.en}</span>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={submit} className="px-6 sm:px-8 py-7 border-t border-ink-300/60">
        <div className={"text-[12px] uppercase tracking-[0.12em] text-ink-500 mb-4 " + (isAr ? "ar text-right" : "")}>
          {t({ en: "Register your organization", ar: "سجّل منظّمتك" })}
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          <Field label={t(orgs.formLabels.org)} isAr={isAr}>
            <input required value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })}
                   className={"crn-input " + (isAr ? "ar text-right" : "")} dir={isAr ? "rtl" : "ltr"} />
          </Field>
          <Field label={t(orgs.formLabels.contact)} isAr={isAr}>
            <input required value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })}
                   className={"crn-input " + (isAr ? "ar text-right" : "")} dir={isAr ? "rtl" : "ltr"} />
          </Field>
          <Field label={t(orgs.formLabels.email)} isAr={isAr}>
            <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                   className="crn-input" dir="ltr" />
          </Field>
          <Field label={t(orgs.formLabels.sector)} isAr={isAr}>
            <select required value={form.sector} onChange={(e) => setForm({ ...form, sector: e.target.value })}
                    className={"crn-input " + (isAr ? "ar text-right" : "")} dir={isAr ? "rtl" : "ltr"}>
              <option value="">—</option>
              {sectors.map((s, i) => (
                <option key={i} value={s}>{s}</option>
              ))}
            </select>
          </Field>
          <div className="sm:col-span-2">
            <Field label={t(orgs.formLabels.coverage)} isAr={isAr}>
              <input value={form.coverage} onChange={(e) => setForm({ ...form, coverage: e.target.value })}
                     placeholder={t({ en: "e.g. Beirut, South, Bekaa", ar: "مثلاً: بيروت، الجنوب، البقاع" })}
                     className={"crn-input " + (isAr ? "ar text-right" : "")} dir={isAr ? "rtl" : "ltr"} />
            </Field>
          </div>
        </div>

        <label className={"mt-4 flex items-start gap-2.5 text-[13px] text-ink-700 " + (isAr ? "flex-row-reverse text-right" : "")}>
          <input type="checkbox" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                 className="mt-1 w-4 h-4 rounded accent-blue-900" />
          <span className={isAr ? "ar" : ""}>{t(orgs.formLabels.consent)}</span>
        </label>

        <div className={"mt-5 flex flex-col sm:flex-row gap-2.5 " + (isAr ? "sm:flex-row-reverse" : "")}>
          <button
            type="submit"
            disabled={!form.consent}
            className={"h-12 px-6 rounded-btn bg-blue-900 text-white font-medium text-[15px] hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors " + (isAr ? "ar" : "")}
          >
            {t(orgs.ctaPrimary)}
          </button>
          <button
            type="button"
            onClick={() => alert(t({ en: "Scheduling not connected.", ar: "الحجز غير مفعّل بعد." }))}
            className={"h-12 px-6 rounded-btn bg-white border border-blue-200 text-blue-900 font-medium text-[15px] hover:border-blue-700 " + (isAr ? "ar" : "")}
          >
            {t(orgs.ctaSecondary)}
          </button>
        </div>
      </form>
    </div>
  );
}

type HelpersTrackProps = {
  t: T;
  isAr: boolean;
  ind: CrnContent["band3"]["individuals"];
};

function HelpersTrack({ t, isAr, ind }: HelpersTrackProps) {
  const [form, setForm] = useState<HelpersForm>({ name: "", contact: "", region: "", skills: [] });
  const skills = isAr ? ind.formLabels.skillsList_ar : ind.formLabels.skillsList;
  const toggleSkill = (s: string) =>
    setForm({ ...form, skills: form.skills.includes(s) ? form.skills.filter((x) => x !== s) : [...form.skills, s] });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("[CRN helper]", form);
    alert(t({
      en: "Thanks. We'll only contact you with verified, specific needs.",
      ar: "شكراً. منتواصل معك بس مع طلبات محدّدة وموثّقة.",
    }));
  };

  return (
    <div data-screen-label="Track B — Individuals" className="rounded-btn bg-white border border-ink-300 overflow-hidden">
      <div className="px-6 sm:px-8 pt-7 pb-5 border-b border-ink-300/60 bg-green-200/20">
        <div className={"flex items-center justify-between gap-3 " + (isAr ? "flex-row-reverse" : "")}>
          <div className={"text-[12px] uppercase tracking-[0.14em] text-green-900 font-medium " + (isAr ? "ar" : "")}>
            {t(ind.label)}
          </div>
          <div className={"text-[11px] uppercase tracking-[0.12em] text-ink-500 " + (isAr ? "ar" : "")}>
            {t({ en: "Verified needs only", ar: "احتياجات موثّقة فقط" })}
          </div>
        </div>
        <p className={"mt-3 text-[19px] sm:text-[21px] leading-snug text-ink-900 font-light " + (isAr ? "ar text-right" : "")}>
          {t(ind.headline)}
        </p>
      </div>

      <ul className="px-6 sm:px-8 py-6 divide-y divide-ink-300/60">
        {ind.needs.map((n) => {
          const Ico = ICONS[n.icon];
          const data = isAr ? n.ar : n.en;
          return (
            <li key={n.id} className={"py-4 first:pt-0 last:pb-0 flex gap-4 items-start " + (isAr ? "flex-row-reverse text-right" : "")}>
              <span className="flex-none w-10 h-10 rounded-btn bg-ink-50 border border-ink-300 text-ink-800 inline-flex items-center justify-center">
                <Ico size={18} />
              </span>
              <div className="flex-1 min-w-0">
                <div className={"flex items-baseline gap-3 flex-wrap " + (isAr ? "flex-row-reverse" : "")}>
                  <div className={"text-[15.5px] font-medium text-ink-900 " + (isAr ? "ar" : "")}>{data.t}</div>
                  <div className={"text-[12px] text-ink-500 " + (isAr ? "ar" : "")}>· {data.scope}</div>
                </div>
                <p className={"mt-1 text-[13.5px] text-ink-700 leading-relaxed " + (isAr ? "ar" : "")}>{data.body}</p>
              </div>
              <span className={"flex-none px-2.5 py-1 rounded-btn bg-green-200/30 text-green-900 text-[12px] font-medium tabular-nums " + (isAr ? "ar" : "")}>
                {data.count}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="px-6 sm:px-8 py-5 border-t border-ink-300/60 bg-red-200/20">
        <div className={"flex items-start gap-3 " + (isAr ? "flex-row-reverse text-right" : "")}>
          <span className="flex-none w-9 h-9 rounded-btn bg-red-900 text-white inline-flex items-center justify-center">
            <IconX size={18} />
          </span>
          <div>
            <div className={"text-[14.5px] font-medium text-red-900 " + (isAr ? "ar" : "")}>
              {t(ind.noMoneyTitle)}
            </div>
            <p className={"mt-1 text-[13px] text-ink-800 leading-relaxed " + (isAr ? "ar" : "")}>
              {t(ind.noMoneyBody)}
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 sm:px-8 py-6 border-t border-ink-300/60">
        <div className={"text-[12px] uppercase tracking-[0.12em] text-ink-500 mb-3 " + (isAr ? "ar text-right" : "")}>
          {t(ind.responsiblyLabel)}
        </div>
        <ul className="space-y-2">
          {ind.responsibly.map((it, i) => (
            <li key={i} className={"flex items-start gap-3 " + (isAr ? "flex-row-reverse text-right" : "")}>
              <span className="flex-none mt-1.5 w-1.5 h-1.5 rounded-full bg-green-700" />
              <span className={"text-[13.5px] text-ink-800 leading-relaxed " + (isAr ? "ar" : "")}>{isAr ? it.ar : it.en}</span>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={submit} className="px-6 sm:px-8 py-6 border-t border-ink-300/60 bg-ink-50">
        <div className={"text-[12px] uppercase tracking-[0.12em] text-ink-500 mb-3 " + (isAr ? "ar text-right" : "")}>
          {t({ en: "Signal your availability", ar: "سجّل جاهزيّتك" })}
        </div>
        <div className="grid sm:grid-cols-3 gap-3">
          <Field label={t(ind.formLabels.name)} isAr={isAr}>
            <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                   className={"crn-input " + (isAr ? "ar text-right" : "")} dir={isAr ? "rtl" : "ltr"} />
          </Field>
          <Field label={t(ind.formLabels.contact)} isAr={isAr}>
            <input required value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })}
                   className="crn-input" dir="ltr" />
          </Field>
          <Field label={t(ind.formLabels.region)} isAr={isAr}>
            <input value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })}
                   className={"crn-input " + (isAr ? "ar text-right" : "")} dir={isAr ? "rtl" : "ltr"} />
          </Field>
        </div>
        <div className="mt-3">
          <span className={"block text-[12px] uppercase tracking-[0.1em] text-ink-500 mb-2 " + (isAr ? "ar text-right" : "")}>
            {t(ind.formLabels.skills)}
          </span>
          <div className={"flex flex-wrap gap-2 " + (isAr ? "flex-row-reverse" : "")}>
            {skills.map((s, i) => {
              const on = form.skills.includes(s);
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleSkill(s)}
                  className={
                    "h-9 px-3.5 rounded-btn border text-[13px] font-medium transition-colors " +
                    (on ? "bg-green-700 text-white border-green-700" : "bg-white text-ink-800 border-ink-300 hover:border-green-700") +
                    " " + (isAr ? "ar" : "")
                  }
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>
        <div className={"mt-5 " + (isAr ? "text-right" : "")}>
          <button
            type="submit"
            className={"h-12 px-6 rounded-btn bg-green-700 text-white font-medium text-[15px] hover:bg-green-900 transition-colors " + (isAr ? "ar" : "")}
          >
            {t(ind.ctaPrimary)}
          </button>
        </div>
      </form>
    </div>
  );
}

type Band3Props = {
  lang: Lang;
  t: T;
  content: CrnContent;
};

export function Band3({ lang, t, content }: Band3Props) {
  const isAr = lang === "ar";
  const b3 = content.band3;
  return (
    <section
      id="contribute"
      data-screen-label="Band 3 — Contribute"
      className="bg-ink-50 border-b border-ink-300/60"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 md:py-24">
        <div className={"max-w-[60ch] " + (isAr ? "text-right ms-auto" : "")}>
          <div className="text-[12px] uppercase tracking-[0.16em] text-blue-700 font-medium">
            {t(b3.eyebrow)}
          </div>
          <h3 className={"mt-3 text-[28px] sm:text-[34px] font-light text-ink-900 " + (isAr ? "ar" : "")}>
            {t({ en: "Two ways to contribute. Pick the one that fits.", ar: "طريقتان للمشاركة. اختار يلي بتناسبك." })}
          </h3>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-5 lg:gap-6 items-start">
          <OrgsTrack t={t} isAr={isAr} orgs={b3.orgs} />
          <HelpersTrack t={t} isAr={isAr} ind={b3.individuals} />
        </div>
      </div>
    </section>
  );
}
