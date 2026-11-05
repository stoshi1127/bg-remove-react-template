import Link from 'next/link';
import {
  MAX_UPLOAD_MB, FREE_MAX_MP, FREE_OUTPUT_MAX_SIDE,
  PRO_MAX_UPLOAD_BYTES, PRO_MAX_MP, PRO_MAX_SIDE, PRO_OUTPUT_MAX_SIDE,
} from '@/lib/image/clientLimits';

// Server Component: 操作前の案内をJavaScriptに依存せず初期HTMLへ出力する。
export default function ServiceGuide() {
  return (
    <section aria-labelledby="service-guide-title" className="mb-12 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left sm:p-8">
      <h2 id="service-guide-title" className="text-xl font-bold text-slate-900 sm:text-2xl">画像選択から保存までの使い方</h2>
      <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-relaxed text-slate-700 sm:text-base">
        <li>「ファイルを選択」から画像を選びます。PCではドラッグ＆ドロップも使えます。HEIC／HEIFは選択後にブラウザで変換されます。</li>
        <li>標準切り抜きと透明の背景を選び、「背景を透過する」を押します。白などの単色やテンプレート背景を選ぶと、切り抜いた画像を背景に合成できます。</li>
        <li>結果を確認し、各画像の「保存」でPNGをダウンロードします。複数枚は「すべてダウンロード (.zip)」でまとめて保存できます。透明な部分は市松模様で表示されます。</li>
      </ol>
      <h3 className="mt-7 text-lg font-semibold text-slate-900">対応形式と無料・Proの制限</h3>
      <dl className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
        <div>
          <dt className="font-semibold">入力・枚数</dt>
          <dd>JPG／JPEG、PNG、WebP、HEIC／HEIFに対応し、一度に選べる画像は最大30枚です。端末のメモリや画像形式によっては読み込めない場合があります。</dd>
        </div>
        <div>
          <dt className="font-semibold">無料（登録不要）</dt>
          <dd>標準の背景透過、単色・テンプレート背景との合成、PNG・ZIP保存を利用できます。送信上限は1枚{MAX_UPLOAD_MB}MB・{FREE_MAX_MP}MP（メガピクセル）です。超える場合は圧縮して続けるかProを選べます。圧縮すると解像度や画質が下がります。通常の保存画像は長辺最大{FREE_OUTPUT_MAX_SIDE.toLocaleString('ja-JP')}pxです。</dd>
        </div>
        <div>
          <dt className="font-semibold">Pro（月額780円）</dt>
          <dd>1枚{PRO_MAX_UPLOAD_BYTES / 1024 / 1024}MB・{PRO_MAX_MP}MP・各辺{PRO_MAX_SIDE.toLocaleString('ja-JP')}pxまでの画像を扱えます。通常の保存画像は長辺最大{PRO_OUTPUT_MAX_SIDE.toLocaleString('ja-JP')}pxです。高精度切り抜き、任意の背景画像、高解像度化などを利用でき、プレミアムAI機能（背景生成・自然な合成・高解像度化）は合計月30回までです。詳しくは<Link href="/#pro" className="text-blue-700 underline">料金・プラン</Link>をご覧ください。</dd>
        </div>
      </dl>
      <h3 className="mt-7 text-lg font-semibold text-slate-900">画像はどこで処理されますか？</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
        背景透過は端末内だけで完結する処理ではありません。実行時に画像を当サービスのAPIと外部のReplicateへ送信してAI処理します。
        公開サービスでは入力画像や処理結果の配信にVercel Blobの一時保存を利用します。Blobの画像はURLを知る人がアクセスできる形式です。
        入力画像は処理後に削除を試み、残った入力画像と処理結果は定期削除の対象になります。リストからの削除はサーバー上の即時削除を意味しません。
        保存・削除と送信先の詳細は<Link href="/privacy-policy" className="text-blue-700 underline">プライバシーポリシー</Link>をご確認ください。
      </p>
    </section>
  );
}
