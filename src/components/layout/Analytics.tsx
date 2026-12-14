import Script from 'next/script';
import { business } from '@/lib/site';

/** Google Analytics 4 (same ID as the old site). Loads after the page is idle so it never slows it down. */
export default function Analytics() {
  // Set NEXT_PUBLIC_DISABLE_ANALYTICS=1 to switch it off (e.g. for local Lighthouse tests).
  if (process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_DISABLE_ANALYTICS === '1') return null;
  const id = business.googleAnalyticsId;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="lazyOnload" />
      <Script id="ga4" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}</Script>
    </>
  );
}
