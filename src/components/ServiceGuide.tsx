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
        <li>「ファイルを選択」から写真を選びます。iPhoneのHEIC・HEIF写真は自動で変換されます。</li>
        <li>「背景を透過する」を押します。背景を変えたい場合は、白などの単色やテンプレートを選べます。</li>
        <li>気になる輪郭は「切り抜きを修正」からブラシで手直しできます。</li>
        <li>「保存」でPNGをダウンロードします。複数枚は「すべてダウンロード」で1つのZIPファイルにまとめられます。</li>
      </ol>
      <h3 className="mt-7 text-lg font-semibold text-slate-900">対応形式と無料・Proの制限</h3>
      <dl className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
        <div>
          <dt className="font-semibold">入力・枚数</dt>
          <dd>JPG／JPEG、PNG、WebP、HEIC／HEIFに対応し、一度に選べる画像は最大30枚です。端末のメモリや画像形式によっては読み込めない場合があります。</dd>
        </div>
        <div>
          <dt className="font-semibold">無料（登録不要）</dt>
          <dd>1枚約{MAX_UPLOAD_MB}MB・{(FREE_MAX_MP * 100).toLocaleString('ja-JP')}万画素まで。上限を超える場合は「圧縮して無料で続ける」を選べます。圧縮すると写真の大きさや画質が変わることがあります。</dd>
        </div>
        <div>
          <dt className="font-semibold">Pro（月額780円）</dt>
          <dd>1枚約{PRO_MAX_UPLOAD_BYTES / 1024 / 1024}MB・{(PRO_MAX_MP * 100).toLocaleString('ja-JP')}万画素まで、縦・横ともに{PRO_MAX_SIDE.toLocaleString('ja-JP')}ピクセル以内の写真を、無料プラン用の圧縮をせずに送信できます。詳しくは<Link href="/#pro" className="text-blue-700 underline">料金・プラン</Link>をご覧ください。</dd>
        </div>
        <div>
          <dt className="font-semibold">保存する画像の大きさ</dt>
          <dd>通常の保存画像は、長い辺が無料で最大{FREE_OUTPUT_MAX_SIDE.toLocaleString('ja-JP')}ピクセル、Proで最大{PRO_OUTPUT_MAX_SIDE.toLocaleString('ja-JP')}ピクセルです。</dd>
        </div>
      </dl>
      <h3 className="mt-7 text-lg font-semibold text-slate-900">画像はどこで処理されますか？</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
        背景透過を実行すると、写真を当サービスと外部の画像処理サービス（Replicate）に送ります。切り抜きの手直しはブラウザで行います。
        公開サービスでは入力画像や処理結果の配信にVercel Blobの一時保存を利用します。Blobの画像はURLを知る人がアクセスできる形式です。
        入力画像は処理後に削除を試み、残った入力画像と処理結果は定期削除の対象になります。リストからの削除はサーバー上の即時削除を意味しません。
        保存・削除と送信先の詳細は<Link href="/privacy-policy" className="text-blue-700 underline">プライバシーポリシー</Link>をご確認ください。
      </p>
    </section>
  );
}
