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
            背景透過の作例
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            スライダーを動かすと、元画像と背景を透過した画像を比較できます。
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          {examples.map((example) => (
            <BeforeAfterSlider key={example.title} {...example} />
          ))}
        </div>
        <p className="mt-6 text-left text-sm leading-relaxed text-slate-600">
          仕上がりは画像によって異なります。髪の毛や毛皮の細部、透明なガラス、被写体と背景の色が近い部分では、背景が残ったり被写体の一部が欠けたりする場合があります。
          輪郭が気になるときは、結果の「切り抜きを修正」で調整できます。
        </p>
      </div>
    </section>
  );
}
