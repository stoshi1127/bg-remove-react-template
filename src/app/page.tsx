import type { Metadata } from 'next';
import BgRemoverMulti from '../components/BgRemover';
import BrandIcon from '../components/BrandIcon';
import ComparisonShowcase from '../components/ComparisonShowcase';
import ServiceGuide from '../components/ServiceGuide';
import ProCtaSection from '../components/ProCtaSection';
import TrackedLink from '../components/TrackedLink';
import { getCurrentUser } from '@/lib/auth/session';
import { isBillingEnabled } from '@/lib/billing/config';

const siteName = 'イージーカット';
const homeTitle = '無料の背景透過・背景削除｜最大30枚を一括処理｜イージーカット';
const homeDescription = 'イージーカットなら、登録不要で最大30枚の写真を一括背景透過。iPhoneのHEIC写真に対応し、切り抜きの手直しやPNG・ZIP保存も無料で使えます。';
const batchUseCases = [
  {
    title: 'EC・商品画像の整形',
    description: '商品写真をまとめて背景削除し、白背景やテンプレ背景に差し替えて出品用画像を揃えられます。',
  },
  {
    title: 'フリマ・オークション出品',
    description: 'スマホで撮った複数写真を一括背景透過し、見やすい商品一覧画像を短時間で作れます。',
  },
  {
    title: 'SNS運用・社内資料づくり',
    description: '人物やモノの切り抜きをまとめて用意し、投稿画像やプレゼン資料の素材づくりを効率化できます。',
  },
];
const comparisonExamples = [
  {
    title: '背景透過の仕上がり例',
    description:
      '街中で撮影した人物の背景を透過した例です。髪や肩の輪郭と、元の背景が取り除かれた部分を比較できます。',
    beforeSrc: '/examples/bg-removal-before.png',
    afterSrc: '/examples/bg-removal-after.png',
    beforeAlt: '街中を背景に撮影した人物写真',
    afterAlt: '街中の背景を透過し人物を残した処理結果',
    beforeLabel: '元画像',
    afterLabel: '背景透過後',
  },
] as const;
const faqItems = [
  {
    question: '登録せず、無料で背景透過できますか？',
    answer: 'はい。イージーカットは登録不要で使える無料の背景削除ツールです。アプリをインストールせず、ブラウザから使えます。背景透過の処理には画像をサーバーへ送信します。',
  },
  {
    question: '複数の写真を一括で背景透過して保存できますか？',
    answer: 'はい。一度に最大30枚を処理できます。1枚ずつPNGで保存するか、複数枚を1つのZIPファイルにまとめて保存できます。',
  },
  {
    question: 'iPhoneのHEIC写真も背景透過できますか？',
    answer: 'はい。iPhoneで撮影したHEIC・HEIF写真も、選ぶとブラウザで自動変換して処理できます。',
  },
  {
    question: '無料でも大きな写真を処理できますか？',
    answer: 'はい。無料プランの上限を超えた写真は「圧縮して無料で続ける」を選べます。圧縮すると写真の大きさや画質が変わることがあります。',
  },
  {
    question: '写真の背景を別の色や画像に変えられますか？',
    answer: '無料で単色やテンプレートの背景を選べます。Proでは手持ちの画像を背景にできます。',
  },
  {
    question: '背景が残ったり、消しすぎたりしたら？',
    answer: '結果の「切り抜きを修正」から、残った背景を消したり、消しすぎた部分を元に戻したりできます。無料で使えます。',
  },
  {
    question: '商用利用できますか？',
    answer: 'はい。商品写真や広告素材にも使えます。元の画像など、利用する素材に必要な権利をお持ちかご確認ください。',
  },
];
const relatedTools = [
  {
    href: '/trim',
    title: '画像トリミングをする',
    description: '背景透過後の写真を、SNSアイコンや商品画像に合う比率で切り取れます。',
    source: 'trim_card',
  },
  {
    href: '/tone',
    title: '写真の色味を調整する',
    description: '商品写真やSNS画像の明るさや色味を整えられます。',
    source: 'tone_card',
  },
];

