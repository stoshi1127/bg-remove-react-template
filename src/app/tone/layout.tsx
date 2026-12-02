/**
 * EasyTone専用レイアウト
 */

import { ReactNode } from 'react';
import Script from 'next/script';

interface ToneLayoutProps {
  children: ReactNode;
}

export default function ToneLayout({ children }: ToneLayoutProps) {
  return (
    <>
      {/* EasyTone専用の構造化データ */}
      <Script id="easytone-structured-data" type="application/ld+json" strategy="afterInteractive">
        {`
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "イージートーン",
            "alternateName": "イージートーン - かんたん色調整（色調補正）",
            "description": "写真を選び、好みの仕上がりを選ぶ2ステップ。複数の写真の明るさや色味をブラウザで無料で一括調整できます。HEIC写真の読み込みはブラウザにより異なります。",
            "url": "https://bg.quicktools.jp/tone",
            "applicationCategory": "MultimediaApplication",
            "operatingSystem": "Web Browser",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "JPY"
            },
            "author": {
              "@type": "Organization",
              "name": "QuickTools",
              "url": "https://bg.quicktools.jp"
            },
            "publisher": {
              "@type": "Organization",
              "name": "QuickTools",
              "url": "https://bg.quicktools.jp"
            },
            "featureList": [
              "画像の色調整（色調補正）",
              "複数画像一括処理",
              "仕上がりを選べる",
              "処理前に仕上がりを確認できる"
            ],
            "softwareHelp": {
              "@type": "CreativeWork",
              "url": "https://bg.quicktools.jp/tone#help"
            }
          }
        `}
      </Script>
      
      {children}
    </>
  );
}