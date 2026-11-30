import React from "react";
import Link from "next/link";

// On-brand 404: a large "404" next to a radio waveform that fades out, in the
// site's own colours. The wording stays literal ("page not found"): a Wi-Fi or
// "signal lost" symbol would read as the visitor's own connection failing.
const NotFound = () => {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-darkmode pt-36 pb-24 md:pt-44 md:pb-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-10 md:bottom-14 bg-heroBg dark:bg-search rounded-b-[60px] md:rounded-b-[119px]"
      />
      <div className="container relative mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div aria-hidden="true" className="flex items-center gap-3 md:gap-5">
            <svg
              viewBox="0 0 160 80"
              className="h-12 w-24 md:h-20 md:w-40 text-primary dark:text-blue-300"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
            >
              <path
                d="M2 40 C 12 4, 22 4, 32 40 S 52 76, 62 40 S 80 18, 88 40 S 102 54, 108 40 S 116 34, 120 40"
                strokeWidth="5"
              />
              <path d="M120 40 H158" strokeWidth="4" strokeDasharray="1 9" opacity="0.5" />
            </svg>
            <span className="text-[64px] md:text-[120px] font-bold leading-none tracking-tight text-midnight_text dark:text-white">
              404
            </span>
          </div>

          <p className="mt-8 text-16 font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-300">
            <span className="sr-only">Error 404: </span>Page not found
          </p>
          <h1 className="mt-4 text-28 md:text-48 font-bold text-midnight_text dark:text-white text-balance">
            We can&rsquo;t find that page
          </h1>
          <p className="mt-5 max-w-xl text-18 leading-normal text-muted dark:text-white dark:text-opacity-70">
            The link may be out of date or the address mistyped. Our radio
            systems, solutions and team are still one click away.
          </p>

          <div className="mt-10 flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-8 text-16 font-medium text-white transition hover:bg-blue-700"
            >
              Back to Home
            </Link>
            <Link
              href="/products/"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-primary px-8 text-16 font-medium text-primary transition hover:bg-primary hover:text-white dark:text-white"
            >
              View Products
            </Link>
            <Link
              href="/contact/"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-primary px-8 text-16 font-medium text-primary transition hover:bg-primary hover:text-white dark:text-white"
            >
              Contact Us
            </Link>
          </div>

          <nav aria-label="More pages" className="mt-10 text-16 text-muted dark:text-white dark:text-opacity-70">
            <span>Or explore </span>
            <Link href="/solutions/" className="inline-block py-2 font-medium text-midnight_text underline underline-offset-4 hover:text-primary dark:text-white">
              Solutions
            </Link>
            <span> and </span>
            <Link href="/about/" className="inline-block py-2 font-medium text-midnight_text underline underline-offset-4 hover:text-primary dark:text-white">
              About Ethery Tech
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
