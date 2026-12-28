import { Link } from 'react-router-dom';
import { AI_MODELS, COLLECTION_DEVICES, CONTACT_EMAIL, DATA_VERSION, DATASETS, LATEST_NEWS_DATE, ROBOTS, SITE_NAME } from '../data';
import { CATEGORY_ICONS } from '../data/specFields';
import { CATEGORIES } from '../components/format';
import { useLocalData } from '../components/useLocalData';
import { displayManufacturer, displayName } from '../i18n/localizeData';
import { useLocale } from '../i18n/useLocale';
import { ArrowRightIcon } from '../components/Icons';

export default function Home() {
  const { locale, t } = useLocale();
  const { robots, news, deployments } = useLocalData();
  const latestNews = news.slice(0, 3);
  const featuredDeployments = deployments.slice(0, 3);
  const vlaCount = AI_MODELS.filter((m) => m.kind === 'vla').length;
  const wmCount = AI_MODELS.filter((m) => m.kind === 'world-model').length;
  const stats = [
    { label: t('home.stats.robots'), value: ROBOTS.length },
    { label: t('home.stats.models'), value: AI_MODELS.length },
    { label: t('home.stats.mfrs'), value: new Set(ROBOTS.map((r) => r.manufacturer)).size },
    { label: t('home.stats.version'), value: DATA_VERSION },
  ];
  const hot = (['humanoid', 'quadruped', 'hand', 'wheeled'] as const)
    .map((cat) => robots.filter((r) => r.category === cat).slice(0, 3))
    .filter((g) => g.length >= 2)
    .slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/[0.05]">
        <div className="bg-tech-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-28 left-1/2 h-[28rem] w-[52rem] -translate-x-1/2 rounded-full bg-accent/[0.09] blur-[100px]" />
        <div className="pointer-events-none absolute top-24 right-1/4 h-56 w-56 rounded-full bg-accent-2/[0.08] blur-[90px]" />

        <div className="fade-up relative mx-auto max-w-5xl px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28 sm:pb-22">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-slate-300 backdrop-blur-md">
            <span className="live-dot text-accent" />
            <span>{SITE_NAME}</span>
            <span className="text-white/20">/</span>
            <span className="text-slate-400">{t('home.badge')}</span>
          </span>

          <h1 className="text-gradient mx-auto mt-7 max-w-4xl text-4xl leading-[1.1] font-extrabold tracking-[-0.035em] sm:text-6xl">
            {t('home.hero.title')}
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {t('home.hero.desc')}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link to="/robots" className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold">
              {t('home.hero.browse')} <ArrowRightIcon width={15} height={15} />
            </Link>
            <Link to="/compare" className="btn-secondary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold">
              {t('home.hero.compare')}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto -mt-px max-w-7xl px-4 pt-8 sm:px-6">
        <div className="card grid grid-cols-2 divide-y divide-white/[0.06] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="p-5 text-center sm:p-6">
              <p className="font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">{s.value}</p>
              <p className="mt-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{t('home.byCat')}</h2>
          <Link to="/robots" className="hidden items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-accent sm:inline-flex">
            {t('home.hero.browse')} <ArrowRightIcon width={13} height={13} />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORIES.map((c, idx) => (
            <Link key={c} to={`/robots?cat=${c}`} className="card group flex flex-col justify-between p-5 hover:-translate-y-0.5">
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-2xl">
                  {CATEGORY_ICONS[c]}
                </span>
                <span className="font-mono text-[11px] text-slate-600">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <div className="mt-5">
                <p className="flex items-center justify-between font-semibold text-white transition-colors group-hover:text-accent">
                  <span>{t(`cat.${c}`)}</span>
                  <ArrowRightIcon width={13} height={13} className="-translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </p>
                <p className="mt-1 font-mono text-xs text-slate-500">{t('home.catCount').replace('{n}', String(ROBOTS.filter((r) => r.category === c).length))}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {hot.length > 0 && (
        <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{t('home.hot')}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {hot.map((g) => (
              <Link key={g[0].id} to={`/compare?ids=${g.map((r) => r.id).join(',')}`} className="card group flex flex-col justify-between p-5 hover:-translate-y-0.5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 text-[11px] font-medium text-accent">
                    {CATEGORY_ICONS[g[0].category]} {t(`cat.${g[0].category}`)}
                  </span>
                  <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-2 text-[15px] font-semibold text-white">
                    {g.map((r, i) => (
                      <span key={r.id} className="flex items-center gap-2">
                        {i > 0 && (
                          <span className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-400">
                            {t('home.vs')}
                          </span>
                        )}
                        {displayName(r, locale)}
                      </span>
                    ))}
                  </p>
                </div>
                <p className="mt-5 flex items-center gap-1 border-t border-white/[0.06] pt-3.5 text-xs font-medium text-slate-400 transition-colors group-hover:text-accent">
                  {t('home.compareNow')} <ArrowRightIcon width={12} height={12} className="transition-transform group-hover:translate-x-0.5" />
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="card group relative overflow-hidden p-7 sm:p-9">
            <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_bottom_right,#000,transparent_70%)]" />
            <div className="pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-accent-2/15 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-accent-2/30 bg-accent-2/10 px-2 py-0.5 font-mono text-[11px] font-medium text-indigo-300">
                  VLA · WM
                </span>
                <span className="font-mono text-xs text-slate-500">{AI_MODELS.length}</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white">{t('home.models.title')}</h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-400">
                {t('home.models.desc')
                  .replace('{v}', String(vlaCount))
                  .replace('{vla}', t('kind.vla'))
                  .replace('{w}', String(wmCount))
                  .replace('{wm}', t('kind.world-model'))}
              </p>
              <Link to="/models" className="btn-secondary mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold">
                {t('home.models.enter')} <ArrowRightIcon width={13} height={13} />
              </Link>
            </div>
          </div>

          <div className="card group relative overflow-hidden p-7 sm:p-9">
            <div className="bg-dot-matrix pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_bottom_right,#000,transparent_70%)]" />
            <div className="pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                  DATA · TELEOP
                </span>
                <span className="font-mono text-xs text-slate-500">{DATASETS.length + COLLECTION_DEVICES.length}</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-white">{t('home.datasets.title')}</h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-400">
                {t('home.datasets.desc')
                  .replace('{d}', String(DATASETS.length))
                  .replace('{c}', String(COLLECTION_DEVICES.length))}
              </p>
              <Link to="/datasets" className="btn-secondary mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold">
                {t('home.datasets.enter')} <ArrowRightIcon width={13} height={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{t('home.news.title')}</h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
              <span className="live-dot text-emerald-400" />
              {t('news.dailyBadge').replace('{d}', LATEST_NEWS_DATE)}
            </span>
          </div>
          <Link to="/news" className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-opacity hover:opacity-80">
            {t('home.news.enter')} <ArrowRightIcon width={13} height={13} />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {latestNews.map((item) => (
            <a key={item.id} href={item.sourceUrl} target="_blank" rel="noreferrer" className="card group flex flex-col justify-between p-5 hover:-translate-y-0.5">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-md border border-accent/25 bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">
                    {t(`newscat.${item.category}`)}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{item.publishedAt}</span>
                </div>
                <h3 className="mt-3 line-clamp-2 text-[15px] leading-snug font-semibold text-white transition-colors group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">{item.summary}</p>
              </div>
              <p className="mt-4 border-t border-white/[0.06] pt-3 text-xs text-slate-500">
                {displayManufacturer({ manufacturer: item.company, manufacturerZh: item.companyZh }, locale)}
                <span className="mx-1.5 text-slate-700">·</span>
                {item.sourceName}
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{t('home.deployments.title')}</h2>
          <Link to="/deployments" className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-opacity hover:opacity-80">
            {t('home.deployments.enter')} <ArrowRightIcon width={13} height={13} />
          </Link>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {featuredDeployments.map((item) => (
            <Link key={item.id} to="/deployments" className="card group flex flex-col justify-between p-5 hover:-translate-y-0.5">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="rounded-md border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[11px] font-medium text-emerald-300">
                    {t(`depstage.${item.stage}`)} · {t(`depsector.${item.sector}`)}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{item.date}</span>
                </div>
                <h3 className="mt-3 line-clamp-2 text-[15px] leading-snug font-semibold text-white transition-colors group-hover:text-accent">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">{item.summary}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3">
                {item.metrics.slice(0, 2).map((m) => (
                  <span key={m} className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300">{m}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="card relative overflow-hidden p-8 text-center sm:p-12">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-accent/[0.08] blur-[80px]" />
          <div className="relative">
            <h2 className="text-2xl font-bold tracking-tight text-white">{t('home.cta.title')}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">{t('home.cta.desc')}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-primary rounded-xl px-6 py-2.5 text-sm font-semibold">{t('home.cta.learn')}</Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn-secondary rounded-xl px-6 py-2.5 font-mono text-sm font-medium">{CONTACT_EMAIL}</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
