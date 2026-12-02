'use client';

import { useState } from 'react';
import Link from 'next/link';
import GuestProPurchase from './GuestProPurchase';
import PricingTable from './PricingTable';

type ProCtaSectionProps = {
  isLoggedIn: boolean;
  isPro?: boolean;
  billingEnabled?: boolean;
};

export default function ProCtaSection({ isLoggedIn, isPro = false, billingEnabled = true }: ProCtaSectionProps) {
  const [guestPurchaseOpen, setGuestPurchaseOpen] = useState(false);
  return (
    <>
      <div id="pro" className="mb-12 scroll-mt-28">
        <div className="bg-gradient-to-br from-white via-amber-50/30 to-orange-50/50 rounded-2xl border border-amber-100 shadow-sm p-6 md:p-8 lg:p-10 max-w-5xl mx-auto">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 tracking-tight">
              より快適に作業したい方へ
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
              Proでは、広告なしの作業、大きな写真の処理、手持ち画像での背景合成、高精度の背景透過を利用できます。
            </p>
          </div>

          <div className="w-full">
            <PricingTable
              variant="full"
              source="top_cta"
              currentPlan={!isLoggedIn ? 'guest' : isPro ? 'pro' : 'free'}
              renderProCta={billingEnabled ? () => (
                <div className="flex flex-col gap-3 w-full mt-4">
                  {!isLoggedIn ? (
                    <>
                      <GuestProPurchase
                        open={guestPurchaseOpen}
                        onOpenChange={setGuestPurchaseOpen}
                        triggerButton={
                          <button
                            type="button"
                            onClick={() => setGuestPurchaseOpen(true)}
                            className="w-full py-3 md:py-4 bg-pro-orange text-white rounded-xl font-bold shadow-lg shadow-orange-500/30 hover:bg-orange-600 transition-all transform active:scale-95 text-sm md:text-base"
                          >
                            Proを購入する
                          </button>
                        }
                      />
                      <p className="text-center text-xs text-slate-500">
                        Googleアカウントまたはメールアドレスで購入手続きに進めます。
                      </p>
                    </>
                  ) : (
                    <Link
                      href="/account"
                      className="w-full text-center py-3 md:py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-all shadow-sm text-sm md:text-base"
                    >
                      アカウントでプランを管理する
                    </Link>
                  )}
                </div>
              ) : () => (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center text-sm font-medium text-slate-600">
                  現在、Proプランの新規お申し込みは一時停止しています。
                </div>
              )}
            />

          </div>
        </div>
      </div>
    </>
  );
}
