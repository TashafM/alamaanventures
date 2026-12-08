import type { Metadata } from "next";

export const metadata: Metadata = { robots: { index: false } };

// "/" → Arabic for Arabic browsers, English otherwise. Meta refresh is the no-JS fallback.
export default function RootRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/en/" />
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace(/^ar\\b/i.test(navigator.language) ? "/ar/" : "/en/")`,
        }}
      />
      {/* Crossing root layouts needs a full page load, so plain <a> is correct here. */}
      {/* eslint-disable @next/next/no-html-link-for-pages */}
      <p>
        <a href="/en/">English</a> · <a href="/ar/">العربية</a>
      </p>
    </>
  );
}
