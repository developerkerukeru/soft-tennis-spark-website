import Image from 'next/image';
import Link from 'next/link';
import { appRelease } from '@/lib/release';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function SiteHeader({ currentPage = '/' }: { currentPage?: string }) {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        本文へ移動
      </a>
      <Link className="brand" href="/" aria-label="SOFT TENNIS SPARK ホーム">
        <Image
          src={`${basePath}/app-icon.png?v=20261101`}
          alt=""
          width={44}
          height={44}
          priority
        />
        <span>
          <b>SOFT TENNIS</b>
          <strong>SPARK</strong>
        </span>
      </Link>
      <nav aria-label="メインナビゲーション">
        {[
          { href: '/', label: 'ホーム' },
          { href: '/support', label: 'サポート' },
          { href: '/privacy', label: 'プライバシーポリシー' },
          { href: '/terms', label: '利用規約' },
        ].map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={currentPage === href ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <Link
            className="brand footer-brand"
            href="/"
            aria-label="SOFT TENNIS SPARK ホーム"
          >
            <Image
              src={`${basePath}/app-icon.png?v=20261101`}
              alt=""
              width={38}
              height={38}
            />
            <span>
              <b>SOFT TENNIS</b>
              <strong>SPARK</strong>
            </span>
          </Link>
          <p>iOS・Android向け3Dソフトテニスゲーム</p>
        </div>
        <nav aria-label="フッターナビゲーション">
          <a href={appRelease.storeUrl}>App Storeでダウンロード</a>
          <a href={appRelease.androidStoreUrl}>Google Playでダウンロード</a>
          <Link href="/privacy">プライバシーポリシー</Link>
          <Link href="/terms">利用規約</Link>
          <Link href="/support">サポート</Link>
          <a href="mailto:appdeveloper.kerukeru@gmail.com">お問い合わせ</a>
        </nav>
      </div>
      <p className="copyright">© 2026 SOFT TENNIS SPARK</p>
    </footer>
  );
}

export function LegalHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="document-hero">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}
