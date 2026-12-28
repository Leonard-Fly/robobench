import { useLocation, useNavigate } from 'react-router-dom';
import { useCompare } from '../context/useCompare';
import { displayName } from '../i18n/localizeData';
import { useLocale } from '../i18n/useLocale';
import { useLocalData } from './useLocalData';
import { XIcon } from './Icons';

export default function CompareBar() {
  const { locale, t } = useLocale();
  const { getRobot, getModel, getDataset, getDevice } = useLocalData();
  const { state, remove, clear } = useCompare();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const n = state.ids.length;
  const hidden = n === 0 || pathname === '/compare';
  const go = () =>
    nav(
      state.type === 'robot'
        ? `/compare?ids=${state.ids.join(',')}`
        : state.type === 'model'
          ? '/models'
          : '/datasets',
    );
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-3 transition-all duration-300 sm:px-6 sm:pb-5 ${
        hidden ? 'pointer-events-none translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-3 rounded-2xl border border-white/15 bg-surface/90 p-3 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-400">{t('bar.label')}</span>
          {state.ids.map((id) => {
            const item =
              state.type === 'robot'
                ? getRobot(id)
                : state.type === 'model'
                  ? getModel(id)
                  : state.type === 'dataset'
                    ? getDataset(id)
                    : getDevice(id);
            const name = item ? displayName(item, locale) : undefined;
            return (
              <span key={id} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-slate-200">
                {name ?? id}
                <button type="button" onClick={() => remove(id)} aria-label={t('common.remove')} className="text-slate-500 transition-colors hover:text-white">
                  <XIcon width={12} height={12} />
                </button>
              </span>
            );
          })}
        </div>
        <button type="button" onClick={clear} className="text-xs text-slate-400 transition-colors hover:text-white">
          {t('common.clear')}
        </button>
        <button
          type="button"
          onClick={go}
          className="btn-primary rounded-lg px-4 py-2 text-xs font-semibold sm:text-sm"
        >
          {n < 2 && state.type === 'robot' ? t('bar.goAdd') : t('bar.start').replace('{n}', String(n))}
        </button>
      </div>
    </div>
  );
}
