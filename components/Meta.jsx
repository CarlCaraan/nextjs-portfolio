import React from "react";
import Head from "next/head";

const SITE = "https://carlcaraan.vercel.app/";
const TITLE = "Carl Caraan | AI & Full-Stack Developer";
const DESCRIPTION =
  "Carl Caraan is a full-stack developer in Laguna, Philippines, building enterprise apps with .NET and Angular and AI integrations with Python. Specializes in reverse engineering with Rust.";

// Search result and link preview details for the home page.
function Meta() {
  return (
    <Head>
      <title>{TITLE}</title>
      <meta name="description" content={DESCRIPTION} />
      <meta key="robots" name="robots" content="index, follow" />
      <link rel="canonical" href={SITE} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Carl Caraan" />
      <meta property="og:title" content={TITLE} />
      <meta property="og:description" content={DESCRIPTION} />
      <meta property="og:url" content={SITE} />
      <meta property="og:image" content={`${SITE}images/og.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Carl Caraan, AI and full-stack developer" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}

export default Meta;
