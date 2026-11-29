import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { LegalHero, SiteFooter, SiteHeader } from '@/components/site-chrome';

export const metadata = pageMetadata(
  'privacy',
  'プライバシーポリシー | SOFT TENNIS SPARK',
  'ソフトテニススパークにおけるゲームデータ、Game Center、Epic Online Services、利用状況の分析、広告、App内課金の情報の取り扱いについて。',
);

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <SiteHeader currentPage="/privacy" />
      <div className="document-shell">
        <LegalHero
          eyebrow="PRIVACY POLICY"
          title="プライバシーポリシー"
          description="SOFT TENNIS SPARK（以下「本アプリ」）における、利用者情報の取扱いを説明します。"
        />

        <aside className="document-summary" aria-label="概要">
          <p>
            <strong>基本方針</strong>
          </p>
          <p>
            ゲームの進行データは原則として端末内に保存されます。iOS版は通信対戦にGame
            Center、購入の確認にAppleおよびRevenueCat、広告表示にGoogle
            AdMob、更新配信にExpoを利用します。一部のiOS版では、使いやすさの改善にGoogle Analytics for Firebaseを利用します。
          </p>
        </aside>

        <article className="document-body">
          <p className="updated">
            制定：2026年9月4日 ／ 最終更新：2026年11月30日
          </p>

          <section>
            <h2>Androidクローズドテスト版の情報の取扱い</h2>
            <p>
              Androidクローズドテスト版は、プロフィール、操作・表示などの設定、練習記録、ゲームの進行状況を端末内に保存します。通信対戦では、ゲスト認証、部屋の作成・検索および試合通信にEpic Online Services（EOS）を利用します。接続時にはゲスト識別子とIPアドレスなどの接続情報がEOSで処理されます。対戦中は、試合の同期に必要な操作・試合状態と、名前や装備などのゲーム内プロフィールが対戦相手とやり取りされます。
            </p>
            <p>
              端末同士が直接接続する場合は、接続に必要なIPアドレスが対戦相手の端末に伝わることがあります。EOSのサービスは、リクエスト元のIPアドレスを記録する場合があり、Epicの説明ではこのログは30日間保管されます。
              <a href="https://dev.epicgames.com/docs/epic-online-services/eos-overview">Epic Online Servicesのデータ保管の説明</a>
            </p>
            <p>
              リプレイや共有用画像は端末内で作成します。共有を選ぶと、選択したアプリに画像・動画と共有文が渡ります。Androidの設定から本アプリのストレージを消去するか、アプリをアンインストールすると、端末内の保存データを削除できます。通信対戦に関する情報の取扱いや削除については、このページの窓口からお問い合わせください。Epicアカウントを使うフレンド機能、ランキング、広告、アプリ内購入、クラウド保存は、このテスト版の対象外です。以下の説明はiOS版を対象とします。
            </p>
          </section>

          <section>
            <h2>1. 収集・保存する情報</h2>
            <h3>端末内に保存される情報</h3>
            <p>
              本アプリは、ゲームの提供と設定の維持のため、次の情報を端末内に保存します。これらは通常、運営者のサーバーへ送信されません。
            </p>
            <ul>
              <li>
                アプリ内のユーザー名、性別・見た目・利き手、選手の育成状態
              </li>
              <li>ゲームの進行状況、練習の自己ベスト、チュートリアルの完了状況</li>
              <li>操作・音量・表示などの設定</li>
              <li>ゲーム内コイン、装備、ショップおよび所持品の状態</li>
              <li>購入済みアイテムの利用状態を確認するための端末内情報</li>
              <li>
                ランキングに送信する累計勝利ポイント・練習記録と未送信の状態、直近の通信中断理由
              </li>
            </ul>
            <p>
              本アプリを削除した場合、端末内のデータも削除され、復元できないことがあります。
            </p>
          </section>

          <section>
            <h2>2. Game Centerを利用する場合</h2>
            <p>
              通信対戦はAppleのGame Centerを使用します。利用者がGame
              Centerへサインインし通信対戦を開始した場合、本人確認、対戦相手の検索、リアルタイム対戦のために、Appleが管理するプレイヤー識別子、表示名、対戦接続情報などが処理されます。
            </p>
            <p>
              シングルス・ダブルスの通信対戦では、アプリ内で入力したユーザー名、性別・見た目・利き手、装備・育成状態、プレイヤーの位置、打球・得点の状態、選択したスタンプなど、試合に必要な情報が参加者の端末との間で送受信されます。ユーザー名は対戦参加者に表示されるため、本名や連絡先などの個人情報を含めないでください。本アプリの運営者は独自の対戦サーバーを運用しておらず、対戦履歴を独自サーバーへ保存しません。
            </p>
            <p>
              ランキングには、ランダム対戦の成績（従来版では累計勝利ポイント、ランクマッチ対応版ではシーズンRP）と、6種類の練習の成功数・連続成功数の記録をAppleのGame
              Centerへ送信します。ランキング上の表示名はGame
              Centerの表示名を使用し、アプリ内の自由入力名や装備プロフィールはランキング用に公開しません。表示名、順位、ポイントなどはGame
              Centerの機能と公開範囲に従って他の利用者に表示されます。端末内データの削除だけで、Apple側のランキング記録が削除されるとは限りません。
            </p>
            <p>ランクマッチ対応版では、旧通算ポイントを使った初回移行の重複を防ぐため、移行済みかどうかをGame Centerに記録します。この記録はランキング画面には表示されません。</p>
          </section>

          <section>
            <h2>3. App内課金を利用する場合</h2>
            <p>
              App内課金はAppleのStoreKitとRevenueCatを使用します。RevenueCatは、アプリ利用者を区別する識別子、商品ID、購入履歴・取引情報、利用権の状態、端末・アプリの技術情報などを、購入の確認・提供・復元のために処理します。購入処理、支払情報および取引の管理はAppleが行います。本アプリは、購入対象の商品ID、購入・復元の結果、利用権を反映するために必要な取引情報を受け取ることがあります。運営者がクレジットカード番号や銀行口座などの決済情報を取得・保存することはありません。
            </p>
          </section>

          <section>
            <h2>4. アプリ更新サービス</h2>
            <p>
              本アプリは、更新データを配信するためExpoの更新サービスを利用します。更新の確認・取得時に、IPアドレス、端末やOSの種類、アプリおよび更新のバージョン、通信日時などの技術情報がサービス提供者により処理される場合があります。
            </p>
          </section>

          <section>
            <h2>iOS版の利用状況の分析</h2>
            <p>
              Google Analytics for Firebaseを搭載したiOS版では、アプリの利用状況や不具合を把握し、ゲームの改善に役立てるため、チュートリアルの進み具合、練習や試合の開始・終了、対戦募集や接続の成否、広告報酬や購入画面の操作・結果、共有機能の利用などを記録します。アプリやOSのバージョン、端末の種類、アプリのインスタンスを区別する識別情報、通信情報から推定されるおおよその地域、アプリ内購入に関するイベントなどが、Googleのサービスで処理される場合があります。分析用イベントに、アプリ内の自由入力名、Game Centerの識別子、スタンプの本文、共有する画像や動画は含めません。
            </p>
            <p>
              本アプリは、この分析用SDKで広告識別子（IDFA）を使わず、分析データを広告のパーソナライズに使用しない設定にしています。広告配信サービスによる情報の取扱いは、次の項目をご覧ください。
            </p>
          </section>

          <section>
            <h2>5. 広告と端末権限</h2>
            <p>
              本アプリはGoogle
              AdMobを使用し、バナー広告、自動表示の動画広告、利用者が選択して視聴する報酬付き広告を提供します。現在の実装では非パーソナライズ広告をリクエストしますが、情報の収集が一切行われないという意味ではありません。広告SDKはIPアドレス（おおよその位置の推定を含む）、端末やアプリの識別情報、広告の表示・操作情報、診断情報などを、広告配信・効果測定・不正防止等のために処理する場合があります。地域や同意状態に応じて同意画面を表示し、広告のプライバシー設定から選択を見直せます。
            </p>
          </section>

          <section>
            <h2>端末の動きとフレンド情報</h2>
            <p>
              起動画面からゲーム画面へ切り替わる際、端末の向きを確認するために加速度センサーを短時間使用します。センサーの測定値は保存・外部送信せず、FPS視点のカメラ操作にも使用しません。また、友達との初回対戦報酬の確認にGame
              Centerのフレンド情報を利用します。フレンド情報へのアクセスを許可しなくても対戦できます。報酬の重複を防ぐため、本人と相手の識別子をハッシュ化した受取履歴を端末内に保存し、生の識別子やフレンドのプロフィールは永続保存しません。
            </p>
          </section>
          <section>
            <h2>6. 利用目的</h2>
            <p>
              本ポリシーに記載する情報は、ゲームの進行と設定の保存、通信対戦とランキング、購入内容の提供・復元、広告配信と効果測定・不正防止、アプリおよび本サイトの配信・更新、利用状況の分析とゲームの改善、不具合対応とお問い合わせへの返信のために利用します。
            </p>
          </section>

          <section>
            <h2>7. 保存期間と削除</h2>
            <p>
              端末内のゲームデータは、利用者が本アプリを削除するか、該当データを初期化するまで保存されます。Apple、Google、RevenueCatおよびExpoが処理する情報の保存期間は、各サービスの規定に従います。Game
              Centerの利用停止やApple
              Accountに関する管理は、iOSの設定およびAppleの窓口から行えます。
            </p>
          </section>

          <section>
            <h2>8. お子さまの利用</h2>
            <p>
              アプリ内のユーザー名には、本名、住所、メールアドレスなどを入力しないでください。お子さまが利用する場合は、通信対戦でユーザー名が他の参加者に表示されることをご確認ください。Game
              CenterおよびApp内課金の利用には、Apple
              Accountのファミリー設定や購入承認など、保護者の管理機能をご利用ください。
            </p>
          </section>

          <section>
            <h2>9. 安全管理</h2>
            <p>
              本アプリは、取り扱う情報を必要最小限にし、OSおよび各サービスが提供する保護機能を用いて、不正アクセス、漏えい、改ざんなどの防止に努めます。ただし、インターネット通信の完全な安全性を保証するものではありません。
            </p>
          </section>

          <section>
            <h2>10. 外部サービスのポリシー</h2>
            <p>
              Apple、Google、RevenueCat、Expoおよび本サイトの配信に利用するGitHubによる情報の取扱いについては、各社の最新のポリシーをご確認ください。
            </p>
            <ul className="link-list">
              <li>
                <a
                  href="https://policies.google.com/privacy?hl=ja"
                  target="_blank"
                  rel="noreferrer"
                >
                  Googleプライバシーポリシー
                </a>
              </li>
              <li>
                <a
                  href="https://www.revenuecat.com/privacy/"
                  target="_blank"
                  rel="noreferrer"
                >
                  RevenueCat Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub General Privacy Statement
                </a>
              </li>
              <li>
                <a
                  href="https://www.apple.com/jp/legal/privacy/jp/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Appleプライバシーポリシー
                </a>
              </li>
              <li>
                <a
                  href="https://www.apple.com/legal/internet-services/itunes/jp/terms.html"
                  target="_blank"
                  rel="noreferrer"
                >
                  Appleメディアサービス利用規約（Game Centerを含む）
                </a>
              </li>
              <li>
                <a
                  href="https://expo.dev/privacy"
                  target="_blank"
                  rel="noreferrer"
                >
                  Expo Privacy Policy
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2>11. 本ポリシーの変更</h2>
            <p>
              機能の変更や法令への対応などにより、本ポリシーを変更することがあります。重要な変更がある場合は、本ページまたは本アプリ内で分かりやすくお知らせします。
            </p>
          </section>

          <section>
            <h2>12. お問い合わせ</h2>
            <p>
              メールでお問い合わせいただいた場合、運営者はメールアドレス、メールに含まれるお名前、お問い合わせ内容や添付資料を受け取ります。これらは返信・調査・対応記録のために必要な範囲で利用・保管し、不要となった情報は適切に削除します。パスワードや決済情報などは送信しないでください。お問い合わせ情報の確認・削除のご相談も、同じ窓口で受け付けます。
            </p>
            <p>
              本ポリシーおよび本アプリに関するお問い合わせ方法は、
              <Link href="/support">サポートページ</Link>をご確認ください。
            </p>
          </section>
          <section>
            <h2>13. 本サイトについて</h2>
            <p>
              本サイトはGitHub
              Pagesで公開しています。アクセス時には、IPアドレスなどの技術情報がGitHubによりサービス提供・安全性確保等のために処理される場合があります。本サイトには独自の広告やアクセス解析ツールを設置していません。
            </p>
          </section>
        </article>
      </div>
      <SiteFooter />
    </main>
  );
}
