import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { appRelease, releaseDateLabel } from '@/lib/release';
import {
  AlertCircle,
  Gamepad2,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { LegalHero, SiteFooter, SiteHeader } from '@/components/site-chrome';

export const metadata = pageMetadata(
  'support',
  '遊び方・よくある質問 | SOFT TENNIS SPARK',
  'iOS・Android版ソフトテニススパークのダウンロード、操作方法、合言葉・近距離通信での友達対戦、ランクマッチ、保存・引き継ぎとお問い合わせ。',
);

const faqs = [
  { icon: Gamepad2, title: "どの端末で遊べますか？", body: "iOS 16.4以降のiPhone、iPadOS 16.4以降のiPad向けにApp Storeで配信中です。Android版もGoogle Playで配信中です。対応端末はGoogle Playでご確認ください。" },
  { icon: ShoppingBag, title: "無料で遊べますか？", body: "基本プレイ無料で、広告が含まれます。Android版のショップではゲーム内コインを使います。このページの有料商品の購入や購入の復元に関する説明はiOS版向けです。" },
  { icon: Users, title: "友達と対戦するには？", body: "「遠くの友達と」があるバージョンでは、全員で対戦形式と人数を合わせ、同じ5文字の合言葉を入力します。部屋番号が表示される旧バージョンでは、部屋を作った人が6桁の番号を伝えます。合言葉と部屋番号の方式が異なる端末同士では合流できません。" },
  { icon: Users, title: "ランクマッチはどんな仕組みですか？", body: "「誰かと対戦」の勝敗に応じてランクポイント（RP）が増減します。シングルスとダブルスでランクは共通で、近いRPの相手と当たりやすくなります。募集を待つ間は練習できます。" },
  { icon: Users, title: "以前のGame Centerの戦績を引き継ぎたい", body: "以前と同じGame Centerアカウントでサインインしてください。通信に接続すると、対象のランク成績と練習記録を順次引き継ぎます。移行状況はアプリ内の案内をご確認ください。Game Centerからの戦績移行と、クラウドに保存した進行データの引き継ぎは別の機能です。" },
  { icon: Users, title: "練習のランキングは何を競いますか？", body: "サーブ・レシーブ・ストローク・ボレー・スマッシュ・ラリーの6種類について、成功数と連続成功数をそれぞれ競います。ランキングの読み込み・記録の反映にはインターネット接続が必要です。" },
  { icon: Gamepad2, title: "大会でダブルスを遊びたい", body: "大会のダブルス（β版）では、CPUや友達とペアを組み、3段階の難易度に挑戦できます。友達と組む場合は、両者のアプリを最新版に更新してから参加してください。" },
  { icon: Gamepad2, title: "試合結果やリプレイを共有したい", body: "結果画面の共有機能からスコア画像を送れます。リプレイに対応する試合では、ポイントごとのプレーを見返して動画で共有できます。ランク戦績の画像共有にも対応しています。利用できる形式は画面の案内をご確認ください。" },
  { icon: Gamepad2, title: "ハートはいつ消費・回復しますか？", body: "練習はハートを消費せずに遊べます。試合に必要なハート数は各モードの開始画面で、回復までの時間はハート表示で確認できます。ハート無制限の商品を利用中は、対象の試合でハートを消費しません。" },
  { icon: Gamepad2, title: "縦画面で遊びたい", body: "iPhone・Androidは縦画面と横画面、iPadは横画面に対応しています。iPhoneでは視点と操作ボタンの位置・サイズを縦横それぞれに設定できます。ボタン配置を調整するには「レイアウト変更」を開いてください。" },
  { icon: Gamepad2, title: "アップデート後にボタン配置が変わった", body: "1.0.4では操作の反応を改善するため、更新後の初回起動時に縦・横画面のボタン配置と大きさを初期設定に戻しています。「レイアウト変更」から使いやすい配置に再調整できます。" },
  { icon: Gamepad2, title: "基本操作を確認したい", body: "設定の「チュートリアル」で、ストローク・ボレー・スマッシュ・サーブや、視点・移動の操作を練習できます。見本の動きと打つタイミングの合図を参考にしてください。フリック感度・コース感度も調整できます。" },
  { icon: ShoppingBag, title: "広告削除とハート無制限の違いは？", body: "「バナー・自動広告削除」を購入すると、バナーと自動動画広告が表示されなくなります。ハートは通常どおり消費します。「ハート無制限」はハートを消費せずに遊べる別の商品で、広告は削除されません。どちらを購入した場合も、任意視聴の報酬付き広告は利用できます。" },
  { icon: ShoppingBag, title: "24時間ハート無制限について", body: "購入してから24時間、ハートを消費せずに遊べます。自動更新はなく、広告の削除や獲得コインの増額は含まれません。期限なしのハート無制限をお持ちの場合、この商品は購入できません。" },
  { icon: ShoppingBag, title: "購入済みアイテムを復元したい", body: "購入時と同じApple AccountでApp Storeへサインインし、ショップの「購入を復元」を選んでください。購入の復元とゲーム進行の引き継ぎは別の操作です。決済や返金についてはAppleの購入履歴またはAppleサポートをご利用ください。" },
];

export default function SupportPage() {
  return (
    <main id="main-content">
      <SiteHeader currentPage="/support" />
      <div className="document-shell support-shell">
        <LegalHero
          eyebrow="PLAYER SUPPORT"
          title="サポート"
          description="ダウンロード、遊び方、通信対戦、購入についてのよくある質問をまとめています。"
        />

        <div className="support-download"><div className="support-store-links"><a href={appRelease.storeUrl} className="button button-primary">App Storeでダウンロード・更新</a><a href={appRelease.androidStoreUrl} className="button button-google-play">Google Playでダウンロード・更新</a></div><p>iOS版のご案内はバージョン{appRelease.version}に基づいています（{releaseDateLabel(appRelease.checkedAt)}確認）。</p></div>

        <section className="support-notice" id="android" aria-labelledby="android-title">
          <p className="eyebrow">ANDROID</p>
          <h2 id="android-title">Android版をお使いの方へ</h2>
          <p>Google Playからダウンロード・更新できます。対応端末はストアの表示をご確認ください。ゲームを始める際のアカウント連携は任意です。</p>
          <ol>
            <li><strong>遠くの友達と遊ぶ</strong><span>「友達と対戦」から「遠くの友達と」を選び、全員で対戦形式と人数を合わせます。同じ5文字の合言葉を入力し、準備画面で相手の名前を確認してください。</span></li>
            <li><strong>近くの友達と遊ぶ</strong><span>BluetoothとWi-Fiをオンにし、周囲の端末の検出を許可します。Android 12L以前では位置情報の許可も必要です。両方の画面の確認コードが同じ場合に接続してください。</span></li>
            <li><strong>機種変更する</strong><span>元の端末でGoogleアカウントを連携し、自動保存の完了を確認します。新しいAndroid端末で同じGoogleアカウントを選びます。iPhoneから移る場合も、先にiPhoneでGoogleを連携してください。</span></li>
          </ol>
          <Link href="/privacy/#delete" className="intro-more">ゲームアカウント・データの削除依頼</Link>
        </section>

        <section className="support-notice" id="online-help" aria-labelledby="online-help-title">
          <p className="eyebrow">ONLINE SUPPORT</p>
          <h2 id="online-help-title">通信対戦でお困りの方へ</h2>
          <p>通信対戦の改善を随時配信しています。一緒に遊ぶ方も含め、ご利用のストアで最新版へ更新してください。合言葉と部屋番号など、通信方式が異なるバージョン同士では合流できません。</p>
          <ol>
            <li><strong>参加者全員のアプリを更新する</strong><span>以前の通信方式のアプリとは一緒に遊べない場合があります。「遠くの友達と」では対戦形式・人数・合言葉、「近くの友達と」では端末の検出許可と確認コードをご確認ください。</span></li>
            <li><strong>通信状態を確認して開き直す</strong><span>接続や読み込みが進まない場合は、アプリを完全に終了して起動し直してください。必要に応じてWi-Fi・モバイル通信を切り替えてお試しください。</span></li>
            <li><strong>改善しない場合は表示内容を知らせる</strong><span>「誰かと対戦」「友達と対戦」のどちらか、止まる画面、エラー文、発生日時を添えてお問い合わせください。ランキングの問題では、試合終了時の表示も確認してください。</span></li>
          </ol>
          <p>データ保護のため、不具合の確認だけを目的としたアプリの削除はお控えください。<a href="#save-help">保存・引き継ぎの案内</a>もご確認ください。</p>
          <a href="#contact-title" className="intro-more">お問い合わせ先を見る</a>
        </section>

        <section className="faq-grid" aria-label="よくあるご質問">
          {faqs.map(({ icon: Icon, title, body }) => (
            <article key={title}>
              <Icon aria-hidden="true" />
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </section>

        <section className="support-note" id="save-help">
          <AlertCircle aria-hidden="true" />
          <div>
            <h2>データの保存・引き継ぎ</h2>
            <p>
              ゲームの進行データは端末内に保存されます。機種変更に備える場合は、アプリ情報の「データの保存・引き継ぎ」からアカウントを連携し、クラウド保存の完了を確認してください。新しい端末では同じ連携アカウントを使い、アプリ内の案内に沿って保存データを確認します。復元を確認するまでは、元の端末のアプリやデータを削除しないでください。
            </p>
          </div>
        </section>

        <section className="contact-card" aria-labelledby="contact-title">
          <p className="section-number">CONTACT</p>
          <h2 id="contact-title">お問い合わせ</h2>
          <p>
            不具合、ご質問、ご要望は、以下のメールアドレスまでお問い合わせください。アプリのバージョン、端末の機種、OSのバージョン、問題が発生した画面・手順・日時、エラー文を添えていただくと、確認がスムーズです。Google Play版、App Store版、TestFlight版のどれかもお知らせください。パスワードや認証コードは送らないでください。
          </p>
          <a
            className="contact-route"
            href="mailto:appdeveloper.kerukeru@gmail.com"
          >
            appdeveloper.kerukeru@gmail.com
          </a>
        </section>

        <nav className="document-links" aria-label="関連文書">
          <Link href="/privacy">プライバシーポリシー</Link>
          <Link href="/terms">利用規約</Link>
          <a
            href="https://support.apple.com/ja-jp/billing"
            target="_blank"
            rel="noreferrer"
          >
            Appleの購入・請求サポート
          </a>
        </nav>
      </div>
      <SiteFooter />
    </main>
  );
}
