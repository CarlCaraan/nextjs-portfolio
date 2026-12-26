import Head from "next/head";
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Head>
        <title>Page not found | Carl Caraan</title>
        <meta key="robots" name="robots" content="noindex" />
      </Head>
      <p className="big-title text-8xl text-grayLight sm:text-9xl dark:text-white" aria-hidden="true">
        404
      </p>
      <h1 className="mt-6 font-sansSB text-2xl sm:text-4xl">Page not found</h1>
      <p className="mt-4 text-grayLight dark:text-grayLightest">
        This page doesn&#39;t exist or has moved.
      </p>
      <Link href="/" className="outline-btn mt-8">
        Back to the portfolio
      </Link>
    </main>
  );
}
