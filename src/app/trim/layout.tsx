import type { Metadata } from 'next';

const siteName = 'イージートリミング';
const description = '写真の必要な部分をブラウザで無料トリミングし、PNGで保存できます。正方形などの比率を選べて、iPhoneのHEIC写真も自動で変換します。';

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bg.quicktools.jp';
  const pageUrl = `${siteUrl}/trim`;
  const title = `無料の画像トリミング・HEIC対応｜${siteName}`;

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: '/trim' },
    keywords: [
      '画像トリミング',
      '無料',
      'オンライン',
      'ブラウザ',
      'HEIC',
      '画像切り抜き',
      'SNSアイコン',
      'メルカリ',
      'Instagram',
      'QuickTools',
    ],
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: 'QuickTools',
      locale: 'ja_JP',
      images: [
        { url: '/ogp-main.jpg', width: 1200, height: 630, alt: 'マグカップを使ったQuickToolsの背景透過イメージ' },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: '/ogp-main.jpg', alt: 'マグカップを使ったQuickToolsの背景透過イメージ' }],
    },
  };
}

export default function TrimLayout({ children }: { children: React.ReactNode }) {
  return children;
} 
