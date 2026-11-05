import BeforeAfterSlider from './BeforeAfterSlider';

type ComparisonExample = {
  title: string;
  description: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  isPro?: boolean;
};

type ComparisonShowcaseProps = {
  examples: readonly ComparisonExample[];
};

export default function ComparisonShowcase({ examples }: ComparisonShowcaseProps) {
  return (
    <section className="animate-fade-in-up mb-10 sm:mb-12 md:mb-14" style={{ animationDelay: '0.16s' }}>
      <div className="mx-auto max-w-5xl rounded-2xl border border-slate-200/70 bg-white/80 p-5 shadow-soft backdrop-blur-sm sm:p-7 md:p-8">
        <div className="mb-6 text-center sm:mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">Before / After</p>
          <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            背景透過・背景合成の仕上がり例
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            本ツールで処理した元画像と出力です。各画像のスライダーを動かして変化を確認できます。
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {examples.map((example) => (
            <BeforeAfterSlider key={example.title} {...example} />
          ))}
        </div>
        <p className="mt-6 text-left text-sm leading-relaxed text-slate-600">
          仕上がりは画像によって異なります。髪の毛や毛皮の細部、透明なガラス、被写体と背景の色が近い部分では、背景が残ったり被写体の一部が欠けたりする場合があります。
          保存前に輪郭を拡大して確認し、必要に応じて切り抜きの修正機能で調整してください。高精度モードでも完全な切り抜きを保証するものではありません。
        </p>
      </div>
    </section>
  );
}
