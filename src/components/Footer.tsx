import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, DATA_VERSION, SITE_NAME } from '../data';
import { useLocale } from '../i18n/useLocale';
import { NAV_LINKS } from './navLinks';

export default function Footer() {
  const { t } = useLocale();
  return (
    <footer className="mt-24 border-t border-white/[0.06] bg-surface/50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold tracking-tight text-white">
            {SITE_NAME.slice(0, 4)}<span className="text-gradient-accent">{SITE_NAME.slice(4)}</span>
          </p>
          <p className="mt-1 text-xs text-slate-400">{t('site.tagline')}</p>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            {t('footer.desc')}
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">{t('footer.links')}</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-slate-400 transition-colors hover:text-white">{t(l.key)}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">{t('footer.contact')}</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="break-all font-mono text-xs text-accent hover:underline">{CONTACT_EMAIL}</a>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            {t('footer.disclaimer')}
          </p>
        </div>
      </div>
      <div className="border-t border-white/[0.06] px-4 py-4">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:px-2">
          <div>
            <span className="font-mono text-slate-400">{t('footer.version').replace('{v}', DATA_VERSION)}</span> · {t('footer.monthly')} · © {DATA_VERSION.slice(0, 4)} {SITE_NAME}
          </div>
          <div className="flex items-center gap-4">
            <span id="busuanzi_container_site_pv" style={{ display: 'none' }}>
              总访问量 <span id="busuanzi_value_site_pv" className="font-mono font-medium text-slate-300" /> 次
            </span>
            <span id="busuanzi_container_site_uv" style={{ display: 'none' }}>
              总访客数 <span id="busuanzi_value_site_uv" className="font-mono font-medium text-slate-300" /> 人
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
