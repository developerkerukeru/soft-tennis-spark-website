# SOFT TENNIS SPARK 公式サイト

アプリ紹介、サポート、プライバシーポリシー、利用規約を掲載するGitHub Pages用サイト。
ゲーム本体とは独立したGitリポジトリです。このディレクトリ内でGit操作してください。

## 公開先

- サイト: https://developerkerukeru.github.io/soft-tennis-spark-website/
- サポートURL: https://developerkerukeru.github.io/soft-tennis-spark-website/support/
- プライバシーポリシーURL: https://developerkerukeru.github.io/soft-tennis-spark-website/privacy/
- 利用規約: https://developerkerukeru.github.io/soft-tennis-spark-website/terms/
- リポジトリ: https://github.com/developerkerukeru/soft-tennis-spark-website
- お問い合わせ: appdeveloper.kerukeru@gmail.com

## 公開方法

`main`へのpushで `.github/workflows/deploy-pages.yml` がNext.jsの静的サイトを生成し、GitHub Pagesへ公開します（実際のworkflow名は同ディレクトリ参照）。ビルド成果物は`out/`です。ゲームソースやExpo生成物は含めません。

ローカルでGitHub Pagesと同じビルドを行う場合（PowerShell）:

```powershell
$env:GITHUB_ACTIONS = 'true'
$env:GITHUB_REPOSITORY = 'developerkerukeru/soft-tennis-spark-website'
npm run build:github
```

`next.config.ts`はGitHubのリポジトリ名からbasePathを決めます。画像も`NEXT_PUBLIC_BASE_PATH`を付けて参照します。公開後はActionsの成功と公開URLの本文反映を確認してください。

## 2026-10-14 更新

- シングルス・4人ダブルス・形式別ランキングの紹介とFAQを現行仕様に更新。
- プライバシーにユーザー名、育成、通信共有、ランキング、お問い合わせ、GitHub Pagesの扱いを反映。
- ロゴは既存のmarketing/instagram素材、ゲーム画像は2026-10-08の開発時実画面を使用。画面が変更される旨を併記。
- 静的ビルド・TypeScript成功。390×844のブラウザーで4ページの導線と表示、トップ・プライバシー・規約の横あふれなしを確認。
- App Store ConnectのURL入力、審査提出、アプリ本体のEAS Update／Buildはこのサイト更新に含まない。

## 2026-11-01 redesign

- Reuses the current landscape/portrait splash artwork from `art/branding/20261101`, current Expo app icon, and game character portraits. No new artwork was synthesized.
- Screenshots: singles/doubles from `art/qa/smooth-rally-20261101`; training, tournament, portrait gameplay and home from `art/qa/portrait-refine-20261101`. All explicitly presented as development screenshots.
- Responsive key art, four-image interactive gallery, training/tournament/online beta, rival lineup, portrait/landscape customization, pre-release product information.
- Preserves existing support/privacy/terms URLs and public contact email.
- Updates privacy disclosures for AdMob, RevenueCat, Game Center friend rewards and motion controls; separates ad removal and unlimited-heart purchase explanations. Does not update App Store Connect declarations.
- Local production static export + TypeScript passed. Browser widths 320, 390, 768, 1440 checked for horizontal overflow. Gallery switching, navigation to all document pages, asset load and console error checks passed. Real iPhone not tested.
- Read vendor references: Google Mobile Ads iOS data disclosure; RevenueCat Apple App Privacy. Formal release date remains unannounced.

## 2026-11-01 日本語・検索情報の見直し

- 見出しと紹介文を具体的な操作・モード・育成・設定の説明へ改稿。抽象的な決め台詞を削除し、ゲーム画面の説明とサポートFAQも自然な表現へ統一。
- 正式名称・日本語名・iPhone向け・配信準備中を本文と検索用説明文に明記。配信予定と基本プレイ無料についてのFAQを追加。
- 4ページに固有のtitle、description、canonical、OG/Twitter情報。既存キービジュアルから1280×592のJPEG共有画像を生成。
- 本文と一致するVideoGame JSON-LDと4 URLのsitemap.xmlを追加。架空の発売日、評価、レビュー、販売情報は追加しない。
- origin直下のrobots.txtは確認時404（プロジェクト配下のrobots.txtではクロール制御できないため追加なし）。Google Search Consoleへの登録・サイトマップ送信・インデックス登録は未実施。検索掲載やAI回答での引用は保証できない。
- Google Search CentralのAI features guidance / OpenAI crawler documentationを参照。特別なAI用ファイルを前提とせず、静的HTMLの本文・見出し・意味の一致を重視。
- 静的ビルド・TypeScript成功。出力HTMLの4ページmetadata、H1、ローカルリンク/画像、JSON-LD parseを検証。ブラウザー320/390/768/1440幅で確認し、小画面の装飾文字のはみ出しを修正。サポート・規約・プライバシーの導線、ギャラリー4種類の切替、console error 0を確認。
- 検証用の記録はgit管理外のwork/seo-verification.json。サイト更新のみ。

## 2026-11-02 ページ単位のヘッダーナビゲーション

