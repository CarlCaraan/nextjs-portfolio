import React from "react";
import Head from "next/head";

const SITE = "https://carlcaraan.vercel.app/";
const TITLE = "Carl Caraan | AI & Full-Stack Developer";
const DESCRIPTION =
  "Portfolio of Carl Caraan, a full-stack developer from Laguna, Philippines. Enterprise web apps with .NET, Angular, and SQL Server, plus AI integration with Python and FastAPI.";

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
