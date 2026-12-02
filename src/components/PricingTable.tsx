'use client';

import { useEffect, useRef } from 'react';
import { MAX_UPLOAD_MB, FREE_MAX_MP, PRO_MAX_UPLOAD_BYTES, PRO_MAX_MP, PRO_MAX_SIDE } from '@/lib/image/clientLimits';
import { trackAnalyticsEvent } from '@/lib/analytics/events';

type PricingTableVariant = 'compact' | 'full';

type PricingTableProps = {
  variant?: PricingTableVariant;
  source: 'top_cta' | 'account';
  className?: string;
  renderProCta?: () => React.ReactNode;
  currentPlan?: 'guest' | 'free' | 'pro';
};

// 比較する機能リスト。Stitchのデザインに合わせて表示する
const FEATURES = [
  { label: '広告', free: '表示する場合あり', pro: 'なし' },
  { label: '切り抜きの精度', free: '標準', pro: '標準・高精度' },
  { label: '送信する画像', free: `1枚約${MAX_UPLOAD_MB}MB・${(FREE_MAX_MP * 100).toLocaleString('ja-JP')}万画素まで。超える場合は圧縮できます。`, pro: `1枚約${PRO_MAX_UPLOAD_BYTES / 1024 / 1024}MB・${(PRO_MAX_MP * 100).toLocaleString('ja-JP')}万画素まで。縦・横ともに${PRO_MAX_SIDE.toLocaleString('ja-JP')}ピクセル以内。` },
  { label: '背景の変更', free: '単色・テンプレート', pro: '単色・テンプレート・手持ちの画像' },
  { label: '切り抜き後の修正', free: 'ブラシで修正できる', pro: 'ブラシで修正できる' },
];

export default function PricingTable({
  variant = 'full', // variantは現状維持（将来のための拡張用）
  source,
  className = '',
  renderProCta,
  currentPlan = 'guest',
}: PricingTableProps) {
  const viewedRef = useRef(false);
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = tableRef.current;
    if (!element || viewedRef.current) return;

    const recordView = () => {
      if (viewedRef.current) return;
      viewedRef.current = true;
      trackAnalyticsEvent('pricing_table_view', { event_source: source });
    };

    if (typeof IntersectionObserver === 'undefined') {
      recordView();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5)) {
          recordView();
          observer.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [source]);

  const features = variant === 'compact' ? FEATURES.slice(0, 4) : FEATURES;

  return (
    <div ref={tableRef} className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch ${className}`} role="region" aria-label="無料プランとProプランの比較">
      {/* Free Plan Card */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8 flex flex-col h-full">
        <div className="mb-6 md:mb-8">
          <h2 className="text-xl font-bold mb-2">無料プラン</h2>
          <p className="text-slate-500 text-sm">登録不要で背景透過・切り抜き修正・ZIP保存</p>
          <div className="mt-4 md:mt-6">
            <span className="text-3xl md:text-4xl font-bold text-gray-900">無料</span>
          </div>
        </div>
        <div className="flex-grow space-y-3 md:space-y-4 mb-6 md:mb-8">
          {features.map((feature) => (
            <div key={`free-${feature.label}`} className="grid grid-cols-[auto_1fr] items-start gap-3 py-2 border-b border-slate-100">
              <span className="text-slate-600 flex items-center gap-2 text-sm md:text-base">
                <span aria-hidden="true" className="material-symbols-outlined text-sm text-slate-400 sm:text-base">check</span>
                {feature.label}
              </span>
              <span className="min-w-0 text-right text-sm font-medium text-slate-800 md:text-base">{feature.free}</span>
            </div>
          ))}
        </div>
        {currentPlan !== 'pro' && (
          <div className="w-full py-3 md:py-4 rounded-xl border-2 border-slate-200 font-bold text-center text-sm md:text-base bg-slate-50/50">
            {currentPlan === 'free' ? (
              <span className="text-slate-600">現在のプラン</span>
            ) : (
              <span className="text-slate-500">無料で試せる</span>
            )}
          </div>
        )}
      </div>

      {/* Pro Plan Card (Highlighted) */}
      <div className="relative bg-white rounded-xl shadow-xl border-2 border-pro-orange p-6 md:p-8 flex flex-col h-full transform md:scale-[1.02] transition-transform">
        <div className="mb-6 md:mb-8">
          <h2 className="text-xl font-bold mb-2 flex items-center gap-2 text-gray-900 justify-center">
            Proプラン
            <span className="material-symbols-outlined text-pro-orange" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
          </h2>
          <div className="mt-4 md:mt-6">
            <span className="text-3xl md:text-4xl font-bold text-pro-orange">月額780円</span>
            <p className="text-sm text-slate-600">税込・毎月自動更新</p>
          </div>
        </div>
        <div className="flex-grow space-y-3 md:space-y-4 mb-6 md:mb-8">
          {features.map((feature) => (
            <div key={`pro-${feature.label}`} className="grid grid-cols-[auto_1fr] items-start gap-3 py-2 border-b border-orange-50">
              <span className="text-slate-600 flex items-center gap-2 font-medium text-sm md:text-base">
                <span className="material-symbols-outlined text-sm sm:text-base text-pro-orange" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                {feature.label}
              </span>
              <div className="text-right">
                <span className="font-bold text-gray-800 text-sm md:text-base">{feature.pro}</span>
              </div>
            </div>
          ))}
        </div>
        {renderProCta && (
          <div className="mt-auto">
            {renderProCta()}
          </div>
        )}
      </div>
    </div>
  );
}
