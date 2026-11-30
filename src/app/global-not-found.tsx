/* eslint-disable @next/next/no-html-link-for-pages -- Links here cross between separate root layouts (different <html lang/dir>), which requires a full document navigation; plain <a> is intentional. */
import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { fontVariables } from '@/lib/fonts';

export const metadata: Metadata = {
  title: 'Page not found · الصفحة غير موجودة — IYC Demo Center',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: '#0a0c0b', colorScheme: 'dark' };

/** Bilingual 404 for any unmatched URL (served as 404.html by static hosts). */
export default function GlobalNotFound() {
  return (
    <html lang="en" dir="ltr" className={fontVariables}>
      <body>
        <main className="not-found" id="main">
          <p className="not-found__code" aria-hidden="true">
            404
          </p>
          <div className="not-found__grid">
            <section className="not-found__col" lang="en" dir="ltr" aria-labelledby="nf-en">
              <h1 id="nf-en" className="not-found__title">
                Page not found
              </h1>
              <p>This address does not exist in the IYC Demo Center. It may have been mistyped, or the project may not be published here.</p>
              <ul className="not-found__links">
                <li><a href="/en/">Home</a></li>
                <li><a href="/en/showcase/">Showcase</a></li>
              </ul>
            </section>
            <section className="not-found__col" lang="ar" dir="rtl" aria-labelledby="nf-ar">
              <h2 id="nf-ar" className="not-found__title">
                الصفحة غير موجودة
              </h2>
              <p>هذا العنوان غير موجود في مركز عروض IYC. ربما كُتب بشكل خاطئ، أو أن المشروع غير منشور هنا.</p>
              <ul className="not-found__links">
                <li><a href="/ar/">الرئيسية</a></li>
                <li><a href="/ar/showcase/">المعرض</a></li>
              </ul>
            </section>
          </div>
        </main>
      </body>
    </html>
  );
}
