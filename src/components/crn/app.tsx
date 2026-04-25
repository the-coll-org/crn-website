"use client";

import { useLang } from "./lang";
import { CONTENT } from "./content";
import { IconCode, IconExternal, IconGlobe, IconNetwork } from "./icons";
import { Band1 } from "./band1";
import { Band2 } from "./band2";
import { Band3 } from "./band3";
import type { Lang, T } from "./types";

type HeaderProps = { lang: Lang; setLang: (l: Lang) => void; t: T };

function Header({ lang, setLang, t }: HeaderProps) {
  const isAr = lang === "ar";
  const nav = CONTENT.ui.nav;
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-ink-300/60">
      <a
        href="#help"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:start-2 focus:bg-blue-900 focus:text-white focus:px-3 focus:py-1.5 focus:rounded-btn"
      >
        {t(CONTENT.ui.skipToHelp)}
      </a>
      <div className={"max-w-[1200px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between " + (isAr ? "flex-row-reverse" : "")}>
        <a href="#help" className={"flex items-center gap-2.5 " + (isAr ? "flex-row-reverse" : "")}>
          <span className="w-8 h-8 inline-flex items-center justify-center text-blue-900">
            <IconNetwork size={26} />
          </span>
          <span className="leading-tight">
            <span className="block text-[14.5px] font-bold text-ink-900 tracking-tight">CRN</span>
            <span className={"block text-[10.5px] uppercase tracking-[0.14em] text-ink-500 " + (isAr ? "ar" : "")}>
              {t({ en: "Collective Relief Network", ar: "الشبكة الجماعية للإغاثة" })}
            </span>
          </span>
        </a>

        <nav className={"hidden md:flex items-center gap-6 text-[14px] text-ink-600 " + (isAr ? "flex-row-reverse ar" : "")}>
          <a className="hover:text-blue-700" href="#help">{t(nav.help)}</a>
          <a className="hover:text-blue-700" href="#about">{t(nav.about)}</a>
          <a className="hover:text-blue-700" href="#contribute">{t(nav.partners)}</a>
          <a className="hover:text-blue-700" href="#contribute">{t(nav.volunteers)}</a>
        </nav>

        <button
          onClick={() => setLang(isAr ? "en" : "ar")}
          className={"h-9 px-3 rounded-btn border border-ink-300 hover:border-blue-700 text-[13px] font-medium inline-flex items-center gap-2 text-ink-800 " + (isAr ? "" : "ar")}
          aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
        >
          <IconGlobe size={15} className="text-blue-700" />
          {t(CONTENT.ui.languageLabel)}
        </button>
      </div>
    </header>
  );
}

function Footer({ lang, t }: { lang: Lang; t: T }) {
  const isAr = lang === "ar";
  const f = CONTENT.footer;
  const meta = CONTENT.meta;
  const updated = (() => {
    try {
      return new Date(meta.lastUpdatedISO).toLocaleString(isAr ? "ar-LB" : "en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return meta.lastUpdatedISO;
    }
  })();

  return (
    <footer className="bg-ink-900 text-ink-300">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <div className={"flex items-center gap-2.5 " + (isAr ? "flex-row-reverse" : "")}>
              <IconNetwork size={26} className="text-blue-200" />
              <div className="leading-tight">
                <div className="text-[16px] font-bold text-white">CRN</div>
                <div className={"text-[11px] uppercase tracking-[0.14em] " + (isAr ? "ar" : "")}>
                  {t({ en: "Collective Relief Network", ar: "الشبكة الجماعية للإغاثة" })}
                </div>
              </div>
            </div>
            <p className={"mt-5 text-[14px] leading-relaxed text-ink-300/90 " + (isAr ? "ar text-right" : "")}>
              {t(f.tagline)}
            </p>
            <p className={"mt-4 text-[12.5px] leading-relaxed text-ink-500 " + (isAr ? "ar text-right" : "")}>
              {t(f.parentBody)}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className={"text-[11px] uppercase tracking-[0.14em] text-ink-500 mb-3 " + (isAr ? "ar text-right" : "")}>
              {t(f.contactsTitle)}
            </div>
            <ul className="space-y-2.5">
              {f.contacts.map((c, i) => (
                <li key={i} className={isAr ? "text-right" : ""}>
                  <div className={"text-[12px] text-ink-500 " + (isAr ? "ar" : "")}>{t(c.who)}</div>
                  <a href={c.href} className="text-[14px] text-white hover:text-blue-200">{c.handle}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className={"text-[11px] uppercase tracking-[0.14em] text-ink-500 mb-3 " + (isAr ? "ar text-right" : "")}>
              {t(f.transparencyTitle)}
            </div>
            <ul className="space-y-2">
              {f.transparency.map((it, i) => (
                <li key={i} className={isAr ? "text-right" : ""}>
                  <a
                    href={it.href}
                    className={"text-[14px] text-ink-300 hover:text-white inline-flex items-center gap-2 " + (isAr ? "flex-row-reverse ar" : "")}
                  >
                    <span>{isAr ? it.ar : it.en}</span>
                    <IconExternal size={13} className="text-ink-500" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className={"text-[11px] uppercase tracking-[0.14em] text-ink-500 mb-3 " + (isAr ? "ar text-right" : "")}>
              {t({ en: "Status", ar: "الحالة" })}
            </div>
            <div className={"flex items-center gap-2 " + (isAr ? "flex-row-reverse" : "")}>
              <span className="w-2 h-2 rounded-full bg-green-500 crn-pulse" />
              <span className="text-[13px] text-white">{t({ en: "Pre-launch", ar: "قبل الإطلاق" })}</span>
            </div>
            <div className={"mt-3 text-[12px] text-ink-500 " + (isAr ? "ar text-right" : "")}>
              {t({ en: "Last updated", ar: "آخر تحديث" })}<br />
              <span className="text-ink-300 tabular-nums">{updated}</span>
            </div>
          </div>
        </div>

        <div className={"mt-12 pt-6 border-t border-ink-800 flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-[12px] text-ink-500 " + (isAr ? "md:flex-row-reverse" : "")}>
          <div className={isAr ? "ar" : ""}>{t(f.rights)}</div>
          <div className={"flex flex-wrap gap-x-5 gap-y-1 " + (isAr ? "flex-row-reverse" : "")}>
            <span className={isAr ? "ar" : ""}>{t({ en: "Lead: Christophe El-Khoury", ar: "بقيادة: كريستوف الخوري" })}</span>
            <a href="https://github.com/" className="hover:text-white inline-flex items-center gap-1.5">
              <IconCode size={13} /> GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function CRNApp() {
  const { lang, setLang, t } = useLang();
  return (
    <div>
      <Header lang={lang} setLang={setLang} t={t} />
      <main>
        <Band1 lang={lang} t={t} content={CONTENT} prelaunch={CONTENT.meta.prelaunch} />
        <Band2 lang={lang} t={t} content={CONTENT} />
        <Band3 lang={lang} t={t} content={CONTENT} />
      </main>
      <Footer lang={lang} t={t} />
    </div>
  );
}
