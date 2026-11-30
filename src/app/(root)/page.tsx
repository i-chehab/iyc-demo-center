/* eslint-disable @next/next/no-html-link-for-pages -- Links here cross between separate root layouts (different <html lang/dir>), which requires a full document navigation; plain <a> is intentional. */
/**
 * Root "/" — static exports cannot redirect on the server, so this page:
 *  1. immediately forwards to the remembered or browser-preferred locale
 *     (small inline script; no network calls, no cookies);
 *  2. otherwise (no JavaScript) shows a bilingual language chooser.
 */
const REDIRECT_SCRIPT = `(function(){try{var s=null;try{s=localStorage.getItem('iyc-demo-center:locale')}catch(e){}
var l=(s==='en'||s==='ar')?s:null;if(!l){var langs=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];
for(var i=0;i<langs.length&&!l;i++){var x=String(langs[i]).toLowerCase();if(x.indexOf('ar')===0)l='ar';else if(x.indexOf('en')===0)l='en';}}
location.replace('/'+(l||'en')+'/');}catch(e){}})();`;

export default function RootPage() {
  return (
    <main className="chooser" id="main">
      <script dangerouslySetInnerHTML={{ __html: REDIRECT_SCRIPT }} />
      <p className="chooser__mark">IYC</p>
      <h1 className="visually-hidden">IYC Demo Center — مركز عروض IYC</h1>
      <div className="chooser__options">
        <a href="/en/" hrefLang="en" lang="en" className="chooser__option">
          <span className="chooser__title">IYC Demo Center</span>
          <span className="chooser__lang">English</span>
        </a>
        <a href="/ar/" hrefLang="ar" lang="ar" dir="rtl" className="chooser__option">
          <span className="chooser__title">مركز عروض IYC</span>
          <span className="chooser__lang">العربية</span>
        </a>
      </div>
    </main>
  );
}