- ヘッダーをホーム・サポート・プライバシーポリシー・利用規約の4ページへのリンクに変更。
- 各ページの現在位置をaria-currentと下線・色で表示。モバイルはロゴ下に2列、全リンク44px高。
- 静的ビルド・TypeScript成功。320/390/768/1440幅で全リンク表示と横あふれなし、4ページ遷移と現在位置の一致、console error 0を確認。PC・スマートフォンの画像確認済み。

## 2026-11-02 登場キャラクター更新

- 登場選手を4人から8人へ。ハル／レン／マッハ／レイナ／クロフォード／ルナ／レオ／アマテニスを掲載。名前の下にアプリの異名を表示。
- レイナとルナを追加し、天界大会はアマテニスのみ。クロスノス（旧ノヴァ）とゼニスの紹介・未使用の公開画像を除去。
- 8人の名前・異名をsrc/game/content/catalog.tsと照合、画像を最新のsrc/assets/portraitsから同一ファイルで更新。内部IDを英語名として表示する処理を撤去。
- 静的ビルド／型検査成功、生成HTMLのリンク・素材検証成功。320/390/768/1440幅の横あふれ・キャプションあふれなし。8画像読込、PC4列／スマートフォン2列を目視確認、console error 0。

## 2026-11-23 公開後の内容へ更新

- 日本のApp Store公開情報を2026年11月23日に確認。初回配信2026年11月15日、公開版1.0.1（11月22日）を基準とし、未公開の開発版機能は掲載しない。
- 配信準備中の表記を配信中へ変更し、App Storeのダウンロード・更新リンク、iPhone/iPadと対応OS・言語・無料配信情報を追加。
- 1.0.1のペア募集・再戦・スタンプ・練習ランキング・操作改善を紹介。大会は公開版のシングルス仕様に修正。縦画面画像2点をApp Store掲載画像へ差し替え。
- サポートFAQを公開版に整合（練習ハート不要、大会1個、通信2個、最大5個・10分回復）。プライバシーに練習ランキングとスタンプ、規約に標準EULAへのリンクを追記。
- メタ情報、VideoGame構造化データ、サイトマップの更新日を公開情報に合わせる。
- GitHub Pages用静的ビルド・型検査成功。4ページのmetadata・H1・canonical・ローカルリンク/画像・JSON-LDを検証。ブラウザー320/390/768/1440幅で対象ページの横あふれなし、4ページのナビゲーションとギャラリー切替を確認。スマートフォンのホーム/サポートと通常幅ホームを目視確認、ブラウザーerror/warnなし。実iPhoneは未確認。
- 検証資料はgit管理外のwork/app-store-20261123.json、work/release-seo-20261123.json。配信事実は公開ストア情報に基づく。

## 2026-12-15 公開版1.0.5に合わせて更新

- 日本のApp Store公開情報・バージョン履歴を確認。最新1.0.5（12月9日）の再募集・再接続・ランキング改善をトップのお知らせに反映。
- 公開済み1.0.2〜1.0.3の共通RP、待機中練習、6桁の部屋番号、友達ダブルスのCPU補充、大会ダブルスβ（3難易度）、結果・リプレイ共有、クラウド保存を紹介。
- サポートの先頭に通信対戦の確認手順と問い合わせ導線を追加。旧Game Center戦績の移行・クラウド保存・購入復元を区別。旧版のハート必要数・回復間隔の固定説明を現在のアプリ内表示へ誘導する説明に変更。
- 規約の外部サービス・保存機能の事実説明を更新。既存のEOS等のプライバシー開示、標準EULAリンクは維持。構造化データの版情報とサイトマップ更新日を更新。
- GitHub Pages用静的ビルド・TypeScript成功。4ページのH1・metadata・canonical・ローカルリンク/画像・構造化データを検証。ブラウザー390幅のホーム/サポート、320幅のサポート、1440幅の文書ページに横あふれなし。更新内容→通信サポート→保存案内と規約・プライバシーの遷移、PC/モバイルの目視表示を確認。ブラウザーerror/warnなし。実機確認は含まない。
- 根拠・検証記録はgit管理外のwork/app-store-20261215.json、work/history-20261215.json、work/release-seo-20261215.json。アプリ本体や配信設定の変更は含まない。

## 2026-12-19 Android公開ページ・最新情報

- Google Playの一般公開ページ（com.softtennisspark.game）でインストール表示、無料配信、12月19日の更新内容を確認。トップ・下部・最新情報・フッター・サポートに正式ストアリンクを追加し、近日配信予定とクローズドテストの表示を更新。
- App Storeの公開APIとバージョン履歴で1.0.7（12月19日）を確認。友達対戦のチケット特典、デイリーガチャ最大7回、シーズン報酬をiOS版の更新情報として掲載。Androidは公開ストアで確認できた操作・近距離対戦・ランキング・描画の改善を掲載。
- 合言葉と近距離対戦、スキル、操作方式、対応OSの紹介・metadata・構造化データ・サイトマップを更新。Androidの公開バージョン番号は公開本文で確認できなかったため記載せず、iOSの番号をAndroidに流用しない。
- GitHub Pages用build・TypeScript、4ページのmetadata・canonical・H1・内部リンク/素材・JSON-LD検証成功。今回はブラウザーが利用不可のため目視確認なし。根拠はgit管理外のwork/google-play-20261219.html・txt、work/app-store-20261219.json、work/store-page-20261219.html、work/release-seo-20261219.json。