export async function generateMetadata(): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bg.quicktools.jp';

  return {
    title: homeTitle,
    description: homeDescription,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: '/' },
    keywords: [
      '背景透過サイト',
      '背景削除',
      '画像透過',
      '背景透過 無料',
      '背景透過 ブラウザ',
      '一括背景透過',
      'HEIC',
      'オンライン画像処理',
      '商用利用',
      'イージーカット',
    ],
    authors: [{ name: 'QuickTools' }],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title: homeTitle,
      description: homeDescription,
      url: siteUrl,
      siteName: 'QuickTools',
      locale: 'ja_JP',
      type: 'website',
      images: [
        {
          url: '/ogp-main.jpg',
          width: 1200,
          height: 630,
          alt: 'マグカップの背景透過例とイージーカットの紹介',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: homeTitle,
      description: homeDescription,
      images: [
        {
          url: '/ogp-main.jpg',
          alt: 'マグカップの背景透過例とイージーカットの紹介',
        },
      ],
    },
    other: {
      'theme-color': '#ffffff',
      'msapplication-TileColor': '#2b5797',
    },
  };
}

export default async function Home() {
  const user = await getCurrentUser();
  const billingEnabled = isBillingEnabled();
  const isLoggedIn = !!user;
  const isPro = !!user?.isPro;
  const adUserPlan: 'pro' | 'free' | 'guest' = !user ? 'guest' : user.isPro ? 'pro' : 'free';
  const editorAdPlan = process.env.EDITOR_A8_AD_ENABLED === 'true'
    && process.env.NEXT_PUBLIC_ADS_ENABLED !== 'false'
    && adUserPlan !== 'pro'
    ? adUserPlan
    : undefined;

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: siteName,
    alternateName: 'EasyCut',
    description: homeDescription,
    url: 'https://bg.quicktools.jp',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Web Browser',
    browserRequirements: 'Chrome, Firefox, Safari, Edge対応',
    softwareVersion: '1.0',
    dateCreated: '2025-01-01',
    dateModified: '2026-11-05',
    inLanguage: 'ja',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'JPY',
      availability: 'https://schema.org/InStock',
      description: '登録不要で無料利用を開始できます',
      validFrom: '2025-01-01',
    },
    featureList: [
      '背景透過・背景削除',
      '最大30枚の一括背景透過',
      'iPhoneのHEIC・HEIF写真に対応',
      'ZIPファイル一括ダウンロード',
      'ブラウザで利用・登録不要',
      'ブラシで切り抜きを修正',
      '背景色変更とテンプレート背景',
      '商用利用対応',
      'Proの高精度背景透過',
    ],
    screenshot: 'https://bg.quicktools.jp/ogp-main.jpg',
    creator: {
      '@type': 'Organization',
      name: 'QuickTools',
      url: 'https://bg.quicktools.jp',
    },
    sameAs: ['https://bg.quicktools.jp'],
  };

  const faqStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />

      <section className="bg-white py-10 sm:py-14 md:py-16 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="animate-fade-in-up mb-8 sm:mb-10 md:mb-12">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.24em] text-blue-700 uppercase mb-4">
              画像の背景を切り抜くオンラインツール
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-3 sm:mb-4">
              無料で一括背景透過
            </h1>
            <div className="mb-4 sm:mb-5 flex items-center justify-center gap-3">
              <BrandIcon size={38} className="" />
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-blue-600">
                {siteName}
              </p>
            </div>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
              登録不要で、最大30枚の写真をまとめて背景透過。iPhoneのHEIC写真にも対応します。
              切り抜いた輪郭はブラシで手直しでき、PNGまたはZIPで保存できます。
            </p>

          </div>

          <div id="upload-tool" className="animate-fade-in-up mb-8 sm:mb-10 md:mb-12 scroll-mt-28" style={{ animationDelay: '0.1s' }}>
            <div className="bg-white border-2 border-blue-200 rounded-xl sm:rounded-2xl py-2 sm:py-3 shadow-lg">
              <BgRemoverMulti isPro={isPro} adUserPlan={adUserPlan} editorAdPlan={editorAdPlan} billingEnabled={billingEnabled} />
            </div>
          </div>

          <ServiceGuide />

          <ProCtaSection isLoggedIn={isLoggedIn} isPro={isPro} billingEnabled={billingEnabled} />

          <ComparisonShowcase examples={comparisonExamples} />
        </div>
      </section>

      <div className="bg-white">
        <section className="py-12 sm:py-14 md:py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">背景削除・画像透過でできること</h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                商品画像からSNSの素材づくりを<br/>1ページで進められます。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8">
              <div className="bg-white p-5 sm:p-6 rounded-xl shadow-soft hover-lift">
                <div className="flex items-start">
                  <div className="bg-amber-100 p-3 rounded-xl mr-4">
                    <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="HEIC変換アイコン">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">iPhoneのHEIC写真に対応</h3>
                    <p className="text-gray-600">
                      iPhoneで撮影したHEIC/HEIF形式の画像も自動変換して背景透過処理できます。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 sm:p-6 rounded-xl shadow-soft hover-lift">
                <div className="flex items-start">
                  <div className="bg-teal-100 p-3 rounded-xl mr-4">
                    <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="一括処理アイコン">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">最大30枚を一括で背景透過</h3>
                    <p className="text-gray-600">
                      写真をまとめて背景削除し、1つのZIPファイルにまとめて保存できます。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 sm:p-6 rounded-xl shadow-soft hover-lift">
                <div className="flex items-start">
                  <div className="bg-rose-100 p-3 rounded-xl mr-4">
                    <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="背景カスタマイズアイコン">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">背景を別の色や画像に変更</h3>
                    <p className="text-gray-600">
                      白や木目に加え、レンガ壁、ボケなどの背景を選び、透過後の画像を自然に背景合成できます。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 sm:p-6 rounded-xl shadow-soft hover-lift">
                <div className="flex items-start">
                  <div className="bg-cyan-100 p-3 rounded-xl mr-4">
                    <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="アスペクト比設定アイコン">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8V4h4m12 4V4h-4M4 16v4h4m12-4v4h-4"></path>
                      <rect x="7" y="7" width="10" height="10" rx="1"></rect>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">保存する画像の大きさを選ぶ</h3>
                    <p className="text-gray-600">
                      「16:9」や「4:3」などの定番比率に加え、元画像に合わせる設定や被写体にフィットする設定も選べます。
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-5 sm:p-6 rounded-xl shadow-soft hover-lift border-2 border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-100/50 to-transparent w-32 h-32 transform rotate-45 translate-x-16 -translate-y-16"></div>
                <div className="flex items-start relative z-10">
                  <div className="bg-blue-100 p-3 rounded-xl mr-4 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-label="切り抜き修正アイコン">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                      切り抜きの輪郭を手直し
                    </h3>
                    <p className="text-gray-600">
                      残った背景を消したり、消しすぎた部分を元に戻したりできます。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">一括背景透過が向いているケース</h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                複数枚の写真や素材をまとめて背景削除したい場面で、<br/>作業時間を大きく短縮できます。
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {batchUseCases.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                  <p className="text-xs font-semibold tracking-[0.18em] text-blue-600 uppercase mb-3">利用シーン</p>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">よくある質問</h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                画像の準備や保存、無料プランで使える機能についてご案内します。
              </p>
            </div>
            <div className="space-y-6">
              {faqItems.map(({ question, answer }) => (
                <div key={question} className="bg-white p-6 rounded-xl shadow-soft">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{question}</h3>
                  <p className="text-gray-600">{answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">背景透過の次に使える画像編集ツール</h2>
              <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                サイズ調整や色味補正も、同じサイト内で続けて使えます。<br/>背景透過後の仕上げまで一気に進められます。
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedTools.map((tool) => (
                <TrackedLink
                  key={tool.href}
                  href={tool.href}
                  eventName="related_tool_click"
                  source={tool.source}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.18em] text-blue-600 uppercase mb-3">関連ツール</p>
                      <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-blue-700">{tool.title}</h3>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{tool.description}</p>
                    </div>
                    <div className="mt-1 rounded-full bg-blue-50 p-3 text-blue-600">
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </div>
                  </div>
                </TrackedLink>
              ))}
            </div>
          </div>
        </section>

        <div className="py-8 px-4 text-center">
          <p className="text-gray-600">
            ご不明な点がありましたら、<a href="/privacy-policy" className="text-blue-600 hover:text-blue-700 font-medium">プライバシーポリシー</a>をご確認ください。
          </p>
        </div>
      </div>
    </>
  );
}
