import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { SITE_NAME } from '../data';
import { NAV_LINKS } from './navLinks';
import { MenuIcon, XIcon } from './Icons';
import { useLocale } from '../i18n/useLocale';
import LanguageSwitcher, { LanguageList } from './LanguageSwitcher';

function BrandMark() {
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 17l5-5 4 4 7-9" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="7" r="2" fill="#e2e8f0" />
      </svg>
    </span>
  );
}

export default function Navbar() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const cls = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg border px-3 py-1.5 text-[13px] font-medium transition-colors ${
      isActive
        ? 'border-white/12 bg-white/[0.08] text-white'
        : 'border-transparent text-slate-400 hover:bg-white/[0.04] hover:text-white'
    }`;
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-bg/75 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <BrandMark />
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-bold tracking-tight text-white">
              {SITE_NAME.slice(0, 4)}
              <span className="text-gradient-accent">{SITE_NAME.slice(4)}</span>
            </span>
            <span className="hidden text-xs text-slate-500 lg:inline">{t('site.tagline')}</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={cls}>{t(l.key)}</NavLink>
          ))}
          <div className="ml-1 border-l border-white/[0.08] pl-2">
            <LanguageSwitcher />
          </div>
        </nav>
        <button
          type="button"
          className="rounded-lg border border-white/10 p-1.5 text-slate-300 transition-colors hover:bg-white/[0.06] hover:text-white md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={t('nav.menu')}
        >
          {open ? <XIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 border-t border-white/[0.06] bg-bg/95 px-4 py-3 backdrop-blur-xl md:hidden">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={cls} onClick={() => setOpen(false)}>
              {t(l.key)}
            </NavLink>
          ))}
          <LanguageList onPick={() => setOpen(false)} />
        </nav>
      )}
    </header>
  );
}
