import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en" suppressHydrationWarning>
      <Head>
        <link rel="icon" type="image/svg+xml" sizes="any" href="/navbar-monogram.svg" />
        {/* Google Search Console Verification */}
        <meta
          name="google-site-verification"
          content="aZxL2aU9e_wvyo3AM7IBjmgnP1I61NefLYqI9xTXfl0"
        />
      </Head>
      <body className="antialiased relative">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
